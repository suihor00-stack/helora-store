import { useState } from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { heloraCatalog } from '../../../../../../lib/helora-catalog';
import { Footer, BASE, SHOP_PATH } from './_shared';
import { HomeHeader } from './_HomeHeader';
import { ProductTile } from './_ProductTile';
import { getMarket, setMarket, type Market } from './_market';
import { filterAndSortCatalog, type CatalogCategory, type CatalogCollection, type CatalogSort } from './_catalog-filter';
import './_group.css';
import './Home.css';
import './Shop.css';

const categories: CatalogCategory[] = ['All', 'Rings', 'Earrings', 'Necklaces', 'Bracelets'];

function getInitialCategory(): CatalogCategory {
  const requested = new URLSearchParams(window.location.search).get('category');
  return categories.find(category => category.toLowerCase() === requested?.toLowerCase()) ?? 'All';
}

export default function Shop() {
  const [category, setCategory] = useState<CatalogCategory>(getInitialCategory);
  const [collection, setCollection] = useState<CatalogCollection>('all');
  const [sort, setSort] = useState<CatalogSort>('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [market, updateMarket] = useState<Market>(getMarket);
  const products = filterAndSortCatalog(heloraCatalog, { category, collection, sort, market });
  const hasFilters = category !== 'All' || collection !== 'all' || sort !== 'featured';

  function resetFilters() {
    setCategory('All');
    setCollection('all');
    setSort('featured');
  }

  function changeMarket(next: Market) {
    updateMarket(next);
    setMarket(next);
    const url = new URL(window.location.href);
    url.searchParams.set('market', next);
    window.history.replaceState(null, '', url);
  }

  return <div className="hg hg-home hg-shop">
    <HomeHeader/>
    <main className="hg-shop-main">
      <div className="hg-shop-breadcrumb" aria-label="Breadcrumb">
        <a href={`${BASE}Home?market=${market}`}>Home</a><span aria-hidden="true">/</span><span>Shop</span><span aria-hidden="true">/</span><strong>Shop All</strong>
      </div>
      <header className="hg-shop-intro">
        <p className="hg-eyebrow">THE HELORA COLLECTION</p>
        <h1>Quiet pieces.<br/>Strong presence.</h1>
      </header>
      <section className="hg-shop-catalog" aria-label="Shop all jewellery">
        <div className="hg-shop-toolbar">
          <button data-testid="shop-filter-toggle" className={`hg-shop-filter-toggle${filtersOpen ? ' is-open' : ''}`} type="button" aria-expanded={filtersOpen} onClick={() => setFiltersOpen(open => !open)}>
            <SlidersHorizontal size={15} strokeWidth={1.7}/><span>Filters</span>
          </button>
          <div className="hg-shop-sort-count">
            <span className="hg-shop-count" data-testid="shop-product-count" aria-live="polite">{products.length} Products</span>
            <label className="hg-shop-sort">Sort by
              <select data-testid="shop-sort" value={sort} onChange={event => setSort(event.target.value as CatalogSort)} aria-label="Sort products">
                <option value="featured">Featured</option>
                <option value="price-ascending">Price low to high</option>
                <option value="price-descending">Price high to low</option>
                <option value="newest">Newest</option>
              </select>
            </label>
            <label className="hg-shop-market">Market
              <select data-testid="market-switch" value={market} onChange={event => changeMarket(event.target.value as Market)} aria-label="Market">
                <option value="MY">MY</option><option value="SG">SG</option>
              </select>
            </label>
          </div>
        </div>
        {filtersOpen && <div className="hg-shop-filters" aria-label="Collection filters">
          <span className="hg-shop-filter-label">Collection</span>
          <div className="hg-shop-collection-options">
            <button data-testid="collection-filter-all" type="button" className={collection === 'all' ? 'active' : ''} aria-pressed={collection === 'all'} onClick={() => setCollection('all')}>All collections</button>
            <button data-testid="collection-filter-essentials" type="button" className={collection === 'essentials' ? 'active' : ''} aria-pressed={collection === 'essentials'} onClick={() => setCollection('essentials')}>Essentials</button>
            <button data-testid="collection-filter-signature" type="button" className={collection === 'signature' ? 'active' : ''} aria-pressed={collection === 'signature'} onClick={() => setCollection('signature')}>Signature</button>
          </div>
          {hasFilters && <button type="button" className="hg-shop-reset" onClick={resetFilters}><RotateCcw size={13}/>Reset</button>}
        </div>}
        <nav className="hg-shop-categories" aria-label="Product categories">
          {categories.map(item => <button data-testid={`category-tab-${item.toLowerCase()}`} type="button" key={item} className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
        </nav>
        {products.length > 0
          ? <div className="hg-shop-grid">{products.map(product => <ProductTile key={product.id} product={product} market={market}/>)}</div>
          : <div className="hg-shop-empty">
              <p className="hg-eyebrow">NO PIECES IN THIS EDIT</p>
              <h2>Nothing here just yet.</h2>
              <p>Try another category or collection to find your next everyday piece.</p>
              <button type="button" onClick={resetFilters}>Reset filters</button>
            </div>}
      </section>
    </main>
    <Footer shopHref={`${SHOP_PATH}?market=${market}`} market={market}/>
  </div>;
}
