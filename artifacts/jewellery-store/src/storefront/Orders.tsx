import { useMemo, useState } from 'react';
import { BASE, Frame, Notice, money, photo, useItems } from './_shared';
import { priceOrder, sampleOrders, type OrderStatus, type PricedOrder } from './order-data';
import './Orders.css';

type Filter = 'All' | 'In transit' | 'Delivered';
const filters: Filter[] = ['All', 'In transit', 'Delivered'];
const ORDERS_FILTER_MIN = 10;

function statusClass(status: OrderStatus) {
  return `hg-order-status hg-order-status-${status.toLowerCase().replace(' ', '-')}`;
}

function orderHref(id: string) {
  return `${BASE}account/orders/${encodeURIComponent(id)}`;
}

function OrderCard({ order }: { order: PricedOrder }) {
  const names = order.pricedLines.map((line) => line.product.name).join(', ');
  const thumbnails = order.pricedLines.flatMap((line) =>
    Array.from({ length: line.quantity }, (_, index) => ({
      product: line.product,
      key: `${line.product.id}-${index}`,
    })),
  );
  return (
    <article className="hg-order-card" data-testid={`card-order-${order.id}`}>
      <div className="hg-order-card-head">
        <div className="hg-order-identity">
          <strong>Order {order.id}</strong>
          <span>{order.date}</span>
        </div>
        <span className={statusClass(order.status)}>{order.status}</span>
      </div>
      <div className="hg-order-card-content">
        <div className="hg-order-card-products">
          <div className="hg-order-thumbnails" aria-label={`${order.pieceCount} pieces`}>
            {thumbnails.slice(0, 3).map(({ product, key }) => (
              <img key={key} src={photo(product.image)} alt={product.name} />
            ))}
            {order.pieceCount > 3 && <span className="hg-order-more">+{order.pieceCount - 3}</span>}
          </div>
          <p className="hg-order-summary" title={names}>{names}</p>
        </div>
        <div className="hg-order-card-total">
          <div className="hg-order-total-copy">
            <strong>{money(order.total)}</strong>
            <span>{order.pieceCount} {order.pieceCount === 1 ? 'piece' : 'pieces'}</span>
          </div>
          <a
            href={orderHref(order.id)}
            className={`hg-order-action ${order.status === 'Delivered' ? 'hg-order-action-outline' : ''}`}
            data-testid={`link-order-detail-${order.id}`}
          >
            {order.status === 'Delivered' ? 'View details' : 'Track order'}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Orders() {
  const products = useItems();
  const [filter, setFilter] = useState<Filter>('All');
  const records = useMemo(
    () => sampleOrders.map((order) => priceOrder(order, products)).filter((order): order is PricedOrder => order !== null),
    [products],
  );
  const showFilters = records.length > ORDERS_FILTER_MIN;
  const filtered = records.filter((order) => !showFilters || filter === 'All' || order.status === filter);
  const counts: Record<Filter, number> = {
    All: records.length,
    'In transit': records.filter((order) => order.status === 'In transit').length,
    Delivered: records.filter((order) => order.status === 'Delivered').length,
  };

  return (
    <Frame>
      <Notice />
      <main className="container hg-page hg-orders-layout hg-account-orders">
        <aside className="hg-side-menu hg-orders-side">
          <h2>Your account</h2>
          <nav aria-label="Account">
            <a href={`${BASE}Login`}>My details</a>
            <a href={`${BASE}account/orders`} className="active" aria-current="page">My orders</a>
            <a href={`${BASE}Login`}>Address book</a>
            <a href={`${BASE}Login`}>Account preferences</a>
          </nav>
          <p className="hg-notice-inline">Sample account records only. No personal information is shown.</p>
        </aside>
        <section className="hg-orders-main" aria-labelledby="hg-orders-title" data-show-filters={showFilters}>
          <h1 id="hg-orders-title">My orders</h1>
          {showFilters && <div className="hg-tabs hg-order-filters" role="tablist" aria-label="Filter orders">
            {filters.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                className={filter === tab ? 'active' : ''}
                onClick={() => setFilter(tab)}
                data-testid={`filter-orders-${tab.toLowerCase().replace(' ', '-')}`}
              >
                {tab}<span>{counts[tab]}</span>
              </button>
            ))}
          </div>}
          {filtered.length ? (
            <div className="hg-order-list">
              {filtered.map((order) => <OrderCard key={order.id} order={order} />)}
            </div>
          ) : (
            <div className="hg-order-empty">
              <span className="hg-order-empty-mark" aria-hidden="true" />
              <h2>No orders in this view.</h2>
              <p>Try another filter to see the sample records.</p>
            </div>
          )}
        </section>
      </main>
    </Frame>
  );
}
