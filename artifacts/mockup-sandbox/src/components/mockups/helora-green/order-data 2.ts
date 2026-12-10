import type { HeloraProduct } from '../../../../../../lib/helora-catalog';

export type OrderStatus = 'Processing' | 'In transit' | 'Delivered';
export type OrderLine = { productId: string; quantity: number; variant: string };
export type TimelineStep = {
  label: 'Order received' | 'Prepared' | 'With courier' | 'Delivered';
  date?: string;
  time?: string;
};
export type OrderRecord = {
  id: string;
  date: string;
  status: OrderStatus;
  lines: OrderLine[];
  deliveryArea: string;
  method: 'Standard delivery' | 'Express delivery';
  deliveryPrice: number;
  payment: string;
  timeline: TimelineStep[];
  /** Populate only from actual supplied data; samples intentionally omit both. */
  tracking?: { number: string; courier: string; url?: string };
  invoiceUrl?: string;
};

// Fictional records for the interface preview. Dates are recent and timelines
// are intentionally illustrative, not carrier or delivery claims.
export const sampleOrders: OrderRecord[] = [
  {
    id: 'H-2462',
    date: '30 Nov 2026',
    status: 'Processing',
    lines: [{ productId: 'solace', quantity: 1, variant: 'One size' }],
    deliveryArea: 'Kuala Lumpur · Sample address omitted',
    method: 'Standard delivery',
    deliveryPrice: 0,
    payment: 'Sample method · not charged',
    timeline: [
      { label: 'Order received', date: '30 Nov 2026', time: '10:12 am' },
      { label: 'Prepared' },
      { label: 'With courier' },
      { label: 'Delivered' },
    ],
  },
  {
    id: 'H-2461',
    date: '29 Nov 2026',
    status: 'In transit',
    lines: [{ productId: 'rill', quantity: 1, variant: 'Size M' }],
    deliveryArea: 'Selangor · Sample address omitted',
    method: 'Standard delivery',
    deliveryPrice: 0,
    payment: 'Sample method · not charged',
    timeline: [
      { label: 'Order received', date: '29 Nov 2026', time: '2:34 pm' },
      { label: 'Prepared', date: '30 Nov 2026', time: '9:05 am' },
      { label: 'With courier', date: '30 Nov 2026', time: '1:20 pm' },
      { label: 'Delivered' },
    ],
  },
  {
    id: 'H-2408',
    date: '18 Nov 2026',
    status: 'Delivered',
    lines: [
      { productId: 'solace', quantity: 1, variant: 'One size' },
      { productId: 'arc', quantity: 1, variant: 'One size' },
    ],
    deliveryArea: 'Kuala Lumpur · Sample address omitted',
    method: 'Standard delivery',
    deliveryPrice: 0,
    payment: 'Sample method · not charged',
    timeline: [
      { label: 'Order received', date: '18 Nov 2026', time: '11:18 am' },
      { label: 'Prepared', date: '19 Nov 2026', time: '9:40 am' },
      { label: 'With courier', date: '19 Nov 2026', time: '1:05 pm' },
      { label: 'Delivered', date: '20 Nov 2026', time: '4:15 pm' },
    ],
  },
];

export type PricedOrderLine = OrderLine & { product: HeloraProduct; lineTotal: number };
export type PricedOrder = OrderRecord & {
  pricedLines: PricedOrderLine[];
  subtotal: number;
  total: number;
  pieceCount: number;
};

type MarketProduct = HeloraProduct & { price: number };
export function priceOrder(order: OrderRecord, products: MarketProduct[]): PricedOrder | null {
  const pricedLines: PricedOrderLine[] = [];
  for (const line of order.lines) {
    const product = products.find((entry) => entry.id === line.productId);
    if (!product) return null;
    pricedLines.push({ ...line, product, lineTotal: product.price * line.quantity });
  }
  const subtotal = pricedLines.reduce((sum, line) => sum + line.lineTotal, 0);
  const pieceCount = pricedLines.reduce((sum, line) => sum + line.quantity, 0);
  return { ...order, pricedLines, subtotal, total: subtotal + order.deliveryPrice, pieceCount };
}
