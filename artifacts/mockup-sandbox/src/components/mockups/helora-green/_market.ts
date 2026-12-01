import { useSyncExternalStore } from 'react';
import type { HeloraProduct } from '../../../../../../lib/helora-catalog';

export type Market = 'MY' | 'SG';
const MARKET_KEY = 'helora_market';
const listeners = new Set<() => void>();
let memoryMarket: Market = 'MY';

export function getMarket(): Market {
  try {
    return localStorage.getItem(MARKET_KEY) === 'SG' ? 'SG' : 'MY';
  } catch { return memoryMarket; }
}

export function setMarket(market: Market) {
  memoryMarket = market;
  try { localStorage.setItem(MARKET_KEY, market); } catch { /* Keep the choice for this session when storage is blocked. */ }
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === MARKET_KEY || event.key === null) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function useMarket() {
  return useSyncExternalStore(subscribe, getMarket, () => 'MY' as Market);
}

export function formatMoney(value: number, market: Market = getMarket()) {
  return `${market === 'SG' ? 'S$' : 'RM'} ${value.toLocaleString(market === 'SG' ? 'en-SG' : 'en-MY')}`;
}

export function marketPrice(product: Pick<HeloraProduct, 'priceMY' | 'priceSG'>, market: Market) {
  return formatMoney(market === 'SG' ? product.priceSG : product.priceMY, market);
}
