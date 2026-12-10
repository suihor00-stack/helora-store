import { useEffect, useMemo, useRef, useState } from 'react';
import { Gift, Heart, Sun, X } from 'lucide-react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { heloraCatalog } from '../../../../../../lib/helora-catalog';
import { Footer, BASE, SHOP_PATH } from './_shared';
import { marketPrice, useMarket } from './_market';
import { HomeHeader } from './_HomeHeader';
import { ProductTile } from './_ProductTile';
import { addPreviewProduct, productRecommendations, toggleProductSaved, useProductSaved } from './_product-actions';
import './_group.css';
import './Home.css';
import './Product.css';

function readSlug() {
  const pathMatch = window.location.pathname.match(/\/__mockup\/product\/([^/]+)/);
  if (pathMatch) {
    try { return decodeURIComponent(pathMatch[1]); } catch { return pathMatch[1]; }
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('slug') ?? params.get('piece');
}

const detailRows = [
  { id: 'materials', title: 'Materials' },
  { id: 'size-fit', title: 'Size & fit' },
  { id: 'care', title: 'Care' },
  { id: 'shipping', title: 'Shipping & returns' },
];

export default function Product() {
  const market = useMarket();
  const slug = readSlug();
  const product = heloraCatalog.find(item => item.slug === slug) ?? heloraCatalog.find(item => item.id === slug);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [openDetail, setOpenDetail] = useState('materials');
  const [addStatus, setAddStatus] = useState('');
  const [, setBagRevision] = useState(0);
  const [hasReachedAction, setHasReachedAction] = useState(false);
  const [actionVisible, setActionVisible] = useState(true);
  const actionRef = useRef<HTMLDivElement>(null);
  const sizeRef = useRef<HTMLFieldSetElement>(null);
  const saved = useProductSaved(product?.id ?? '');
  const images = useMemo(() => product?.images ?? [], [product]);
  const recommendations = useMemo(
    () => product ? productRecommendations(product, heloraCatalog) : [],
    [product],
  );
  const isSized = Boolean(product && (product.category === 'Rings' || product.category === 'Bracelets'));
  const collectionLabel = product?.collection === 'signature' ? 'SIGNATURE' : 'ESSENTIALS';
  const shopHref = `${SHOP_PATH}?market=${market}`;

  useEffect(() => {
    if (!actionRef.current || typeof IntersectionObserver === 'undefined') return;
    const target = actionRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      setActionVisible(entry.isIntersecting || entry.boundingClientRect.bottom > 0);
      if (entry.isIntersecting) setHasReachedAction(true);
    }, { threshold: 0 });
    observer.observe(target);
    return () => observer.disconnect();
  }, [product?.id]);

  const handleAdd = () => {
    if (!product) return;
    if (product.sizes?.length && !selectedSize) {
      setAddStatus('Choose a size to continue.');
      sizeRef.current?.scrollIntoView({block:'center',behavior:'smooth'});
      sizeRef.current?.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus({preventScroll:true});
      return;
    }
    const added = addPreviewProduct(product, selectedSize || undefined);
    if(added) setBagRevision(revision=>revision+1);
    setAddStatus(added ? `${product.name} added to your preview bag.` : 'Choose an available size to continue.');
  };

  return <div className="hg hg-home hg-product-page" data-collection={product?.collection}>
    <HomeHeader />
    <main className="hg-product-detail">
      {!product ? <section className="hg-product-not-found" aria-live="polite">
        <p className="hg-product-eyebrow">HELORA · PIECES TO KEEP CLOSE</p>
        <h1>We couldn’t find that piece.</h1>
        <a href={shopHref}>← Back to pieces</a>
      </section> : <>
        <nav className="hg-product-breadcrumbs" aria-label="Breadcrumb">
          <a href={`${BASE}Home?market=${market}`}>Home</a><span>/</span>
          <a href={shopHref}>Shop</a><span>/</span>
          <a href={`${shopHref}&category=${encodeURIComponent(product.category)}`}>{product.category}</a><span>/</span>
          <span aria-current="page">{product.name}</span>
        </nav>
        <a className="hg-product-back" data-testid="product-back-to-pieces" href={`${BASE}Home?market=${market}#pieces`}>← Back to pieces</a>
        <div className="hg-product-detail-grid">
          <section className="hg-product-gallery" aria-label={`${product.name} product images`}>
            <div className="hg-product-thumbnails" role="group" aria-label="Choose a product image">
              {images.map((image, index) => <button
                className={`hg-product-thumbnail${activeImage === index ? ' is-active' : ''}`}
                key={`${image}-${index}`}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-pressed={activeImage === index}
                data-testid={`product-thumbnail-${index + 1}`}
              >
                <img src={`/__mockup/images/${image}`} alt="" />
              </button>)}
            </div>
            <div className="hg-product-main-image">
              {images.length > 0
                ? images.map((image,index)=><img key={`${image}-${index}`} className={`hg-product-image-photo${activeImage === index ? ' is-active' : ''}`} src={`/__mockup/images/${image}`} alt={activeImage === index ? product.name : ''} aria-hidden={activeImage !== index} style={{ objectFit: product.fit }} loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'}/>)
                : <div className="hg-product-image-placeholder" role="img" aria-label="Studio image to be added">
                    <Sun size={27} strokeWidth={1.1} aria-hidden="true" /><span>STUDIO IMAGE</span>
                  </div>}
            </div>
          </section>

          <section className="hg-product-info" aria-labelledby="hg-product-title">
            <p className={`hg-product-collection hg-product-collection-${product.collection}`}>
              <i aria-hidden="true" />{collectionLabel}{product.collection === 'signature' && <span>· HELORA Original</span>}
            </p>
            <h1 id="hg-product-title">{product.name}</h1>
            <p className="hg-product-price" data-testid="product-price">{marketPrice(product, market)}</p>
            <p className="hg-product-blurb">{product.blurb}</p>
            <p className="hg-product-preview-note">Design preview — no purchase was created.</p>

            {isSized && <fieldset className="hg-product-size-field" ref={sizeRef}>
              <legend>Size</legend>
              {product.sizes?.length
                ? <div className="hg-product-size-row">{product.sizes.map(size => {
                    const unavailable = size.available === false;
                    return <button
                      type="button"
                      key={size.value}
                      className={`hg-product-size${selectedSize === size.value ? ' is-selected' : ''}${unavailable ? ' is-unavailable' : ''}`}
                      disabled={unavailable}
                      aria-pressed={selectedSize === size.value}
                      onClick={() => { setSelectedSize(size.value); setAddStatus(''); }}
                      data-testid={`product-size-${size.value}`}
                    >{size.label}</button>;
                  })}</div>
                : <p className="hg-product-size-tbc">Size options TBC.</p>}
              <DialogPrimitive.Root>
                <DialogPrimitive.Trigger className="hg-product-size-guide-trigger" type="button">Size guide</DialogPrimitive.Trigger>
                <DialogPrimitive.Overlay className="hg-product-dialog-overlay" />
                <DialogPrimitive.Content className="hg-product-guide-dialog" aria-describedby="hg-size-guide-copy">
                  <DialogPrimitive.Close className="hg-product-dialog-close" aria-label="Close size guide"><X size={18} /></DialogPrimitive.Close>
                  <p className="hg-product-eyebrow">A NOTE ON FIT</p>
                  <DialogPrimitive.Title className="hg-product-guide-title">Size guide</DialogPrimitive.Title>
                  <DialogPrimitive.Description id="hg-size-guide-copy" className="hg-product-guide-copy">
                    S, M and L are preview choices only. Final measurements and size availability are still to be confirmed.
                  </DialogPrimitive.Description>
                  <div className="hg-product-guide-options">{(product.sizes ?? []).map(size => <span key={size.value}>{size.label}</span>)}</div>
                </DialogPrimitive.Content>
              </DialogPrimitive.Root>
            </fieldset>}

            <div className="hg-product-actions" ref={actionRef}>
              <button type="button" className="hg-product-add" onClick={handleAdd} data-testid="product-add-to-bag">Add to bag</button>
              <button
                type="button"
                className={`hg-product-save${saved ? ' is-saved' : ''}`}
                aria-label={saved ? 'Remove from saved pieces' : 'Save'}
                aria-pressed={saved}
                onClick={() => toggleProductSaved(product.id)}
                data-testid="product-save"
              ><Heart size={20} strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} /><span>Save</span></button>
            </div>
            {product.stock && <p className="hg-product-stock">{product.stock}</p>}
            <p className="hg-product-live-status" aria-live="polite" data-testid="product-action-status">{addStatus}</p>

            <div className="hg-product-accordions">
              {detailRows.map(row => {
                const isOpen = openDetail === row.id;
                return <section className="hg-product-accordion" key={row.id}>
                  <h2><button type="button" aria-expanded={isOpen} onClick={() => setOpenDetail(isOpen ? '' : row.id)} data-testid={`product-detail-${row.id}`}>
                    <span>{row.title}</span><span className="hg-product-accordion-mark" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button></h2>
                  {isOpen && <div className="hg-product-accordion-copy">
                    {row.id === 'materials' && <>
                      <p>925 sterling silver</p>
                      <p>{product.plating || '[plating spec TBC]'}</p>
                      {product.stone && <p>{product.stone}</p>}
                      <p>Every piece carries a purity mark.</p>
                    </>}
                    {row.id === 'size-fit' && <div className="hg-product-dimensions">
                      {Object.entries(product.dimensions ?? {}).map(([label, value]) => <p key={label}><span>{label}</span><span aria-hidden="true">—</span><span>{value || 'TBC'}</span></p>)}
                      {Object.keys(product.dimensions ?? {}).length === 0 && <p><span>Measurements</span><span>TBC</span></p>}
                    </div>}
                    {row.id === 'care' && <p>Store in the velvet pouch. Avoid perfume, water and chlorine. Wipe with the polishing cloth.</p>}
                    {row.id === 'shipping' && <><p>{product.shippingReturns?.shipping || '[Shipping information TBC]'}</p><p>{product.shippingReturns?.returns || '[Returns policy TBC]'}</p></>}
                  </div>}
                </section>;
              })}
            </div>
            <p className="hg-product-gift-note"><Gift className="hg-product-gift-mark" size={18} strokeWidth={1.25} aria-hidden="true"/><span>Arrives like a gift — deep emerald box, velvet pouch and a note.</span></p>
          </section>
        </div>
        <section className="hg-product-recommendations" aria-labelledby="hg-product-recommendations-title">
          <div className="hg-product-recommendations-head">
            <p className="hg-product-eyebrow">PIECES THAT FEEL LIKE YOU</p>
            <h2 id="hg-product-recommendations-title">You may also like</h2>
          </div>
          <div className="hg-product-recommendation-grid">
            {recommendations.slice(0, 3).map(item => <ProductTile key={item.id} product={item} />)}
          </div>
        </section>
      </>}
    </main>
    {product && hasReachedAction && !actionVisible && <div className="hg-product-mobile-bar" role="region" aria-label="Add this piece to your bag">
      <div><span>{product.name}</span><strong>{marketPrice(product, market)}</strong></div>
      <button type="button" onClick={handleAdd} data-testid="product-mobile-add">Add to bag</button>
    </div>}
    <Footer shopHref={shopHref} market={market} />
  </div>;
}
