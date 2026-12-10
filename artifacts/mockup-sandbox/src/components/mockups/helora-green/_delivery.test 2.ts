import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { delivery, type DeliveryConfig } from './_delivery-config';
import { deliveryQuote, deliveryRegion, getCheckoutDelivery, setCheckoutDelivery } from './_delivery';

const checkout = { method: 'standard' as const, state: '' };
const key = 'helora-green-demo:delivery';
const originalStorage = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage');
let stored: Map<string, string>;
beforeEach(() => {
  stored = new Map();
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: {
    getItem: (name: string) => stored.get(name) ?? null,
    setItem: (name: string, value: string) => { stored.set(name, value); },
  } });
});
afterEach(() => {
  if (originalStorage) Object.defineProperty(globalThis, 'sessionStorage', originalStorage);
  else Reflect.deleteProperty(globalThis, 'sessionStorage');
});

test('configured placeholder rates and day ranges match the brief; threshold starts disabled', () => {
  assert.deepEqual(delivery, {
    MY: {
      westMalaysia: {standard:{price:12,days:'3-5'},express:{price:22,days:'1-2'}},
      eastMalaysia: {standard:{price:18,days:'5-7'},express:{price:32,days:'3-4'}},
    },
    SG: {singapore:{standard:{price:9,days:'3-5'},express:{price:18,days:'2-3'}}},
    freeShippingThreshold:null,
  });
});

test('no state, western states and Other use West Malaysia', () => {
  for (const state of ['', 'Kuala Lumpur', 'Selangor', 'Penang', 'Johor', 'Other']) {
    assert.equal(deliveryRegion('MY', state), 'westMalaysia');
    const quote = deliveryQuote('MY', {...checkout,state}, 948);
    assert.equal(quote.price, 12);
    assert.equal(quote.total, 960);
    assert.equal(quote.options.standard.days, '3-5');
    assert.equal(quote.options.express.days, '1-2');
  }
});

for (const state of ['Sabah', 'Sarawak', 'Labuan', '  sabah  ']) {
  test(`${state.trim()} uses East Malaysia for both methods`, () => {
    const standard = deliveryQuote('MY', {...checkout,state}, 948);
    const express = deliveryQuote('MY', {method:'express',state}, 948);
    assert.equal(standard.region, 'eastMalaysia');
    assert.equal(standard.price, 18);
    assert.equal(standard.options.standard.days, '5-7');
    assert.equal(standard.total, 966);
    assert.equal(express.price, 32);
    assert.equal(express.options.express.days, '3-4');
    assert.equal(express.total, 980);
    assert.equal(express.label, 'Express delivery');
  });
}

test('West Express charges 22, without changing the bag subtotal', () => {
  const quote = deliveryQuote('MY', {method:'express',state:'Johor'}, 948);
  assert.equal(quote.price, 22);
  assert.equal(quote.total, 970);
});

test('Singapore ignores any retained Malaysian state', () => {
  for (const state of ['', 'Johor', 'Sabah', 'Sarawak', 'Labuan']) {
    const standard = deliveryQuote('SG', {...checkout,state}, 318);
    const express = deliveryQuote('SG', {method:'express',state}, 318);
    assert.equal(standard.region, 'singapore');
    assert.equal(standard.price, 9);
    assert.equal(standard.total, 327);
    assert.equal(standard.options.standard.days, '3-5');
    assert.equal(express.price, 18);
    assert.equal(express.total, 336);
    assert.equal(express.options.express.days, '2-3');
  }
});

test('null threshold never enables free labels or a progress message, even for a large bag', () => {
  for (const market of ['MY','SG'] as const) {
    for (const method of ['standard','express'] as const) {
      const quote = deliveryQuote(market, {method,state:'Labuan'}, 1_000_000);
      assert.equal(quote.isFree, false);
      assert.equal(quote.freeStandard, false);
      assert.equal(quote.remaining, null);
      assert.ok(quote.price > 0);
    }
  }
});

