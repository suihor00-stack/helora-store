import { useSyncExternalStore } from 'react';
import type { Market } from './_market';

export const emptyAddress = {
  firstName:'', lastName:'', email:'', phone:'', address1:'', address2:'',
  city:'', postcode:'', country:'',
};
export type Address = typeof emptyAddress;
export type AddressField = keyof Address;
type CheckoutState = { address: Address; payment: string; deliverySaved: boolean };
const KEY = 'helora-green-demo:checkout';
const listeners = new Set<() => void>();
let memory = '';
function snapshot() {
  try { return sessionStorage.getItem(KEY) ?? memory; } catch { return memory; }
}
function parse(raw: string): CheckoutState {
  let data: Partial<CheckoutState> = {};
  try { data = JSON.parse(raw) ?? {}; } catch { /* Start an empty preview session. */ }
  const address = { ...emptyAddress };
  for (const key of Object.keys(address) as AddressField[]) {
    if (typeof data.address?.[key] === 'string') address[key] = data.address[key];
  }
  return { address, payment:['online','wallet','cod'].includes(data.payment ?? '') ? data.payment! : 'online', deliverySaved:data.deliverySaved === true };
}
export function saveCheckout(patch: Partial<CheckoutState>) {
  memory = JSON.stringify({ ...parse(snapshot()), ...patch });
  try { sessionStorage.setItem(KEY,memory); } catch { /* Keep entered fields in this tab's memory if storage is blocked. */ }
  listeners.forEach(fn=>fn());
}
function subscribe(fn:()=>void) {
  listeners.add(fn);
  const onStorage=(event:StorageEvent)=>{if(event.key===KEY || event.key===null) fn();};
  window.addEventListener('storage',onStorage);
  return ()=>{listeners.delete(fn);window.removeEventListener('storage',onStorage);};
}
export function useCheckoutState() {
  return parse(useSyncExternalStore(subscribe,snapshot,()=>''));
}
export function addressErrors(address: Address) {
  const errors: Partial<Record<AddressField,string>> = {};
  for (const key of ['firstName','lastName','email','address1','city','postcode','country'] as AddressField[]) {
    if (!address[key].trim()) errors[key]='This field is required.';
  }
  if (address.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email)) errors.email='Enter a valid email address.';
  if (address.postcode && !/^\d{5,6}$/.test(address.postcode.trim())) errors.postcode='Enter a valid 5 or 6 digit postcode.';
  if (address.country==='SG' && /^\d{5}$/.test(address.postcode.trim())) errors.postcode='Enter a 6 digit Singapore postcode.';
  if (address.country==='MY' && /^\d{6}$/.test(address.postcode.trim())) errors.postcode='Enter a 5 digit Malaysia postcode.';
  return errors;
}
export function addressMarket(address: Address): Market | null {
  if (/^\d{6}$/.test(address.postcode.trim())) return 'SG';
  if (/^\d{5}$/.test(address.postcode.trim())) return 'MY';
  return address.country==='MY' || address.country==='SG' ? address.country : null;
}
