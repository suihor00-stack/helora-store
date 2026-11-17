import { Menu } from 'lucide-react';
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
          {['Shop', 'Necklaces', 'Earrings', 'Rings', 'Stone library'].map(label => <button type="button" key={label}>{label}</button>)}
        </nav>
        <button className="wordmark" type="button"><img className="brand-wordmark-image brand-wordmark-header" src="/__mockup/images/helora-wordmark.png" alt="HELORA" /></button>
        <div className="header-actions"><button className="header-text-link" type="button">Wishlist</button><button className="bag-button" type="button">Cart (0)</button></div>
      </header>
      <main>
        <section className="hero-section">
          <div className="hero-media"><div className="hero-visual">
            <img src="/__mockup/images/helora-campaign-current.jpg" alt="HELORA campaign preview: reclining model with sculptural gold rings in warm amber light" />
            <p className="campaign-kicker">Designed &amp; made in Malaysia</p>
            <div className="campaign-overlay">
              <h1 className="campaign-wordmark" aria-label="HELORA"><img className="brand-wordmark-image brand-wordmark-campaign" src="/__mockup/images/helora-wordmark-white.png" alt="" /></h1>
              <a className="campaign-link" href="#pieces">Shop the Collection <span aria-hidden="true">↗</span></a>
            </div>
          </div></div>
          <aside className="aura-panel" aria-label="HELORA campaign statement"><span className="aura-panel-index">HELORA / 01</span><p>Wear Your Aura.</p><span className="aura-panel-foot">A piece of your own making.</span></aside>
        </section>
        <section className="pieces-section" id="pieces">
          <div className="section-heading"><div><p className="eyebrow">The HELORA edit / 01</p><h2>Creating, Crafting<br />and Wearing.</h2></div><p className="section-aside">Chosen with feeling,<br />made to become your own.</p></div>
          <div className="product-grid">
            {['helora-necklace.jpg', 'helora-hoops.jpg', 'helora-detail.jpg'].map((image, i) => <div className="grid-item" key={image}><img style={{width:'100%', aspectRatio:'1', objectFit:'cover'}} src={`/__mockup/images/${image}`} alt={['The Solace Pendant', 'Arc Hoops', 'Rill Signet'][i]} /></div>)}
          </div>
        </section>
      </main>
    </div>
  );
}
