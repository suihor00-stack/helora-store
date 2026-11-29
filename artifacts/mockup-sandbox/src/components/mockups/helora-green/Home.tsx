import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Heart, ShoppingCart, UserRound, X } from 'lucide-react';
import { BASE, Footer, getDemoBag, items, photo } from './_shared';
import { getMarket, marketPrice } from './_market';
import './_group.css';
import './Home.css';

export default function Home({loginPreview=false}:{loginPreview?:boolean}) {
  const [modal,setModal]=useState(loginPreview);
  const [mode,setMode]=useState<'login'|'create'|'forgot'>('login');
  const [submitted,setSubmitted]=useState(false);
  const [newsletterPreview,setNewsletterPreview]=useState(false);
  const closeRef=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if (!modal) return;
    closeRef.current?.focus();
    const onKeyDown=(event:KeyboardEvent)=>{
      if(event.key==='Escape'){setModal(false);return;}
      if(event.key!=='Tab')return;
      const panel=closeRef.current?.closest('.hg-modal');
      const focusable=panel?.querySelectorAll<HTMLElement>('button:not([disabled]),input:not([disabled]),a[href]');
      if(!focusable?.length)return;
      const first=focusable[0],last=focusable[focusable.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    };
    document.addEventListener('keydown',onKeyDown);
    return ()=>document.removeEventListener('keydown',onKeyDown);
  },[modal]);
  const count=getDemoBag().reduce((sum,line)=>sum+line.qty,0);
  const market=getMarket();
  return <div className="hg hg-home">
      <header className="hg-header hg-home-header">
        <nav className="hg-nav hg-home-nav" aria-label="Main navigation">
          <a href={`${BASE}Home#pieces`}>Shop</a><a href={`${BASE}Home#necklaces`}>Necklaces</a><a href={`${BASE}Home#earrings`}>Earrings</a><a href={`${BASE}Home#rings`}>Rings</a>
        </nav>
        <a className="hg-home-brand" href={`${BASE}Home`} aria-label="HELORA home"><img className="hg-logo" src={photo('helora-wordmark.png')} alt="HELORA"/></a>
        <div className="hg-actions hg-home-actions">
          <a className="hg-home-heart" href="/wishlist" aria-label="Wishlist"><Heart size={19} strokeWidth={1.6}/></a>
          <a className="hg-home-action-icon" href={`${BASE}Login`} aria-label="Account" title="Account"><UserRound size={19} strokeWidth={1.6} aria-hidden="true" /></a>
          <a className="hg-home-action-icon" href={`${BASE}Bag`} aria-label={`Cart, ${count} items`} title="Cart"><ShoppingCart size={19} strokeWidth={1.6} aria-hidden="true" /><span className="hg-home-cart-count">{count}</span></a>
        </div>
      </header>
      <main className="hg-page">
        <section className="hg-hero">
          <img src={photo('helora-campaign-current.jpg')} alt="A HELORA campaign portrait in warm amber light wearing sculptural jewellery"/>
          <div className="hg-hero-copy"><img src={photo('helora-wordmark-white.png')} alt="HELORA"/><p>WEAR YOUR AURA.</p><a className="hg-btn hg-home-cta" href={`${BASE}Home#pieces`}>Shop the collection <ArrowRight size={15}/></a></div>
        </section>
        <section id="story" className="hg-storyband">
          <div className="hg-story-copy"><div><p className="hg-eyebrow">HELORA · Based in Malaysia</p><h2>Wear Your Aura.</h2><p>Good jewellery begins with a feeling. Our pieces are chosen and finished with care, then made to become part of your everyday.</p></div><span className="hg-eyebrow">Made with care, made to be yours</span></div>
          <div className="hg-photo-rail" aria-hidden="true">{[0,1,2,3].map(i=><img key={i} style={{objectPosition:`center ${34+i*10}%`}} src={photo('helora-wearing-editorial.jpg')} alt=""/>)}</div>
          <img className="hg-story-mainimg" src={photo('helora-wearing-editorial.jpg')} alt="An adult model wearing layered gold jewellery, her hands softly covering part of her face in warm light."/>
        </section>
        <section id="pieces" className="hg-start">
          <div className="hg-pieces-container">
          <div className="hg-best-head"><p className="hg-eyebrow">THE PIECES WE RETURN TO</p><h2>The ones you reach for.</h2><p className="hg-pieces-description">Small expressions of self, meant to be worn often. Find the one that feels like you.</p></div>
          <div className="hg-bestgrid">{items.map(item=><a className={`hg-bestcard hg-bestcard-${item.collection}`} href={`${BASE}Product?piece=${encodeURIComponent(item.id)}&market=${market}`} key={item.id} id={item.category.toLowerCase()}>
            {/* REPLACE with HELORA's own 925 silver product photography before launch. */}
            <template dangerouslySetInnerHTML={{__html: "<!-- REPLACE with HELORA's own 925 silver product photography before launch. -->"}} />
            <div className="hg-product-image"><img src={photo(item.image)} alt={item.name}/></div><h3>{item.name}</h3><p className="hg-product-price">{marketPrice(item,market)}</p><p className={`hg-collection hg-collection-${item.collection}`}><i aria-hidden="true"/>{item.collection==='essentials'?'Essentials':'Signature'}{item.collection==='signature'&&<span className="hg-original-tag">· HELORA Original</span>}</p></a>)}</div>
          <div className="hg-view-all-wrap"><a className="hg-view-all" href="/en#pieces">View all pieces →</a></div>
          </div>
        </section>
        <section className="hg-meaning" aria-labelledby="hg-meaning-title">
          <div className="hg-meaning-label"><span>THE MEANING</span><span>02</span></div>
          <div className="hg-meaning-grid">
            <h2 id="hg-meaning-title"><span className="hg-halo-line"><em>halo</em> <small>+</small></span><span><em>aura</em></span><span className="hg-helora-line"><small>=</small> <strong>HELORA</strong></span></h2>
            <div className="hg-meaning-copy">
              <h3>What makes you, you?</h3>
              <p>The way you dress. The way you carry yourself. The little details you choose — even when no one else notices.</p>
              <p>We call that your aura. HELORA is inspired by halo + aura — the light you show and the presence you carry.</p>
              <a href="#rings">Discover Signature →</a>
            </div>
          </div>
        </section>
        <section className="hg-home-newsletter" aria-labelledby="hg-newsletter-title">
          <div><p className="hg-eyebrow">HELORA, in your inbox</p><h2 id="hg-newsletter-title">Keep in touch.</h2></div>
          <div>
            <form className="hg-home-newsletter-form" onSubmit={event=>{event.preventDefault();setNewsletterPreview(true)}}>
              <input name="email" type="email" required placeholder="Your email address" aria-label="Email address"/>
              <button type="submit" aria-label="Preview newsletter subscription"><ArrowRight size={18}/></button>
            </form>
            {newsletterPreview&&<p className="hg-home-newsletter-status" role="status">Design preview — no subscription was created.</p>}
          </div>
          <p className="hg-home-newsletter-fineprint">Studio notes, new pieces, occasional thoughts. Unsubscribe anytime.</p>
        </section>
      </main>
      <Footer/>
    {modal&&<div className="hg-overlay" role="presentation" onMouseDown={event=>{if(event.target===event.currentTarget)setModal(false)}}>
      <section className="hg-modal" role="dialog" aria-modal="true" aria-labelledby="login-title" aria-describedby="login-preview-note"><button ref={closeRef} className="hg-modal-close" onClick={()=>setModal(false)} type="button" aria-label="Close login preview"><X size={21}/></button>
        <p className="hg-eyebrow" style={{textAlign:'center'}}>A little more HELORA</p><h2 id="login-title">{mode==='login'?'Login':mode==='create'?'Create account':'Reset password'}</h2>
        <p>{mode==='forgot'?'We’ll show a preview state, not send an email.':'Your pieces, saved for later.'}</p>
        {submitted?<div className="hg-state" role="status">Preview only. No account was created and no email was sent.</div>:<form onSubmit={e=>{e.preventDefault();setSubmitted(true)}}>
          {mode==='create'&&<label className="hg-field">Your name<input autoComplete="name" placeholder="Name"/></label>}
          <label className="hg-field">Email address<input type="email" autoComplete="email" placeholder="you@example.com"/></label>
          {mode!=='forgot'&&<label className="hg-field">Password<input type="password" autoComplete="new-password" placeholder="Preview only — do not use a real password"/><small>Preview only — please do not enter a real password.</small></label>}
          <button className="hg-btn" type="submit">{mode==='login'?'SIGN IN':mode==='create'?'CREATE ACCOUNT':'CONTINUE'} <ArrowRight size={15}/></button>
        </form>}
        <div className="hg-modal-foot">{mode==='login'?<>Forgot password? <button className="hg-text-button" onClick={()=>{setMode('forgot');setSubmitted(false)}}>Reset it</button><br/><br/>New to HELORA? <button className="hg-text-button" onClick={()=>{setMode('create');setSubmitted(false)}}>Create an account</button></>:<button className="hg-text-button" onClick={()=>{setMode('login');setSubmitted(false)}}>Back to login</button>}</div>
        <div className="hg-demo-note" id="login-preview-note">Design preview — no account or payment is created.</div>
      </section>
    </div>}
  </div>;
}
