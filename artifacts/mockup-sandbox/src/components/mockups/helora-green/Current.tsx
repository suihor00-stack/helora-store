import { Menu } from 'lucide-react';
import { items, money, photo } from './_shared';
import './_baseline.css';
import './_baseline-home.css';

// Source extraction: AppStorefront header, hero and collection introduction.
// Navigation/state is intentionally stubbed for this read-only comparison.
export function Current() {
  return (
    <div className="helora-app">
      <header className="site-header">
        <button className="mobile-menu" type="button" aria-label="Navigation"><Menu size={20} /></button>
        <nav className="main-nav" aria-label="Main navigation">
          {['Shop', 'Necklaces', 'Earrings', 'Rings'].map(label => <button type="button" key={label}>{label}</button>)}
        </nav>
        <button className="wordmark" type="button"><img className="brand-wordmark-image brand-wordmark-header" src="/__mockup/images/helora-wordmark.png" alt="HELORA" /></button>
        <div className="header-actions"><button className="header-text-link" type="button">Wishlist</button><button className="bag-button" type="button">Cart (0)</button></div>
      </header>
      <main>
        <section className="hero-section">
          <div className="hero-media"><div className="hero-visual">
            <img src="/__mockup/images/helora-campaign-current.jpg" alt="HELORA campaign preview: reclining model with sculptural gold rings in warm amber light" />
            <p className="campaign-kicker">WEAR YOUR AURA.</p>
            <div className="campaign-overlay">
              <h1 className="campaign-wordmark" aria-label="HELORA"><img className="brand-wordmark-image brand-wordmark-campaign" src="/__mockup/images/helora-wordmark-white.png" alt="" /></h1>
              <a className="campaign-link" href="#pieces">Shop the Collection <span aria-hidden="true">↗</span></a>
            </div>
          </div></div>
          <aside className="aura-panel" aria-label="HELORA campaign statement"><span className="aura-panel-index">HELORA / 01</span><p>Wear Your Aura.</p><span className="aura-panel-foot">A piece of your own making.</span></aside>
        </section>
        <section className="pieces-section" id="pieces">
          <div className="section-heading"><div><p className="eyebrow">THE PIECES WE RETURN TO</p><h2>Start here.</h2></div><p className="section-aside">Chosen with feeling,<br />made to become your own.</p></div>
          <div className="product-grid">
            {items.map(item => <div className="grid-item" key={item.id}><img style={{width:'100%', aspectRatio:'1', objectFit:'cover'}} src={photo(item.image)} alt={item.name} /><p>{item.name} · {money(item.price)} / S${item.priceSG}</p><p className={`hg-collection hg-collection-${item.collection}`}><i aria-hidden="true" />{item.collection==='essentials'?'Essentials':'Signature'}</p><p>{item.material}</p></div>)}
          </div>
        </section>
      </main>
    </div>
  );
}
