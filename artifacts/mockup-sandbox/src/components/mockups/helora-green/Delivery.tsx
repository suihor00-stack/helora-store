import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BASE, Frame, Notice, getDemoBag, useItems, money } from './_shared';
import { useMarket } from './_market';
import { deliveryMethods, deliveryNames, deliveryQuote, setCheckoutDelivery, useCheckoutDelivery } from './_delivery';
import './Delivery.css';

export default function Delivery() {
  const items=useItems();
  const market=useMarket();
  const checkout=useCheckoutDelivery();
  const [feedback,setFeedback]=useState('');
  const bag=getDemoBag();
  const lines=bag.map(line=>({...items.find(product=>product.id===line.id)!,qty:line.qty}));
  const subtotal=lines.reduce((sum,line)=>sum+line.price*line.qty,0);
  const quote=deliveryQuote(market,checkout,subtotal,lines.length>0);
  return <Frame><Notice/><div className="hg-checkout-header"><img src="/__mockup/images/helora-wordmark.png" alt="HELORA"/><div className="hg-steps"><span>Bag</span><span className="active">Delivery</span><span>Payment</span></div></div>
  <main className="hg-page hg-checkout"><section className="hg-checkout-main">
    <p className="hg-eyebrow">Your details / 01</p><h1>Delivery</h1>
    <div className="hg-form-stack"><h2 style={{font:'700 18px Arial,Helvetica,sans-serif',color:'var(--forest)',margin:'0 0 3px'}}>Contact &amp; address</h2>
      <div className="hg-field-grid">
        <label className="hg-field">First name<input autoComplete="given-name" placeholder="First name"/></label><label className="hg-field">Last name<input autoComplete="family-name" placeholder="Last name"/></label>
        <label className="hg-field full">Email address<input type="email" autoComplete="email" placeholder="you@example.com"/></label>
        <label className="hg-field full">Address<input autoComplete="street-address" placeholder="Street address"/></label>
        <label className="hg-field">City<input autoComplete="address-level2" placeholder="City"/></label><label className="hg-field">Postcode<input inputMode="numeric" autoComplete="postal-code" placeholder="e.g. 50450"/></label>
        {market==='MY'&&<label className="hg-field full">State<select value={checkout.state} onChange={event=>setCheckoutDelivery({...checkout,state:event.target.value})} data-testid="delivery-state"><option value="" disabled>Select state</option>{['Kuala Lumpur','Selangor','Penang','Johor','Sabah','Sarawak','Labuan','Other'].map(state=><option key={state}>{state}</option>)}</select></label>}
      </div>
      <h2 style={{font:'700 18px Arial,Helvetica,sans-serif',color:'var(--forest)',margin:'22px 0 2px'}}>Choose a delivery method</h2>
      {deliveryMethods.map(method=><label key={method} className={`hg-choice hg-delivery-choice ${checkout.method===method?'selected':''}`}><input type="radio" name="delivery" value={method} checked={checkout.method===method} onChange={()=>setCheckoutDelivery({...checkout,method})} data-testid={`delivery-${method}`}/><span><strong>{deliveryNames[method]} · {method==='standard'&&quote.freeStandard?'Free':money(quote.options[method].price,market)}</strong><small>Usually arrives in {quote.options[method].days} working days.</small></span></label>)}
      <div className="hg-form-actions"><a href={`${BASE}Bag`}>← Return to bag</a><button className="hg-btn" onClick={()=>setFeedback('Delivery choice noted for this preview. Your details were not sent or saved.')}>SAVE DELIVERY PREVIEW <ArrowRight size={15}/></button></div>
      {feedback&&<div className="hg-state" role="status">{feedback}</div>}
    </div>
  </section><aside className="hg-summary"><h2>Order summary</h2>{lines.map(line=><div className="hg-total-row" key={line.id}><span>{line.name} × {line.qty}</span><strong>{money(line.price*line.qty)}</strong></div>)}<div className="hg-total-row"><span data-testid="delivery-summary-label">{quote.label}</span><span data-testid="delivery-summary-price">{quote.isFree?'Free':money(quote.price,market)}</span></div>{quote.remaining!==null&&<p className="hg-demo-note">Add {money(quote.remaining,market)} more for free standard delivery</p>}<div className="hg-total-row"><span>Total</span><strong data-testid="checkout-total">{money(quote.total,market)}</strong></div>{lines.length?<a className="hg-btn" style={{width:'100%',marginTop:18}} href={`${BASE}Payment`}>CONTINUE TO PAYMENT <ArrowRight size={15}/></a>:<a className="hg-btn hg-btn-outline" style={{width:'100%',marginTop:18}} href={`${BASE}Bag`}>RETURN TO BAG</a>}<div className="hg-demo-note">Design preview — no account or payment is created.</div></aside></main></Frame>;
}
