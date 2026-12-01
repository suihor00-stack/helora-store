import type { ReactNode } from 'react';
import { heloraCatalog, heloraProducts } from '../../../../../../lib/helora-catalog';
import { formatMoney, marketPrice, setMarket, useMarket, type Market } from './_market';
import './_group.css';

export const BASE = '/__mockup/preview/helora-green/';
export const SHOP_PATH = '/__mockup/shop';
export const photo = (name: string) => `/__mockup/images/${name}`;
export type CartLine = { id: string; qty: number; size?: string };
const BAG_KEY = 'helora-green-demo:bag';
const DELIVERY_KEY = 'helora-green-demo:delivery';
export function getDemoBag(): CartLine[] {
  try {
    const value = sessionStorage.getItem(BAG_KEY);
    if (value) return JSON.parse(value) as CartLine[];
  } catch { /* preview storage can be unavailable in restricted browsers */ }
  return [{id:'solace',qty:1},{id:'arc',qty:1}];
}
export function setDemoBag(bag: CartLine[]) {
  try { sessionStorage.setItem(BAG_KEY,JSON.stringify(bag)); } catch { /* demo remains usable in memory */ }
}
export function getDemoDelivery(): 'courier'|'pickup' {
  try { return sessionStorage.getItem(DELIVERY_KEY)==='pickup'?'pickup':'courier'; } catch { return 'courier'; }
}
export function setDemoDelivery(method:'courier'|'pickup') {
  try { sessionStorage.setItem(DELIVERY_KEY,method); } catch { /* demo remains usable in memory */ }
}
export const items = heloraProducts.map(product => ({
  ...product,
  price: product.priceMY,
  detail: 'Jewellery chosen with care, finished and checked by HELORA. Pieces to live in, and keep close.',
}));
export const money = formatMoney;
export function useItems() {
  const market = useMarket();
  return heloraCatalog.map(item => ({
    ...item,
    detail:'Jewellery chosen with care, finished and checked by HELORA. Pieces to live in, and keep close.',
    price:market === 'SG' ? item.priceSG : item.priceMY,
  }));
}

export function Header({count}:{count?:number}) {
  const cartCount=count??getDemoBag().reduce((sum,line)=>sum+line.qty,0);
  return <header className="hg-header">
    <nav className="hg-nav" aria-label="Main navigation">
      <a href={`${BASE}Home`}>Shop</a><a href={`${BASE}Home#necklaces`}>Necklaces</a><a href={`${BASE}Home#earrings`}>Earrings</a><a href={`${BASE}Home#rings`}>Rings</a>
    </nav>
    <a href={`${BASE}Home`} aria-label="HELORA home"><img className="hg-logo" src={photo('helora-wordmark.png')} alt="HELORA" /></a>
    <div className="hg-actions"><a href="/wishlist">Wishlist</a><a href={`${BASE}Login`}>Account</a><a href={`${BASE}Bag`}>Cart ({cartCount})</a></div>
  </header>;
}
export function Footer({shopHref = `${BASE}Home#pieces`}: {shopHref?: string; market?: Market}) {
  const market = useMarket();
  const categoryHref = (category: string) => market ? `${BASE}Home?market=${market}#${category}` : `${BASE}Home#${category}`;
  return <footer className="hg-footer" id="site-footer">
    <div><img src={photo('helora-wordmark-white.png')} alt="HELORA" /><p>Wear Your Aura.</p></div>
    <nav className="hg-footer-links" aria-label="Footer">
       <div><h3>EXPLORE</h3><a data-testid="footer-all-pieces" href={shopHref}>All pieces</a><a href={categoryHref('rings')}>Rings</a><a href={categoryHref('necklaces')}>Necklaces</a><a href={categoryHref('earrings')}>Earrings</a>
        <label className="hg-footer-language">Language<select aria-label="Choose language" defaultValue="en" onChange={event=>{location.href=`/${event.target.value}`}}><option value="en">English</option><option value="ms">Bahasa Melayu</option></select></label>
      </div>
      <div><h3>HELP</h3><a href="mailto:hello@helora.my">Contact us</a><a href="/en/legal/shipping">Shipping Policy</a><a href="/en/journal/a-little-polish-a-longer-life">Care Guide</a></div>
      <div><h3>STUDIO</h3><a href="/en?about=1">Our Story</a><a href="/en/journal">Journal</a></div>
      <div><h3>LEGAL</h3><a href="/en/legal/terms">Terms &amp; Conditions</a><a href="/en/legal/privacy">Privacy Policy</a><a href="/en/legal/refunds-returns">Refund &amp; Return Policy</a><a href="/en/legal/cookies">Cookie Policy</a></div>
    </nav>
    <div className="hg-copyright"><span>© 2025 HELORA · A design preview only</span><label className="hg-footer-region">Region<select data-testid="market-switch" value={market} onChange={event=>setMarket(event.target.value as Market)}><option value="MY">Malaysia · RM</option><option value="SG">Singapore · S$</option></select></label></div>
  </footer>;
}
export function Notice(){return <div className="hg-notice">Design preview — no account or payment is created.</div>}
export function ProductCards({onAdd}:{onAdd?:(id:string)=>void}) {
  const market = useMarket();
  return <div className="hg-recs">{items.map((item)=><article className="hg-rec" key={item.id}>
    {/* REPLACE with HELORA's own 925 silver product photography before launch. */}
    <template dangerouslySetInnerHTML={{__html: "<!-- REPLACE with HELORA's own 925 silver product photography before launch. -->"}} />
    <img src={photo(item.image)} alt={item.name}/><h3>{item.name}</h3><p>{marketPrice(item,market)}</p><p className={`hg-collection hg-collection-${item.collection}`}><i aria-hidden="true"/>{item.collection==='essentials'?'Essentials':'Signature'}</p><p>{item.material}</p><button type="button" onClick={()=>onAdd?.(item.id)}>ADD TO BAG</button></article>)}</div>;
}
export function Frame({children, count}:{children:ReactNode;count?:number}) {
  return <div className="hg"><Header count={count}/>{children}<Footer/></div>;
}
