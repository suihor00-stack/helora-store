import type { HeloraProduct } from '../../../../../../lib/helora-catalog';
import { BASE, photo } from './_shared';
import { marketPrice, useMarket } from './_market';
import { productImage } from './_product-image';

export function ProductTile({ product, priority = false, categoryAnchor = false }: { product: HeloraProduct; priority?: boolean; categoryAnchor?: boolean }) {
  const market = useMarket();
  const image = productImage(product);
  return <a id={categoryAnchor ? product.category.toLowerCase() : undefined} data-testid={`product-tile-${product.slug}`} className={`hg-bestcard hg-bestcard-${product.collection}`} href={`${BASE}Product?slug=${encodeURIComponent(product.slug)}`}>
    <div className="hg-product-image">
      <img className={`hg-product-studio${image.secondary ? ' has-lifestyle' : ''}`} style={{objectFit: image.fit}} src={photo(image.src)} alt={product.name} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'}/>
      {image.secondary && <img className="hg-product-lifestyle" style={{objectFit:'cover'}} src={photo(image.secondary)} alt="" aria-hidden="true" loading="lazy"/>}
    </div>
    <h3>{product.name}</h3>
    <p className="hg-product-price">{marketPrice(product, market)}</p>
    <p className={`hg-collection hg-collection-${product.collection}`}><i aria-hidden="true"/>{product.collection === 'essentials' ? 'Essentials' : 'Signature'}{product.collection === 'signature' && <span className="hg-original-tag">· HELORA Original</span>}</p>
  </a>;
}
