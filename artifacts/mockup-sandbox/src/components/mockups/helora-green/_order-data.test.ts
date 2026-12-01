import { test } from 'node:test';
import assert from 'node:assert/strict';
import { heloraCatalog } from '../../../../../../lib/helora-catalog';
import { priceOrder, sampleOrders } from './order-data';

test('has exactly three distinct samples and one of each requested status',()=>{
  assert.equal(sampleOrders.length,3);
  assert.equal(new Set(sampleOrders.map(order=>order.id)).size,3);
  assert.deepEqual(sampleOrders.map(order=>order.status).sort(),['Delivered','In transit','Processing']);
});
test('sample dates and recorded timeline updates are consistent and recent',()=>{
  const today=Date.UTC(2026,11,1,23,59,59);
  for(const order of sampleOrders) {
    const ordered=Date.parse(`${order.date} UTC`);
    assert.ok(ordered<=today);
    if(order.status!=='Delivered') assert.ok(today-ordered<7*86400000);
    let last=ordered;
    for(const step of order.timeline) {
      if(!step.date)continue;
      const updated=Date.parse(`${step.date} UTC`);
      assert.ok(updated>=last);
      assert.ok(updated<=today);
      last=updated;
    }
    assert.deepEqual(order.timeline.map(step=>step.label),['Order received','Prepared','With courier','Delivered']);
    assert.equal(!!order.timeline[3].date,order.status==='Delivered');
  }
});
for(const market of ['MY','SG'] as const) {
  test(`${market} order totals use that market's item prices, quantities and delivery`,()=>{
    const products=heloraCatalog.map(product=>({...product,price:market==='MY'?product.priceMY:product.priceSG}));
    for(const sample of sampleOrders) {
      const result=priceOrder(sample,products);
      assert.ok(result);
      assert.equal(result.pricedLines.length,sample.lines.length);
      assert.equal(result.pieceCount,sample.lines.reduce((sum,line)=>sum+line.quantity,0));
      assert.equal(result.subtotal,result.pricedLines.reduce((sum,line)=>sum+line.lineTotal,0));
      assert.equal(result.total,result.subtotal+sample.deliveryPrice);
      for(const line of result.pricedLines) {
        assert.equal(line.lineTotal,(market==='MY'?line.product.priceMY:line.product.priceSG)*line.quantity);
        assert.ok(line.product.slug);
        assert.ok(line.product.image);
      }
    }
  });
}
test('quantity and extra-thumbnail counts derive from pieces rather than line count',()=>{
  const products=heloraCatalog.map(product=>({...product,price:product.priceMY}));
  const result=priceOrder({...sampleOrders[0],lines:[{...sampleOrders[0].lines[0],quantity:5}]},products);
  assert.equal(result?.pieceCount,5);
  assert.equal(result?.subtotal,products.find(product=>product.id===sampleOrders[0].lines[0].productId)!.price*5);
});
test('unresolvable catalogue references return no partial order total',()=>{
  assert.equal(priceOrder(sampleOrders[0],[]),null);
});
