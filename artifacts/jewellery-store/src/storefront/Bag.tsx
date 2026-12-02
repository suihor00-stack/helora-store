import { useMemo, useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { BASE, Frame, Notice, getDemoBag, useItems, money, photo, ProductCards, setDemoBag } from './_shared';

export default function Bag() {
  const items=useItems();
  const [bag,setBagState]=useState(getDemoBag);
  const updateBag=(next: typeof bag | ((old:typeof bag)=>typeof bag))=>setBagState(old=>{
    const value=typeof next==='function'?next(old):next;
    setDemoBag(value);
    return value;
  });
  const lines=useMemo(()=>bag.map(line=>({...items.find(p=>p.id===line.id)!,qty:line.qty,size:line.size})),[bag,items]);
  const total=lines.reduce((sum,line)=>sum+line.price*line.qty,0);
  const change=(id:string,size:string|undefined,delta:number)=>updateBag(old=>old.map(line=>line.id===id&&line.size===size?{...line,qty:line.qty+delta}:line).filter(line=>line.qty>0));
  const add=(id:string)=>updateBag(old=>old.some(line=>line.id===id)?old.map(line=>line.id===id?{...line,qty:line.qty+1}:line):[...old,{id,qty:1}]);
  const count=bag.reduce((sum,line)=>sum+line.qty,0);
  return <Frame count={count}><Notice/><main className="container hg-page hg-checkout">
    <section className="hg-checkout-main">
      <p className="hg-eyebrow">Your edit / {count} {count===1?'piece':'pieces'}</p><h1>Shopping bag</h1>
      {lines.length?<div className="hg-products">{lines.map(line=><article className="hg-line" key={`${line.id}:${line.size??''}`}>
        <img src={photo(line.image)} alt={line.name}/><div><h3>{line.name}</h3><p>{line.detail}</p><p className="hg-line-price">{money(line.price)}</p></div>
        <div className="hg-qty" aria-label={`${line.name}${line.size?` size ${line.size}`:''} quantity`}><button aria-label="Decrease quantity" onClick={()=>change(line.id,line.size,-1)}><Minus size={13}/></button><span>{line.qty}</span><button aria-label="Increase quantity" onClick={()=>change(line.id,line.size,1)}><Plus size={13}/></button></div>
        <button className="hg-remove" onClick={()=>updateBag(old=>old.filter(x=>x.id!==line.id||x.size!==line.size))}>Remove</button>
      </article>)}</div>:<div className="hg-products-empty"><h2>Your bag is taking a breath.</h2><p>There’s nothing here just yet. Find a piece that feels like you.</p><a className="hg-btn hg-btn-outline" href={`${BASE}Home#pieces`}>EXPLORE PIECES</a></div>}
      <h2 style={{font:'700 25px Arial,Helvetica,sans-serif',color:'var(--forest)',margin:'50px 0 0'}}>Complete your experience</h2><ProductCards onAdd={add}/>
    </section>
    <aside className="hg-summary"><h2>Your total</h2><div className="hg-total-row"><span>Subtotal</span><strong>{money(total)}</strong></div><div className="hg-total-row"><span>Delivery</span><span>Calculated next</span></div><div className="hg-total-row"><span>Total</span><strong>{money(total)}</strong></div><p style={{fontSize:10,color:'var(--muted)'}}>Delivery options are shown in the next design step.</p>{lines.length>0?<a className="hg-btn" style={{width:'100%',marginTop:10}} href={`${BASE}Delivery`}>CONTINUE TO DELIVERY <ArrowRight size={15}/></a>:<button className="hg-btn" style={{width:'100%',marginTop:10,opacity:.48,cursor:'not-allowed'}} disabled>YOUR BAG IS EMPTY</button>}<div className="hg-demo-note">Design preview — no account or payment is created.</div></aside>
  </main></Frame>;
}
