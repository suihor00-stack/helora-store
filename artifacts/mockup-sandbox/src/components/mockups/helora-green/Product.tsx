import { useState } from 'react';
import { heloraCatalog } from '../../../../../../lib/helora-catalog';
import { BASE, Footer, photo, SHOP_PATH } from './_shared';
import { getMarket, marketPrice, setMarket, type Market } from './_market';
import { HomeHeader } from './_HomeHeader';
import './_group.css';
import './Home.css';

export default function Product() {
  const [market, updateMarket] = useState<Market>(getMarket);
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const id = params.get('piece');
  const product = heloraCatalog.find(item => item.slug === slug) ?? heloraCatalog.find(item => item.id === id);
  const home = `${BASE}Home?market=${market}#pieces`;
  return <div className="hg hg-home hg-product-page">
    <HomeHeader/>
    <main className="hg-product-detail">
      <a data-testid="product-back-to-pieces" href={home}>← Back to pieces</a>
      {!product ? <h1>Piece not found.</h1> : <div className="hg-product-detail-grid">
        <div className="hg-product-detail-image"><img src={photo(product.imageStudio)} alt={product.name}/></div>
        <div>
          <p className="hg-eyebrow">{product.collection === 'signature' ? 'Signature · HELORA Original' : 'Essentials'}</p>
          <h1>{product.name}</h1>
          <p>{marketPrice(product, market)}</p>
          <label className="hg-market-select">Market
            <select data-testid="market-switch" value={market} onChange={event => {
              const next = event.target.value as Market;
              updateMarket(next);
              setMarket(next);
              const url = new URL(window.location.href);
              url.searchParams.set('market', next);
              window.history.replaceState(null, '', url);
            }}><option value="MY">Malaysia · MYR</option><option value="SG">Singapore · SGD</option></select>
          </label>
          <p>{product.material}</p><p>{product.category}</p>
          <p>Jewellery chosen with care, finished and checked by HELORA. Pieces to live in, and keep close.</p>
          <p className="hg-product-preview-note">Design preview — no purchase was created.</p>
        </div>
      </div>}
    </main>
      <Footer shopHref={`${SHOP_PATH}?market=${market}`} market={market}/>
  </div>;
}
