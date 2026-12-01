import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BASE, Frame, Notice, getDemoBag, getDemoDelivery, useItems, money, setDemoDelivery } from './_shared';

export default function Delivery() {
  const items=useItems();
  const [method,setMethodState]=useState<'courier'|'pickup'>(getDemoDelivery);
  const setMethod=(value:'courier'|'pickup')=>{setMethodState(value);setDemoDelivery(value)};
  const [feedback,setFeedback]=useState('');
  const bag=getDemoBag();
  const lines=bag.map(line=>({...items.find(product=>product.id===line.id)!,qty:line.qty}));
  const subtotal=lines.reduce((sum,line)=>sum+line.price*line.qty,0);
  const total=subtotal+(method==='courier'&&lines.length?12:0);
  return <Frame><Notice/><div className="hg-checkout-header"><img src="/__mockup/images/helora-wordmark.png" alt="HELORA"/><div className="hg-steps"><span>Bag</span><span className="active">Delivery</span><span>Payment</span></div></div>
  <main className="hg-page hg-checkout"><section className="hg-checkout-main">
    <p className="hg-eyebrow">Your details / 01</p><h1>Delivery</h1>
    <div className="hg-form-stack"><h2 style={{font:'700 18px Arial,Helvetica,sans-serif',color:'var(--forest)',margin:'0 0 3px'}}>Contact &amp; address</h2>
      <div className="hg-field-grid">
        <label className="hg-field">First name<input autoComplete="given-name" placeholder="First name"/></label><label className="hg-field">Last name<input autoComplete="family-name" placeholder="Last name"/></label>
        <label className="hg-field full">Email address<input type="email" autoComplete="email" placeholder="you@example.com"/></label>
        <label className="hg-field full">Address<input autoComplete="street-address" placeholder="Street address"/></label>
        <label className="hg-field">City<input autoComplete="address-level2" placeholder="City"/></label><label className="hg-field">Postcode<input inputMode="numeric" autoComplete="postal-code" placeholder="e.g. 50450"/></label>
        <label className="hg-field full">State<select defaultValue=""><option value="" disabled>Select state</option>{['Kuala Lumpur','Selangor','Penang','Johor','Sabah','Sarawak','Other'].map(state=><option key={state}>{state}</option>)}</select></label>
      </div>
      <h2 style={{font:'700 18px Arial,Helvetica,sans-serif',color:'var(--forest)',margin:'22px 0 2px'}}>Choose a delivery method</h2>
      <label className={`hg-choice ${method==='courier'?'selected':''}`}><input type="radio" name="delivery" checked={method==='courier'} onChange={()=>setMethod('courier')}/><span><strong>Standard courier · {money(12)}</strong><small>Usually arrives in 3–5 working days within Malaysia.</small></span></label>
      <label className={`hg-choice ${method==='pickup'?'selected':''}`}><input type="radio" name="delivery" checked={method==='pickup'} onChange={()=>setMethod('pickup')}/><span><strong>Atelier collection · Free</strong><small>We’ll show collection details in this preview after choosing.</small></span></label>
      <div className="hg-form-actions"><a href={`${BASE}Bag`}>← Return to bag</a><button className="hg-btn" onClick={()=>setFeedback('Delivery choice noted for this preview. Your details were not sent or saved.')}>SAVE DELIVERY PREVIEW <ArrowRight size={15}/></button></div>
      {feedback&&<div className="hg-state" role="status">{feedback}</div>}
    </div>
  </section><aside className="hg-summary"><h2>Order summary</h2>{lines.map(line=><div className="hg-total-row" key={line.id}><span>{line.name} × {line.qty}</span><strong>{money(line.price*line.qty)}</strong></div>)}<div className="hg-total-row"><span>Delivery</span><span>{method==='courier'&&lines.length?money(12):'Free'}</span></div><div className="hg-total-row"><span>Total</span><strong>{money(total)}</strong></div>{lines.length?<a className="hg-btn" style={{width:'100%',marginTop:18}} href={`${BASE}Payment`}>CONTINUE TO PAYMENT <ArrowRight size={15}/></a>:<a className="hg-btn hg-btn-outline" style={{width:'100%',marginTop:18}} href={`${BASE}Bag`}>RETURN TO BAG</a>}<div className="hg-demo-note">Design preview — no account or payment is created.</div></aside></main></Frame>;
}
