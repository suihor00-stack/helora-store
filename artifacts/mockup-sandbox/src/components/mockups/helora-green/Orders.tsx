import { useState } from 'react';
import { BASE, Frame, Notice, useItems, money, photo } from './_shared';

const sampleRecords: {id:string;date:string;status:string;lines:[string,number][];delivery:string;payment:string}[]=[
  {id:'H-2408',date:'18 Aug 2025',status:'Delivered',lines:[['solace',1],['arc',1]],delivery:'Kuala Lumpur · Sample address omitted',payment:'Sample method · not charged'},
  {id:'H-2416',date:'02 Sep 2025',status:'In transit',lines:[['rill',1]],delivery:'Selangor · Sample address omitted',payment:'Sample method · not charged'},
];
export default function Orders() {
  const items=useItems();
  const records = sampleRecords.map(record => ({...record, total:record.lines.reduce((sum,[id,qty])=>sum+items.find(item=>item.id===id)!.price*qty,0)}));
  const [filter,setFilter]=useState('All orders');
  const [expanded,setExpanded]=useState<string|null>('H-2408');
  const [detailTab,setDetailTab]=useState('Delivery details');
  const filtered=records.filter(o=>filter==='All orders'||(filter==='Delivered'?o.status==='Delivered':o.status==='In transit'));
  return <Frame><Notice/><main className="hg-page hg-orders-layout">
    <aside className="hg-side-menu"><h2>Your account</h2><nav><a href={`${BASE}Login`}>My details</a><a href={`${BASE}Orders`}>My orders</a><a href={`${BASE}Login`}>Address book</a><a href={`${BASE}Login`}>Account preferences</a></nav><p className="hg-notice-inline" style={{marginTop:22}}>Sample account records only. No personal information is shown.</p></aside>
    <section className="hg-orders-main"><p className="hg-eyebrow">A little history</p><h1>My orders</h1><div className="hg-tabs" role="tablist">{['All orders','In transit','Delivered'].map(tab=><button key={tab} role="tab" aria-selected={filter===tab} className={filter===tab?'active':''} onClick={()=>setFilter(tab)}>{tab}</button>)}</div>
      {filtered.length?filtered.map(order=><article className="hg-order-card" key={order.id}>
        <div className="hg-order-top"><div><span>Order number</span><br/><strong>{order.id}</strong></div><div><span>Order date</span><br/><strong>{order.date}</strong></div><div><span>Total</span><br/><strong>{money(order.total)}</strong></div><span className={`hg-status ${order.status==='In transit'?'in-transit':''}`}>{order.status}</span></div>
        <button className="hg-order-expand" onClick={()=>setExpanded(expanded===order.id?null:order.id)} aria-expanded={expanded===order.id}>{expanded===order.id?'Hide':'View'} order details {expanded===order.id?'−':'+'}</button>
        {expanded===order.id&&<div className="hg-order-detail">
          <p>ORDER DETAILS · FICTIONAL SAMPLE</p>
          <div className="hg-detail-tabs" role="tablist" aria-label={`Details for order ${order.id}`}>{['Delivery details','Payment details','Delivery method','Billing details'].map(tab=><button key={tab} role="tab" aria-selected={detailTab===tab} className={detailTab===tab?'active':''} onClick={()=>setDetailTab(tab)}>{tab}</button>)}</div>
          {detailTab==='Delivery details'&&<div role="tabpanel"><div className="hg-progress" aria-label={`Sample delivery progress: ${order.status}`}><div className="hg-progress-line"/>{['Order received','Prepared','With courier','Delivered'].map((step,i)=><div key={step} className={`hg-progress-step ${order.status==='Delivered'||(order.status==='In transit'&&i<3)?'done':''}`}><span/>{step}</div>)}</div><p>Delivery area: {order.delivery}. Recipient and street address are intentionally omitted.</p></div>}
          {detailTab==='Payment details'&&<div role="tabpanel" className="hg-detail-copy"><strong>{order.payment}</strong><p>No real payment or personal billing details are included in this prototype.</p></div>}
          {detailTab==='Delivery method'&&<div role="tabpanel" className="hg-detail-copy"><strong>{order.status==='Delivered'?'Standard delivery · Complete':'Standard delivery · In progress'}</strong><p>Fictional sample tracking for layout demonstration only. No carrier or tracking claim.</p></div>}
          {detailTab==='Billing details'&&<div role="tabpanel" className="hg-detail-copy"><strong>Sample billing record</strong><p>Personal billing details have been omitted from this fictional order.</p></div>}
          <div className="hg-order-items"><p>ORDER COMPOSITION · {order.lines.reduce((s,l)=>s+l[1],0)} {order.lines.reduce((s,l)=>s+l[1],0)===1?'piece':'pieces'}</p><div className="hg-order-products">{order.lines.map(([id,qty])=>{const product=items.find(p=>p.id===id)!;return <div key={id}><img src={photo(product.image)} alt=""/><span>{product.name}<br/>{qty} × {money(product.price)}</span></div>})}</div></div>
          <div className="hg-total-row"><span>Order total</span><strong>{money(order.total)}</strong></div>
        </div>}
      </article>):<div className="hg-products-empty"><h2>No orders in this view.</h2><p>Try another filter to see the sample records.</p></div>}
    </section>
  </main></Frame>;
}
