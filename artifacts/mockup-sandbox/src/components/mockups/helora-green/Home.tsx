import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { heloraCatalog } from '../../../../../../lib/helora-catalog';
import { BASE, Footer, photo, SHOP_PATH } from './_shared';
import { getMarket } from './_market';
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
  const market=getMarket();
  return <div className="hg hg-home">
      <HomeHeader/>
      <main className="hg-page">
        <section className="hg-hero">
          <img src={photo('helora-campaign-current.jpg')} alt="A HELORA campaign portrait in warm amber light wearing sculptural jewellery"/>
          <div className="hg-hero-copy"><img src={photo('helora-wordmark-white.png')} alt="HELORA"/><p>WEAR YOUR AURA.</p><a className="hg-btn hg-home-cta" href={`${BASE}Home#pieces`}>Shop the collection <ArrowRight size={15}/></a></div>
        </section>
        <section id="story" className="hg-storyband">
          <div className="hg-story-copy"><div><p className="hg-eyebrow">HELORA · Based in Malaysia</p><h2>Wear Your Aura.</h2><p>Good jewellery begins with a feeling. Our pieces are chosen and finished with care, then made to become part of your everyday.</p></div><span className="hg-eyebrow">Chosen to be yours</span></div>
          <div className="hg-photo-rail" aria-hidden="true">{[0,1,2,3].map(i=><img key={i} style={{objectPosition:`center ${34+i*10}%`}} src={photo('helora-wearing-editorial.jpg')} alt=""/>)}</div>
          <img className="hg-story-mainimg" src={photo('helora-wearing-editorial.jpg')} alt="An adult model wearing layered gold jewellery, her hands softly covering part of her face in warm light."/>
        </section>
        <section id="pieces" className="hg-start">
          <div className="hg-pieces-container">
          <div className="hg-best-head"><p className="hg-eyebrow">THE PIECES WE RETURN TO</p><h2>The ones you reach for.</h2><p className="hg-pieces-description">Small expressions of self, meant to be worn often. Find the one that feels like you.</p></div>
          <div className="hg-bestgrid">{heloraCatalog.slice(0,3).map(product=><ProductTile key={product.id} product={product} market={market} categoryAnchor/>)}</div>
          <div className="hg-view-all-wrap"><a className="hg-view-all" href={`${SHOP_PATH}?market=${market}`}>VIEW ALL PIECES →</a></div>
          </div>
        </section>
        <section className="hg-meaning" aria-labelledby="hg-meaning-title">
          <Aura/>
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
                <svg className="hg-meaning-wordmark" viewBox="0 0 632 257" role="img" aria-label="HELORA" xmlns="http://www.w3.org/2000/svg"><path fill="#F4F1EA" fillRule="evenodd" d="M351 44 348 27 344 23 332 21 342 19 348 14 350 1 353 13 357 18 370 20 369 22 358 23 353 28 351 44ZM125 235H87L92 232 97 225V160H29V225L30 228 39 235H1L9 230 12 221V74L10 64 1 58H40L32 62 29 68V156H97V68L93 61 86 58H125L118 62 115 67 114 88 115 225 118 231 125 235ZM226 235H130L137 231 141 224V69L139 64 131 58H224L226 95 218 75 204 62 196 60H164L159 67 158 223 163 232 193 233 204 231 210 228 220 218 230 198 226 235ZM392 253 383 257H378L386 253 390 248V241L385 238H375L332 248 302 249 285 245 265 236 234 235 242 230 245 223V71L243 64 234 58H271V60L267 61 262 68V225L264 229 267 232 276 235 304 236 357 224H379L391 229 397 236 398 243 392 253ZM356 216 334 213 322 206 311 195 298 171 293 149 294 117 304 88 314 74 322 67 333 61 344 58 364 59 374 63 384 70 394 81 404 99 410 124 409 155 403 176 398 186 392 195 378 208 356 216ZM631 237H592L598 234 600 230V222L562 82 559 87 542 150 560 168 572 189 575 207 570 222 561 230 545 235H507L490 231 482 226 476 219 465 190 456 174 447 165 441 163V220L444 230 452 233V235H414V233H417L422 229 424 224 425 105 424 68 419 61 415 60V58L481 59 501 68 512 81 518 100V118L514 133 507 145 497 154 483 160 450 163 466 170 477 180 486 196 496 222 504 229 518 232H543L553 230 561 226 568 216 569 208 565 194 553 178 538 165 528 196V209L536 216 506 215 514 212 520 205 529 183 534 162 518 152V150L525 138 539 147 559 77 556 60H573L616 220 621 231 631 237ZM355 214 369 207 376 199 383 186 390 159 391 124 385 93 375 73 366 64 360 61 345 60 335 65 328 72 318 91 312 116 311 144 315 173 324 195 339 211 355 214ZM466 159 482 152 494 136 498 120V90L490 74 482 66 467 60H448L444 63 441 73V159H466ZM200 179 198 178V164L195 157 189 153 173 152 186 150 194 146 198 137V124H200V137L204 146 211 150H221V152H213L204 156 200 166V179Z"/></svg>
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
