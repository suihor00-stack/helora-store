import type { HeloraProduct } from '../../../../../../lib/helora-catalog';
import { BASE, photo } from './_shared';
import { marketPrice, type Market } from './_market';

export function ProductTile({ product, market, categoryAnchor = false }: { product: HeloraProduct; market: Market; categoryAnchor?: boolean }) {
  return <a id={categoryAnchor ? product.category.toLowerCase() : undefined} data-testid={`product-tile-${product.slug}`} className={`hg-bestcard hg-bestcard-${product.collection}`} href={`${BASE}Product?slug=${encodeURIComponent(product.slug)}&market=${market}`}>
    <div className="hg-product-image">
      <img className={`hg-product-studio${product.imageLifestyle ? ' has-lifestyle' : ''}`} src={photo(product.imageStudio)} alt={product.name}/>
      {product.imageLifestyle && <img className="hg-product-lifestyle" src={photo(product.imageLifestyle)} alt="" aria-hidden="true"/>}
    </div>
    <h3>{product.name}</h3>
    <p className="hg-product-price">{marketPrice(product, market)}</p>
    <p className={`hg-collection hg-collection-${product.collection}`}><i aria-hidden="true"/>{product.collection === 'essentials' ? 'Essentials' : 'Signature'}{product.collection === 'signature' && <span className="hg-original-tag">· HELORA Original</span>}</p>
  </a>;
}
