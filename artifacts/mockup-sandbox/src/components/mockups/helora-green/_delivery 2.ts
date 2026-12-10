import { useSyncExternalStore } from 'react';
import { delivery, type DeliveryConfig, type DeliveryMethod } from './_delivery-config';
import type { Market } from './_market';

export type CheckoutDelivery = { method: DeliveryMethod; state: string };
const DELIVERY_KEY = 'helora-green-demo:delivery';
const listeners = new Set<() => void>();
let memorySnapshot = '';
const defaultDelivery: CheckoutDelivery = { method: 'standard', state: '' };
export const deliveryMethods: DeliveryMethod[] = ['standard', 'express'];
export const deliveryNames: Record<DeliveryMethod, string> = {
  standard: 'Standard delivery',
  express: 'Express delivery',
};

function getSnapshot(): string {
  try { return sessionStorage.getItem(DELIVERY_KEY) ?? ''; }
  catch { return memorySnapshot; }
}

function parseSnapshot(raw: string): CheckoutDelivery {
  // Old courier/pickup values, malformed data and missing choices reset to Standard.
  try {
    const value: unknown = JSON.parse(raw);
    if (value && typeof value === 'object' && 'method' in value &&
        (value.method === 'standard' || value.method === 'express')) {
      return { method: value.method, state: 'state' in value && typeof value.state === 'string' ? value.state : '' };
    }
  } catch { /* A legacy or unavailable session has no valid delivery choice yet. */ }
  return { ...defaultDelivery };
}

export function getCheckoutDelivery(): CheckoutDelivery {
  return parseSnapshot(getSnapshot());
}

export function setCheckoutDelivery(value: CheckoutDelivery) {
  memorySnapshot = JSON.stringify(value);
  try { sessionStorage.setItem(DELIVERY_KEY, memorySnapshot); }
  catch { /* Retain only the non-sensitive method/state in memory if storage is blocked. */ }
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === DELIVERY_KEY || event.key === null) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function useCheckoutDelivery() {
  return parseSnapshot(useSyncExternalStore(subscribe, getSnapshot, () => ''));
}

export function deliveryRegion(market: Market, state: string) {
  if (market === 'SG') return 'singapore' as const;
  return ['sabah', 'sarawak', 'labuan'].includes(state.trim().toLowerCase())
    ? 'eastMalaysia' as const : 'westMalaysia' as const;
}

/** One calculation for Delivery and both payment-preview summaries. */
export function deliveryQuote(
  market: Market, checkout: CheckoutDelivery, subtotal: number, hasItems = true,
  config: DeliveryConfig = delivery,
) {
  const region = deliveryRegion(market, checkout.state);
  const rates = region === 'singapore' ? config.SG.singapore : config.MY[region];
  const threshold = config.freeShippingThreshold;
  if (threshold !== null && (!Number.isFinite(threshold) || threshold < 0)) {
    throw new Error('Delivery freeShippingThreshold must be null or a non-negative number.');
  }
  const freeStandard = hasItems && threshold !== null && subtotal >= threshold;
  const options = {
    standard: { ...rates.standard, price: freeStandard ? 0 : rates.standard.price },
    express: rates.express,
  };
  const price = hasItems ? options[checkout.method].price : 0;
  return {
    region, options, price, freeStandard, label: deliveryNames[checkout.method],
    isFree: checkout.method === 'standard' && freeStandard,
    remaining: hasItems && threshold !== null && subtotal < threshold
      ? Math.round((threshold - subtotal) * 100) / 100 : null,
    total: subtotal + price,
  };
}