test('enabled threshold shows the remaining subtotal, not including delivery', () => {
  const config: DeliveryConfig = {...delivery,freeShippingThreshold:1000};
  const quote = deliveryQuote('MY', checkout, 948, true, config);
  assert.equal(quote.remaining, 52);
  assert.equal(quote.price, 12);
  assert.equal(quote.isFree, false);
  assert.equal(quote.total, 960);
  assert.equal(deliveryQuote('SG',checkout,999.99,true,config).remaining,.01);
});

test('meeting or exceeding the threshold makes only Standard free', () => {
  const config: DeliveryConfig = {...delivery,freeShippingThreshold:948};
  for (const subtotal of [948,1000]) {
    const standard = deliveryQuote('MY', checkout, subtotal, true, config);
    const express = deliveryQuote('MY', {method:'express',state:''}, subtotal, true, config);
    assert.equal(standard.price, 0);
    assert.equal(standard.total, subtotal);
    assert.equal(standard.isFree, true);
    assert.equal(standard.remaining, null);
    assert.equal(express.price, 22);
    assert.equal(express.isFree, false);
    assert.equal(express.total, subtotal+22);
  }
});

test('numeric threshold also applies in active Singapore currency units', () => {
  const config: DeliveryConfig = {...delivery,freeShippingThreshold:300};
  const standard = deliveryQuote('SG', checkout, 318, true, config);
  const express = deliveryQuote('SG',{method:'express',state:''},318,true,config);
  assert.equal(standard.isFree, true);
  assert.equal(express.price, 18);
});

test('an empty bag is not charged, and shows no free-shipping promotion', () => {
  for (const threshold of [null,0,100]) {
    const config: DeliveryConfig = {...delivery,freeShippingThreshold:threshold};
    const quote = deliveryQuote('MY', checkout, 0, false, config);
    assert.equal(quote.price,0);
    assert.equal(quote.total,0);
    assert.equal(quote.isFree,false);
    assert.equal(quote.remaining,null);
  }
});

test('zero threshold enables Standard only; invalid threshold fails explicitly', () => {
  assert.equal(deliveryQuote('MY',checkout,1,true,{...delivery,freeShippingThreshold:0}).isFree,true);
  for (const value of [-1,NaN,Infinity]) {
    assert.throws(()=>deliveryQuote('MY',checkout,948,true,{...delivery,freeShippingThreshold:value}),/freeShippingThreshold/);
  }
});

test('rates and days can be changed entirely through the config', () => {
  const config = structuredClone(delivery);
  config.MY.westMalaysia.express = {price:99,days:'4-6'};
  const quote = deliveryQuote('MY',{method:'express',state:''},100,true,config);
  assert.equal(quote.price,99);
  assert.equal(quote.options.express.days,'4-6');
  assert.equal(quote.total,199);
});

test('method and state persist together and are read back by payment', () => {
  assert.deepEqual(getCheckoutDelivery(),checkout);
  setCheckoutDelivery({method:'express',state:'Sarawak'});
  assert.deepEqual(JSON.parse(stored.get(key)!),{method:'express',state:'Sarawak'});
  const saved = getCheckoutDelivery();
  assert.equal(deliveryQuote('MY',saved,948).total,980);
  assert.equal(deliveryQuote('SG',saved,318).total,336);
});

test('legacy, malformed and missing selections safely reset to Standard', () => {
  for (const raw of ['courier','pickup','"pickup"','{}','null','[1,2]','invalid','{"method":"pickup","state":"Sabah"}']) {
    stored.set(key,raw);
    assert.deepEqual(getCheckoutDelivery(),checkout);
  }
});

test('blocked session storage retains the choice in memory', () => {
  Object.defineProperty(globalThis,'sessionStorage',{configurable:true,get(){throw new Error('blocked')}});
  setCheckoutDelivery({method:'express',state:'Labuan'});
  assert.deepEqual(getCheckoutDelivery(),{method:'express',state:'Labuan'});
});
