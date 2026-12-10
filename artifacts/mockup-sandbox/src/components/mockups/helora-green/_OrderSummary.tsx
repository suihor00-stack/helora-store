import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BASE, getDemoBag, money, photo, useItems } from './_shared';
import { useMarket } from './_market';
import { deliveryQuote, useCheckoutDelivery } from './_delivery';

export function useOrderSummary() {
  const items=useItems();
  const market=useMarket();
  const checkout=useCheckoutDelivery();
  const lines=getDemoBag().map(line=>({...line, product:items.find(product=>product.id===line.id)}));
  const subtotal=lines.reduce((sum,line)=>sum+(line.product?.price ?? 0)*line.qty,0);
  return {lines,subtotal,market,quote:deliveryQuote(market,checkout,subtotal,lines.length>0)};
}
function Thumbnail({image,name}:{image?:string;name:string}) {
  const [failed,setFailed]=useState(false);
  return image&&!failed ? <img src={photo(image)} alt={name} onError={()=>setFailed(true)}/> : <span className="hg-checkout-initial">{name.charAt(0)}</span>;
}
export function OrderSummary() {
  const [expanded,setExpanded]=useState(false);
  const {lines,subtotal,market,quote}=useOrderSummary();
  const total=money(quote.total,market);
  return <aside className="hg-summary hg-checkout-summary" aria-label="Order summary">
    <button type="button" className="hg-summary-toggle" aria-expanded={expanded} aria-controls="checkout-summary-content" onClick={()=>setExpanded(!expanded)}>
      <span>Show order summary <ChevronDown size={14} className={expanded?'expanded':''}/></span><strong data-testid="mobile-checkout-total">{total}</strong>
    </button>
    <div id="checkout-summary-content" className={`hg-summary-collapse ${expanded?'expanded':''}`}>
      <div className="hg-summary-content"><div className="hg-summary-content-inner">
        <header className="hg-summary-heading"><h2>Order summary</h2><a href={`${BASE}Bag`}>Edit bag</a></header>
        <div className="hg-summary-lines">{lines.map((line,index)=>{
          const name=line.product?.name ?? line.id;
          return <div className="hg-summary-item" key={`${line.id}-${line.size??''}-${index}`}>
            <div className="hg-summary-thumb"><Thumbnail image={line.product?.image} name={name}/><span className="hg-summary-quantity" aria-label={`Quantity ${line.qty}`}>{line.qty}</span></div>
            <div className="hg-summary-item-copy"><strong>{name}</strong>{line.size&&<span>Size {line.size}</span>}</div>
            <span className="hg-summary-line-price">{money((line.product?.price??0)*line.qty,market)}</span>
          </div>;
        })}</div>
        <div className="hg-total-row"><span>Subtotal</span><span>{money(subtotal,market)}</span></div>
        <div className="hg-total-row"><span>Delivery<small data-testid="delivery-summary-label">{quote.label || 'Calculated at the next step'}</small></span><span data-testid="delivery-summary-price">{quote.isFree?'Free':money(quote.price,market)}</span></div>
        {quote.remaining!==null&&<p className="hg-demo-note">Add {money(quote.remaining,market)} more for free standard delivery</p>}
        <div className="hg-total-row hg-summary-final"><strong>Total</strong><strong data-testid="checkout-total">{total}</strong></div>
        <p className="hg-checkout-gift">Arrives like a gift — deep emerald box, velvet pouch and a note.</p>
        <div className="hg-demo-note">Design preview — no account or payment is created.</div>
      </div></div>
    </div>
  </aside>;
}
