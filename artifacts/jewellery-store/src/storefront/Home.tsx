import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import meaningLogoAsset from '../../../../attached_assets/image_1796103614776.svg?url';
import { heloraCatalog } from '../../../../lib/helora-catalog';
import { BASE, Footer, photo, SHOP_PATH } from './_shared';
import { marketPrice, useMarket } from './_market';
import { HomeHeader } from './_HomeHeader';
import { ProductTile } from './_ProductTile';
import { Aura } from './_Aura';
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
  const market=useMarket();
  const storyProduct=heloraCatalog.find(product=>product.slug==='solace-pendant' && product.collection==='essentials');
  return <div className="hg hg-home">
      <HomeHeader/>
      <main className="hg-page hg-home-page">
        <section className="hg-hero">
          <img src={photo('helora-campaign-current.jpg')} alt="A HELORA campaign portrait in warm amber light wearing sculptural jewellery"/>
          <div className="hg-hero-copy"><img src={photo('helora-wordmark-white.png')} alt="HELORA"/><p>WEAR YOUR AURA.</p><a className="hg-btn hg-home-cta" href={`${BASE}Home#pieces`}>Shop the collection <ArrowRight size={15}/></a></div>
        </section>
        <section id="story" className="hg-storyband">
          <img className="hg-story-mainimg" src={photo('helora-wearing-editorial.jpg')} alt="Hands with layered rings in window light"/>
          <div className="hg-story-copy">
            <div className="hg-story-top">
              <p className="hg-eyebrow">HELORA · BASED IN MALAYSIA</p>
              <h2>Quiet things<br/>carry weight.</h2>
            </div>
            {storyProduct ? <a className="hg-story-product" href={`${BASE}product/${storyProduct.slug}`} data-testid="story-product-link">
              {storyProduct.cutout
                ? <img src={photo(storyProduct.cutout)} alt={storyProduct.name} loading="lazy"/>
                : <span className="hg-story-product-placeholder">Product cut-out, transparent PNG</span>}
              <span className="hg-story-product-caption">{storyProduct.name} · {marketPrice(storyProduct,market)} ↗</span>
            </a> : <p role="alert">Product unavailable: solace-pendant</p>}
            <div className="hg-story-bottom">
              <p>Jewellery should feel like part of you, not something you have to think about. Pieces that sit quietly, stay with you through the day, and make you feel a little more like yourself.</p>
            </div>
          </div>
        </section>
        <section id="pieces" className="hg-start">
          <div className="container hg-pieces-container">
          <div className="hg-best-head"><p className="hg-eyebrow">THE PIECES WE RETURN TO</p><h2>The ones you reach for.</h2><p className="hg-pieces-description">Small expressions of self, meant to be worn often. Find the one that feels like you.</p></div>
          <div className="hg-bestgrid">{heloraCatalog.slice(0,3).map(product=><ProductTile key={product.id} product={product} priority categoryAnchor/>)}</div>
          <div className="hg-view-all-wrap"><a className="hg-view-all" href={`${SHOP_PATH}?market=${market}`}>VIEW ALL PIECES →</a></div>
          </div>
        </section>
        <section className="hg-meaning" aria-labelledby="hg-meaning-title">
          <Aura/>
          <div className="container hg-home-content">
          <div className="hg-meaning-label"><span>THE MEANING</span><span>02</span></div>
          <div className="hg-meaning-grid">
            <div className="hg-meaning-left">
            <h2 id="hg-meaning-title" className="hg-formula">
              <span className="hg-formula-pair">
                <span className="hg-formula-words"><span>halo</span><span>aura</span></span>
                <span className="hg-formula-plus">+</span>
              </span>
              <span className="hg-formula-eqrow">
                <span className="hg-formula-eq">=</span>
                <svg className="hg-meaning-wordmark" viewBox="0 950 2555 960" role="img" aria-label="HELORA" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <filter id="hg-meaning-logo-ivory" colorInterpolationFilters="sRGB">
                      <feColorMatrix type="luminanceToAlpha" result="logo-luminance"/>
                      <feComponentTransfer in="logo-luminance" result="logo-ink-mask"><feFuncA type="table" tableValues="1 1 0 0"/></feComponentTransfer>
                      <feFlood floodColor="#F4F1EA" result="logo-ivory"/>
                      <feComposite in="logo-ivory" in2="logo-ink-mask" operator="in"/>
                    </filter>
                  </defs>
                  <image href={meaningLogoAsset} x="0" y="0" width="2839" height="2839" preserveAspectRatio="none" filter="url(#hg-meaning-logo-ivory)"/>
                </svg>
              </span>
            </h2>
            </div>
            <div className="hg-meaning-copy">
              <h3>What makes you, you?</h3>
              <p>The way you dress. The way you carry yourself. The little details you choose — even when no one else notices.</p>
              <p>We call that your aura. HELORA is inspired by halo + aura — the light you show and the presence you carry.</p>
              <a href="#rings">Discover Signature →</a>
            </div>
          </div>
          </div>
        </section>
        <section className="hg-home-newsletter" aria-labelledby="hg-newsletter-title">
          <div className="container hg-home-content hg-home-newsletter-inner">
          <div><p className="hg-eyebrow">HELORA, in your inbox</p><h2 id="hg-newsletter-title">Keep in touch.</h2></div>
          <div>
            <form className="hg-home-newsletter-form" onSubmit={event=>{event.preventDefault();setNewsletterPreview(true)}}>
              <input name="email" type="email" required placeholder="Your email address" aria-label="Email address"/>
              <button type="submit" aria-label="Preview newsletter subscription"><ArrowRight size={18}/></button>
            </form>
            {newsletterPreview&&<p className="hg-home-newsletter-status" role="status">Design preview — no subscription was created.</p>}
          </div>
          <p className="hg-home-newsletter-fineprint">Studio notes, new pieces, occasional thoughts. Unsubscribe anytime.</p>
          </div>
        </section>
      </main>
      <Footer shopHref={`${SHOP_PATH}?market=${market}`} market={market}/>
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
