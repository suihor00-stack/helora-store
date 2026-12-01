import { heloraCatalog } from '../../../../../../lib/helora-catalog';
import { BASE, Footer, photo, SHOP_PATH } from './_shared';
import { marketPrice, useMarket } from './_market';
import { productImage } from './_product-image';
import { HomeHeader } from './_HomeHeader';
import './_group.css';
import './Home.css';

export default function Product() {
  const market = useMarket();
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
        <div className="hg-product-detail-image"><img src={photo(productImage(product).src)} style={{objectFit:productImage(product).fit}} alt={product.name} loading="eager" fetchPriority="high"/></div>
        <div>
          <p className="hg-eyebrow">{product.collection === 'signature' ? 'Signature · HELORA Original' : 'Essentials'}</p>
          <h1>{product.name}</h1>
          <p>{marketPrice(product, market)}</p>
          <p>{product.material}</p><p>{product.category}</p>
          <p>Jewellery chosen with care, finished and checked by HELORA. Pieces to live in, and keep close.</p>
          <p className="hg-product-preview-note">Design preview — no purchase was created.</p>
        </div>
      </div>}
    </main>
      <Footer shopHref={`${SHOP_PATH}?market=${market}`} market={market}/>
  </div>;
}
