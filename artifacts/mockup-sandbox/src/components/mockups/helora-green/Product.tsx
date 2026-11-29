import { useState } from 'react';
import { BASE, Footer, Header, items, photo } from './_shared';
import { getMarket, marketPrice, setMarket, type Market } from './_market';
import './_group.css';
import './Home.css';

export default function Product() {
  const [market, updateMarket] = useState<Market>(getMarket);
  const id = new URLSearchParams(window.location.search).get('piece');
  const product = items.find(item => item.id === id);
  const home = `${BASE}Home?market=${market}#pieces`;
  return <div className="hg hg-home hg-product-page">
    <Header />
    <main className="hg-product-detail">
      <a href={home}>← Back to pieces</a>
      {!product ? <h1>Piece not found.</h1> : <div className="hg-product-detail-grid">
        {/* REPLACE with HELORA's own 925 silver product photography before launch. */}
        <img src={photo(product.image)} alt={product.name} />
        <div>
          <p className="hg-eyebrow">{product.collection === 'signature' ? 'Signature · HELORA Original' : 'Essentials'}</p>
          <h1>{product.name}</h1>
          <p>{marketPrice(product, market)}</p>
          <label className="hg-market-select">Market
            <select value={market} onChange={event => {
              const next = event.target.value as Market;
              updateMarket(next);
              setMarket(next);
              const url = new URL(window.location.href);
              url.searchParams.set('market', next);
              window.history.replaceState(null, '', url);
            }}><option value="MY">Malaysia · MYR</option><option value="SG">Singapore · SGD</option></select>
          </label>
          <p>{product.material}</p><p>{product.category}</p>
          <p>{product.detail}</p>
          <p className="hg-product-preview-note">Design preview — no purchase was created.</p>
        </div>
      </div>}
    </main>
    <Footer />
  </div>;
}
