import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { BASE, Frame, Notice, getDemoBag, useItems, money, photo } from './_shared';
import { useMarket } from './_market';
import { deliveryQuote, useCheckoutDelivery } from './_delivery';
import './PaymentPreview.css';

export default function PaymentPreview() {
  const items=useItems();
  const market=useMarket();
  const checkout=useCheckoutDelivery();
  const [method,setMethod]=useState('online');
  const [confirmed,setConfirmed]=useState(false);
  const bag=getDemoBag();
  const lines=bag.map(line=>({...items.find(product=>product.id===line.id)!,qty:line.qty}));
  const subtotal=lines.reduce((sum,line)=>sum+line.price*line.qty,0);
  const quote=deliveryQuote(market,checkout,subtotal,lines.length>0);
  return <Frame><Notice/><div className="hg-checkout-header"><img src={photo('helora-wordmark.png')} alt="HELORA"/><div className="hg-steps"><span>Bag</span><span>Delivery</span><span className="active">Payment</span></div></div>
    <main className="hg-page hg-checkout"><section className="hg-checkout-main">
      <p className="hg-eyebrow">The final detail / 02</p><h1>Payment</h1><p style={{color:'var(--muted)',fontSize:12,marginTop:-15}}>Choose a sample payment method to see the confirmation state.</p>
      {confirmed?<div className="hg-products-empty" role="status"><Check size={28} color="var(--forest)"/><h2>Preview complete.</h2><p>No payment was taken and no order was placed.</p><a className="hg-btn hg-btn-outline" href={`${BASE}Orders`}>VIEW SAMPLE ORDERS</a></div>:lines.length?<div className="hg-form-stack" style={{marginTop:26}}>
        {[
          ['online','Online banking','A design-only selection. No provider connection.'],
          ['wallet','Digital wallet','A sample option; no wallet will open.'],
        ].map(([id,title,description])=><label key={id} className={`hg-choice ${method===id?'selected':''}`}><input type="radio" name="pay" checked={method===id} onChange={()=>setMethod(id)}/><span><strong>{title}</strong><small>{description}</small></span></label>)}
        <div className="hg-notice-inline">For your safety, this prototype does not request card numbers, banking credentials, or wallet details.</div>
        <div className="hg-form-actions"><a href={`${BASE}Delivery`}>← Return to delivery</a><button className="hg-btn" onClick={()=>setConfirmed(true)}>CONFIRM DEMO ONLY <ArrowRight size={15}/></button></div>
      </div>:<div className="hg-products-empty"><h2>Your bag is empty.</h2><p>Add a piece before opening the payment preview.</p><a className="hg-btn hg-btn-outline" href={`${BASE}Bag`}>RETURN TO BAG</a></div>}
    </section><aside className="hg-summary hg-payment-summary"><h2>Order summary</h2>
      {lines.map(line=><div className="hg-payment-item" key={line.id}><img src={photo(line.image)} alt=""/><div className="hg-payment-item-copy"><strong>{line.name}</strong><span>Quantity {line.qty}</span></div><strong className="hg-payment-item-total">{money(line.price*line.qty)}</strong></div>)}
      <div className="hg-total-row"><span data-testid="delivery-summary-label">{quote.label}</span><span data-testid="delivery-summary-price">{quote.isFree?'Free':money(quote.price,market)}</span></div>{quote.remaining!==null&&<p className="hg-demo-note">Add {money(quote.remaining,market)} more for free standard delivery</p>}<div className="hg-total-row"><span>Total</span><strong data-testid="checkout-total">{money(quote.total,market)}</strong></div><div className="hg-demo-note">Design preview — no account or payment is created.</div>
    </aside></main></Frame>;
}
