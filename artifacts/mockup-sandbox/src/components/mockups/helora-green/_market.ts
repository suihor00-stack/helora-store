import type { HeloraProduct } from '../../../../../../lib/helora-catalog';

export type Market = 'MY' | 'SG';
const MARKET_KEY = 'helora-green-demo:market';

// This isolated preview has no storefront market provider. Explicit preview
// URLs take priority; the detail-page switch persists the choice for the home.
export function getMarket(): Market {
  const requested = new URLSearchParams(window.location.search).get('market');
  if (requested === 'MY' || requested === 'SG') {
    setMarket(requested);
    return requested;
  }
  try {
    return localStorage.getItem(MARKET_KEY) === 'SG' ? 'SG' : 'MY';
  } catch { return 'MY'; }
}

export function setMarket(market: Market) {
  try { localStorage.setItem(MARKET_KEY, market); } catch { /* URL retains preview choice. */ }
}

export function marketPrice(product: Pick<HeloraProduct, 'priceMY' | 'priceSG'>, market: Market) {
  return market === 'SG'
    ? `S$ ${product.priceSG.toLocaleString('en-SG')}`
    : `RM ${product.priceMY.toLocaleString('en-MY')}`;
}
