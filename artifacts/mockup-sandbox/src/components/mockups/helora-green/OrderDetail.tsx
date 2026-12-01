import { useMemo, useSyncExternalStore } from 'react';
import { Frame, Notice, money, photo, useItems } from './_shared';
import { priceOrder, sampleOrders, type OrderStatus, type PricedOrder } from './order-data';
import './Orders.css';

function currentOrderId() {
  const match = window.location.pathname.match(/\/account\/orders\/([^/]+)\/?$/);
  if (!match) return 'H-2408';
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

function statusClass(status: OrderStatus) {
  return `hg-order-status hg-order-status-${status.toLowerCase().replace(' ', '-')}`;
}

function progressIndex(status: OrderStatus) {
  if (status === 'Delivered') return 3;
  if (status === 'In transit') return 2;
  return 1;
}

function StatusTimeline({ order }: { order: PricedOrder }) {
  const current = progressIndex(order.status);
  const hasMissingTimelineData = order.timeline.some((step) => !step.date || !step.time);
  return (
    <section className="hg-detail-section hg-detail-status-section" aria-labelledby="hg-detail-status">
      <h2 id="hg-detail-status">Status</h2>
      <p className="hg-timeline-disclosure">Sample timestamps shown for layout only; they are fictional.</p>
      <p className="hg-detail-disclosure">ORDER DETAILS · FICTIONAL SAMPLE</p>
      <ol className="hg-timeline">
        {order.timeline.map((step, index) => {
          const completed = index < current || order.status === 'Delivered';
          const active = index === current && order.status !== 'Delivered';
          return (
            <li key={step.label} className={`${completed ? 'is-complete' : ''} ${active ? 'is-current' : ''}`}>
              <span className="hg-timeline-marker" aria-hidden="true" />
              <div>
                <strong>{step.label}</strong>
                {step.date && step.time
                  ? <span className="hg-timeline-time">{step.date} · {step.time}</span>
                  : <span className="hg-timeline-time">Updates will appear here.</span>}
              </div>
            </li>
          );
        })}
      </ol>
      {!order.tracking && !hasMissingTimelineData && <p className="hg-detail-disclosure">Updates will appear here.</p>}
      {order.tracking&&<p className="hg-detail-disclosure">Tracking: {order.tracking.number} · {order.tracking.courier}{order.tracking.url&&/^https:\/\//.test(order.tracking.url)&&<> · <a href={order.tracking.url} target="_blank" rel="noopener noreferrer">Track with courier ↗</a></>}</p>}
      <p className="hg-detail-disclosure">Fictional sample tracking for layout demonstration only. No carrier or tracking claim.</p>
    </section>
  );
}

function ItemsSection({ order }: { order: PricedOrder }) {
  return (
    <section className="hg-detail-section hg-detail-items-section" aria-labelledby="hg-detail-items">
      <h2 id="hg-detail-items">Items</h2>
      <div className="hg-detail-items">
        {order.pricedLines.map((line) => (
          <article className="hg-detail-item" key={line.product.id}>
            <a className="hg-detail-item-image" href={`/__mockup/product/${encodeURIComponent(line.product.slug)}`} aria-label={`View ${line.product.name}`}>
              <img src={photo(line.product.image)} alt={line.product.name} />
            </a>
            <div className="hg-detail-item-info">
              <a className="hg-detail-item-name" href={`/__mockup/product/${encodeURIComponent(line.product.slug)}`}>{line.product.name}</a>
              <span>{line.variant} · Qty {line.quantity}</span>
              {order.status === 'Delivered' && (
                <a className="hg-buy-again" href={`/__mockup/product/${encodeURIComponent(line.product.slug)}`}>Buy again</a>
              )}
            </div>
            <strong className="hg-detail-item-price">{money(line.lineTotal)}</strong>
          </article>
        ))}
      </div>
      <p className="hg-detail-disclosure">ORDER COMPOSITION · {order.pieceCount} {order.pieceCount === 1 ? 'piece' : 'pieces'}</p>
    </section>
  );
}

function DeliverySection({ order }: { order: PricedOrder }) {
  return (
    <section className="hg-detail-section hg-detail-delivery-section" aria-labelledby="hg-detail-delivery">
      <h2 id="hg-detail-delivery">Delivery</h2>
      <div className="hg-delivery-grid">
        <div>
          <h3>Address</h3>
          <p>Delivery area: {order.deliveryArea}. Recipient and street address are intentionally omitted.</p>
        </div>
        <div>
          <h3>Method</h3>
          <p>{order.method}</p>
          <p>{money(order.deliveryPrice)}</p>
          <p>{order.status === 'Delivered' ? 'Standard delivery · Complete' : 'Standard delivery · In progress'}</p>
        </div>
      </div>
      <p className="hg-detail-disclosure">Sample address omitted.</p>
    </section>
  );
}

function PaymentSection({ order }: { order: PricedOrder }) {
  return (
    <section className="hg-detail-section hg-payment-section hg-detail-payment-section" aria-labelledby="hg-detail-payment">
      <h2 id="hg-detail-payment">Payment</h2>
      <dl className="hg-payment-table">
        <div><dt>Subtotal</dt><dd>{money(order.subtotal)}</dd></div>
        <div><dt>Delivery</dt><dd>{money(order.deliveryPrice)}</dd></div>
        <div className="hg-payment-total"><dt>Total</dt><dd>{money(order.total)}</dd></div>
      </dl>
      <p className="hg-payment-method">{order.payment}</p>
      <p className="hg-detail-disclosure">No real payment or personal billing details are included in this prototype.</p>
      <p className="hg-billing-record-label">Sample billing record</p>
      <p className="hg-detail-disclosure">Personal billing details have been omitted from this fictional order.</p>
    </section>
  );
}

function subscribeWidth(listener:()=>void) {
  const query=window.matchMedia('(min-width: 1100px)');
  query.addEventListener('change',listener);
  return ()=>query.removeEventListener('change',listener);
}
function OrderContent({ order }: { order: PricedOrder }) {
  const wide=useSyncExternalStore(subscribeWidth,()=>window.matchMedia('(min-width: 1100px)').matches,()=>false);
  const actions=<footer className="hg-detail-actions">
    <a href="mailto:hello@helora.my">Need help with this order?</a>
    {order.invoiceUrl&&/^(https:\/\/|\/__mockup\/)/.test(order.invoiceUrl)?<a href={order.invoiceUrl} download>Download invoice</a>:<span className="hg-invoice-disabled" aria-disabled="true" title="No invoice data is available">Download invoice</span>}
  </footer>;
  if(wide) return <div className="hg-detail-desktop-layout">
    <div><StatusTimeline order={order}/><DeliverySection order={order}/></div>
    <aside className="hg-detail-sticky-card" aria-label="Order items and payment"><ItemsSection order={order}/><PaymentSection order={order}/></aside>
    {actions}
  </div>;
  return (
    <div className="hg-detail-main-column hg-detail-layout">
      <StatusTimeline order={order} />
      <ItemsSection order={order} />
      <DeliverySection order={order} />
      <PaymentSection order={order} />
      {actions}
    </div>
  );
}

function OrderNotFound() {
  return (
    <div className="hg-order-not-found">
      <p>We could not find that sample order.</p>
      <a href="/__mockup/account/orders">Back to My orders</a>
    </div>
  );
}

export default function OrderDetail() {
  const products = useItems();
  const orderId = currentOrderId();
  const order = useMemo(() => {
    const record = sampleOrders.find((entry) => entry.id === orderId);
    return record ? priceOrder(record, products) : null;
  }, [orderId, products]);

  return (
    <Frame>
      <Notice />
      <main className="hg-page hg-order-detail-page">
        <a className="hg-back-orders" href="/__mockup/account/orders">← My orders</a>
        {order ? (
          <>
            <header className="hg-detail-header">
              <h1>Order {order.id}</h1>
              <div><span>{order.date}</span><span className={statusClass(order.status)}>{order.status}</span></div>
            </header>
            <OrderContent order={order} />
          </>
        ) : <OrderNotFound />}
      </main>
    </Frame>
  );
}
