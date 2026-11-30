import { Heart, ShoppingCart, UserRound } from 'lucide-react';
import { getMarket } from './_market';
import { BASE, SHOP_PATH, getDemoBag, photo } from './_shared';

export function HomeHeader() {
  const count = getDemoBag().reduce((sum, line) => sum + line.qty, 0);
  const market = getMarket();
  const homeHref = `${BASE}Home?market=${market}`;
  const isShopPage = window.location.pathname === SHOP_PATH || window.location.pathname.endsWith('/Shop');
  const categoryHref = (category: string, anchor: string) => isShopPage
    ? `${SHOP_PATH}?category=${encodeURIComponent(category)}&market=${market}`
    : `${homeHref}#${anchor}`;
  return <header className="hg-header hg-home-header">
    <nav className="hg-nav hg-home-nav" aria-label="Main navigation">
      <a data-testid="header-shop-link" href={`${SHOP_PATH}?market=${market}`}>Shop</a>
      <a data-testid="header-category-necklaces" href={categoryHref('Necklaces','necklaces')}>Necklaces</a>
      <a data-testid="header-category-earrings" href={categoryHref('Earrings','earrings')}>Earrings</a>
      <a data-testid="header-category-rings" href={categoryHref('Rings','rings')}>Rings</a>
    </nav>
    <a className="hg-home-brand" href={homeHref} aria-label="HELORA home"><img className="hg-logo" src={photo('helora-wordmark.png')} alt="HELORA"/></a>
    <div className="hg-actions hg-home-actions">
      <a className="hg-home-heart" href="/wishlist" aria-label="Wishlist"><Heart size={19} strokeWidth={1.6}/></a>
      <a className="hg-home-action-icon" href={`${BASE}Login`} aria-label="Account" title="Account"><UserRound size={19} strokeWidth={1.6} aria-hidden="true"/></a>
      <a className="hg-home-action-icon" href={`${BASE}Bag`} aria-label={`Cart, ${count} items`} title="Cart"><ShoppingCart size={19} strokeWidth={1.6} aria-hidden="true"/><span className="hg-home-cart-count">{count}</span></a>
    </div>
  </header>;
}
