import { useSyncExternalStore } from 'react';
import type { HeloraProduct } from '../../../../../../lib/helora-catalog';
import { getDemoBag, setDemoBag } from './_shared';

const SAVED_KEY = 'helora-preview-wishlist';
const CHANGE = 'helora-preview-wishlist-change';
let memorySaved: string[] = [];

function readSaved(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(SAVED_KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter((value): value is string => typeof value === 'string') : [];
  } catch { return memorySaved; }
}

function subscribe(listener: () => void) {
  window.addEventListener(CHANGE, listener);
  const onStorage = (event: StorageEvent) => {
    if(event.key === SAVED_KEY || event.key === null) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(CHANGE, listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function useProductSaved(id: string) {
  return useSyncExternalStore(subscribe, () => readSaved().includes(id), () => false);
}

export function toggleProductSaved(id: string) {
  const old = readSaved();
  const next = old.includes(id) ? old.filter(value=>value !== id) : [...old,id];
  memorySaved = next;
  try { localStorage.setItem(SAVED_KEY,JSON.stringify(next)); } catch { /* Retain selection for this preview session. */ }
  window.dispatchEvent(new Event(CHANGE));
}

export function addPreviewProduct(product: HeloraProduct, size?: string) {
  if(product.sizes?.length && !product.sizes.some(option=>option.value === size && option.available !== false)) {
    return false;
  }
  const bag = getDemoBag();
  const existing = bag.find(line=>line.id === product.id && line.size === size);
  setDemoBag(existing
    ? bag.map(line=>line === existing ? {...line,qty:line.qty+1} : line)
    : [...bag,{id:product.id,qty:1,...(size ? {size} : {})}]);
  return true;
}

export function productRecommendations(product: HeloraProduct, catalog: HeloraProduct[]) {
  const others = catalog.filter(item=>item.id !== product.id);
  if(product.collection === 'essentials') {
    return [
      ...others.filter(item=>item.collection === 'essentials').slice(0,2),
      ...others.filter(item=>item.collection === 'signature').slice(0,1),
    ];
  }
  return [...others.filter(item=>item.category === product.category),...others.filter(item=>item.category !== product.category)].slice(0,3);
}
