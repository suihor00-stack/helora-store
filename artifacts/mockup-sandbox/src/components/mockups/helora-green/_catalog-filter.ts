import type { HeloraProduct } from '../../../../../../lib/helora-catalog';
import type { Market } from './_market';

export type CatalogCategory = 'All' | HeloraProduct['category'];
export type CatalogCollection = 'all' | HeloraProduct['collection'];
export type CatalogSort = 'featured' | 'price-ascending' | 'price-descending' | 'newest';

export type CatalogFilters = {
  category: CatalogCategory;
  collection: CatalogCollection;
  sort: CatalogSort;
  market?: Market;
};

export function filterAndSortCatalog(products: HeloraProduct[], filters: CatalogFilters) {
  const selected = products.filter(product =>
    (filters.category === 'All' || product.category === filters.category)
    && (filters.collection === 'all' || product.collection === filters.collection),
  );
  return selected
    .map((product, index) => ({ product, index }))
    .sort((a, b) => {
      const priceA = filters.market === 'SG' ? a.product.priceSG : a.product.priceMY;
      const priceB = filters.market === 'SG' ? b.product.priceSG : b.product.priceMY;
      if (filters.sort === 'price-ascending') return priceA - priceB || a.index - b.index;
      if (filters.sort === 'price-descending') return priceB - priceA || a.index - b.index;
      if (filters.sort === 'newest') return b.index - a.index;
      return a.index - b.index;
    })
    .map(entry => entry.product);
}
