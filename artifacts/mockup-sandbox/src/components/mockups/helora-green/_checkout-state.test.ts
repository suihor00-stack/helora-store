import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addressErrors, addressMarket, emptyAddress } from './_checkout-state';

const valid={...emptyAddress,firstName:'Jane',lastName:'Tan',email:'jane@example.com',address1:'12 Sample Road',city:'Kuala Lumpur',postcode:'50450',country:'MY'};
test('requires only the required address fields',()=>{
  assert.equal(Object.keys(addressErrors(emptyAddress)).length,7);
  assert.deepEqual(addressErrors(valid),{});
});
test('validates email and numeric postcode',()=>{
  assert.ok(addressErrors({...valid,email:'invalid'}).email);
  assert.ok(addressErrors({...valid,postcode:'abcdef'}).postcode);
  assert.ok(addressErrors({...valid,postcode:'1234'}).postcode);
});
test('validates country-specific postcode lengths',()=>{
  assert.ok(addressErrors({...valid,postcode:'123456'}).postcode);
  assert.ok(addressErrors({...valid,country:'SG'}).postcode);
  assert.deepEqual(addressErrors({...valid,country:'SG',postcode:'238801'}),{});
});
test('detects region from postcode first, then country',()=>{
  assert.equal(addressMarket(valid),'MY');
  assert.equal(addressMarket({...valid,postcode:'238801'}),'SG');
  assert.equal(addressMarket({...emptyAddress,country:'SG'}),'SG');
  assert.equal(addressMarket(emptyAddress),null);
});
test('keeps entered casing and whitespace intact',()=>{
  const address={...valid,firstName:'jAnE',address1:'12 Mixed Case Lane',postcode:' 50450 '};
  assert.deepEqual(addressErrors(address),{});
  assert.equal(address.firstName,'jAnE');
  assert.equal(address.address1,'12 Mixed Case Lane');
  assert.equal(address.postcode,' 50450 ');
});
