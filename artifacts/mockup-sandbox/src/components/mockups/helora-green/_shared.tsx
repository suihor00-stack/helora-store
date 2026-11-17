import type { ReactNode } from 'react';
import './_group.css';

export const BASE = '/__mockup/preview/helora-green/';
export const photo = (name: string) => `/__mockup/images/${name}`;
export type CartLine = { id: string; qty: number };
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
export const items = [
  { id:'solace', name:'Solace Pendant', category:'Necklaces', price:285, image:'helora-necklace.jpg', detail:'A small light to keep close.' },
  { id:'arc', name:'Arc Hoops', category:'Earrings', price:210, image:'helora-hoops.jpg', detail:'Softly sculpted, made for every day.' },
  { id:'rill', name:'Rill Signet', category:'Rings', price:340, image:'helora-detail.jpg', detail:'A hand-finished line with its own character.' },
];
export const money = (v:number) => `RM ${v.toLocaleString('en-MY')}`;

export function Header({count}:{count?:number}) {
  const cartCount=count??getDemoBag().reduce((sum,line)=>sum+line.qty,0);
  return <header className="hg-header">
    <nav className="hg-nav" aria-label="Main navigation">
      <a href={`${BASE}Home`}>Shop</a><a href={`${BASE}Home#necklaces`}>Necklaces</a><a href={`${BASE}Home#earrings`}>Earrings</a><a href={`${BASE}Home#rings`}>Rings</a><a href="/stone-library">Stone library</a>
    </nav>
    <a href={`${BASE}Home`} aria-label="HELORA home"><img className="hg-logo" src={photo('helora-wordmark.png')} alt="HELORA" /></a>
    <div className="hg-actions"><a href="/wishlist">Wishlist</a><a href={`${BASE}Login`}>Account</a><a href={`${BASE}Bag`}>Cart ({cartCount})</a></div>
  </header>;
}
export function Footer() {
  return <footer className="hg-footer">
    <div><img src={photo('helora-wordmark-white.png')} alt="HELORA" /><p>Small-batch jewellery, made by hand in Malaysia. Pieces to live in, and keep close.</p></div>
    <nav className="hg-footer-links"><a href={`${BASE}Home`}>Shop all</a><a href={`${BASE}Orders`}>Your orders</a><a href={`${BASE}Login`}>Account</a><a href={`${BASE}Home#story`}>Our atelier</a></nav>
    <div className="hg-copyright">© 2025 HELORA · A design preview only</div>
  </footer>;
}
export function Notice(){return <div className="hg-notice">Design preview — no account or payment is created.</div>}
export function ProductCards({onAdd}:{onAdd?:(id:string)=>void}) {
  return <div className="hg-recs">{items.map((item)=><article className="hg-rec" key={item.id}><img src={photo(item.image)} alt={item.name}/><h3>{item.name}</h3><p>{money(item.price)}</p><button type="button" onClick={()=>onAdd?.(item.id)}>ADD TO BAG</button></article>)}</div>;
}
export function Frame({children, count}:{children:ReactNode;count?:number}) {
  return <div className="hg"><Header count={count}/>{children}<Footer/></div>;
}
