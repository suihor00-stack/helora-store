import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Heart,
  Instagram,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { type FormEvent, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, useRoute, Router as WouterRouter } from 'wouter';
import heroImage from '../attached_assets/generated_images/aurelia-hero.jpg';
import necklaceImage from '../attached_assets/generated_images/aurelia-necklace.jpg';
import hoopsImage from '../attached_assets/generated_images/aurelia-hoops.jpg';
import { fetchProducts } from '@/lib/store-data';

const queryClient = new QueryClient();

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  tone: string;
  note: string;
  detail: string;
  featured?: boolean;
};

type BagLine = Product & { quantity: number };

const seedProducts: Product[] = [
  {
    id: '01',
    name: 'The Solace Pendant',
    category: 'Necklaces',
    price: 285,
    image: necklaceImage,
    tone: '14k recycled gold · freshwater pearl',
    note: 'A small, luminous anchor.',
    detail: 'Hand-finished in our London studio, the Solace holds one quiet pearl on a fine, adjustable chain.',
    featured: true,
  },
  {
    id: '02',
    name: 'Arc Hoops',
    category: 'Earrings',
    price: 210,
    image: hoopsImage,
    tone: '14k recycled gold',
    note: 'Everyday, with a little edge.',
    detail: 'An imperfect circle with a softly hammered surface. Light enough for all-day wear, considered enough to keep.',
    featured: true,
  },
  {
    id: '03',
    name: 'Rill Signet',
    category: 'Rings',
    price: 340,
    image: heroImage,
    tone: '14k recycled gold · hand-textured',
    note: 'A thumbprint in metal.',
    detail: 'A low, sculpted signet with a hand-drawn line through its face. Each one carries the marks of its making.',
    featured: true,
  },
  {
    id: '04',
    name: 'Stillwater Chain',
    category: 'Necklaces',
    price: 390,
    image: heroImage,
    tone: '14k recycled gold · 18"',
    note: 'The one you never take off.',
    detail: 'A fine curb chain with a soft, fluid drape. Layer it or let it speak alone.',
  },
  {
    id: '05',
    name: 'Morrow Studs',
    category: 'Earrings',
    price: 155,
    image: hoopsImage,
    tone: 'Sterling silver · vermeil',
    note: 'Small light, close to the skin.',
    detail: 'Pebble-like studs made to sit close. Sold as a pair and polished by hand.',
  },
  {
    id: '06',
    name: 'Contour Band',
    category: 'Rings',
    price: 265,
    image: necklaceImage,
    tone: '14k recycled gold',
    note: 'A line that keeps returning.',
    detail: 'A gently undulating band that catches light from every angle. Wear it alone or in a stack.',
  },
];

const categories = ['All pieces', 'Necklaces', 'Earrings', 'Rings'];

const heroSlides = [
  { image: heroImage, label: 'Objects with a pulse' },
  { image: necklaceImage, label: 'A small, luminous anchor' },
  { image: hoopsImage, label: 'Everyday, with a little edge' },
  { image: heroImage, label: 'Made to gather stories' },
  { image: necklaceImage, label: 'A quiet thing to keep' },
  { image: hoopsImage, label: 'Considered in every curve' },
];

type JournalEntry = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  date: string;
  paragraphs: string[];
};

const journalEntries: JournalEntry[] = [
  {
    slug: 'a-little-polish-a-longer-life',
    category: 'On care',
    title: 'A little polish, a longer life.',
    summary: 'The quiet ritual of caring for the pieces that stay close.',
    date: '12.06.24',
    paragraphs: [
      'There is a particular kind of comfort in caring for something you wear every day. A soft cloth, a little time, the familiar shape resting in your palm.',
      'Polishing is less about making a piece look new than letting it return to itself. Wipe away the day gently. Let the small marks remain. They are part of the story too.',
      'Keep your pieces somewhere dry and close at hand. Take them off before sleep, swimming or a long shower, then let them wait for you in their own quiet place.',
      'The best things are not kept perfect. They are kept with care.',
    ],
  },
  {
    slug: 'why-the-hand-still-matters',
    category: 'In the studio',
    title: 'Why the hand still matters.',
    summary: 'On the traces, pauses and small decisions that make a piece feel alive.',
    date: '28.05.24',
    paragraphs: [
      'A hand notices what a machine can pass over. The slight turn of a surface. The place where a curve should soften. The moment when something feels finished, not merely complete.',
      'In the studio, making is a conversation between the material and the person holding it. The pace is slower. The marks are allowed to stay visible.',
      'That is what gives an everyday piece its pulse — not perfection, but attention.',
      'We make things to be worn often, and to gather a little of your life as they go.',
    ],
  },
  {
    slug: 'the-light-between-moments',
    category: 'A note from HELORA',
    title: 'The light between moments.',
    summary: 'A small note on ordinary days, warm rooms and the things we keep.',
    date: '09.04.24',
    paragraphs: [
      'Some of the moments we remember best were not meant to be remembered. A hand on a shoulder in a crowded room. Late light across the kitchen table. The walk home after everyone else has gone.',
      'A little shine catches those moments without asking them to become more than they were.',
      'Wear what brings you back to yourself. Let it be quiet. Let it be enough.',
    ],
  },
  {
    slug: 'care-for-what-you-keep',
    category: 'On care',
    title: 'Care for what you keep.',
    summary: 'A slower way to live with the small things that matter.',
    date: '18.03.24',
    paragraphs: [
      'Keeping something is an active kind of love. It asks for attention, but never all at once.',
      'Make a small place for the things you reach for most. A dish beside the bed. A soft cloth in the drawer. A pause before you leave the house.',
      'Over time, care becomes part of the object. And the object becomes part of the rhythm of your days.',
    ],
  },
];

function money(value: number) {
   return `RM ${value.toLocaleString('en-US')}`;
}

function IconButton({
  label,
  onClick,
  children,
  testId,
  active = false,
  pulse = false,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
  testId: string;
  active?: boolean;
  pulse?: boolean;
}) {
  return (
    <button
      aria-label={label}
      data-testid={testId}
      onClick={onClick}
      className={`icon-button ${active ? 'is-active' : ''} ${pulse ? 'is-pulsing' : ''}`}
      type="button"
    >
      {children}
    </button>
  );
}

function ProductCard({
  product,
  favorite,
  onFavorite,
  onAdd,
  onQuickView,
}: {
  product: Product;
  favorite: boolean;
  onFavorite: () => void;
  onAdd: () => void;
  onQuickView: () => void;
}) {
  return (
    <article className="product-card" data-testid={`card-product-${product.id}`}>
      <div className="product-image-wrap">
        <button
          className="product-image-button"
          type="button"
          onClick={onQuickView}
          data-testid={`button-quick-view-${product.id}`}
          aria-label={`View ${product.name}`}
        >
          <img src={product.image} alt={product.name} className="product-image" />
          <span className="quick-view-label">Quick view</span>
        </button>
        <button
          className={`favorite-button ${favorite ? 'is-favorite' : ''}`}
          type="button"
          onClick={onFavorite}
          data-testid={`button-favorite-${product.id}`}
          aria-label={favorite ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart size={17} strokeWidth={1.4} fill={favorite ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="product-meta">
        <div>
          <h3 data-testid={`text-product-${product.id}`}>{product.name}</h3>
          <p>{product.note}</p>
        </div>
        <span className="product-price">{money(product.price)}</span>
      </div>
      <button className="add-link" type="button" onClick={onAdd} data-testid={`button-add-product-${product.id}`}>
        Add to bag <ArrowRight size={14} />
      </button>
    </article>
  );
}

function AppStorefront() {
  const [, setLocation] = useLocation();
  const [activeCategory, setActiveCategory] = useState('All pieces');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [bagOpen, setBagOpen] = useState(false);
  const [miniCartOpen, setMiniCartOpen] = useState(false);
  const [miniCartPaused, setMiniCartPaused] = useState(false);
  const [lastAddedProduct, setLastAddedProduct] = useState<Product | null>(null);
  const [mobileNav, setMobileNav] = useState(false);
  const [quickProduct, setQuickProduct] = useState<Product | null>(null);
  const [storyOpen, setStoryOpen] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [bag, setBag] = useState<BagLine[]>([]);
  const [products, setProducts] = useState<Product[]>(seedProducts);
  const [favoritePulse, setFavoritePulse] = useState(false);
  const [bagPulse, setBagPulse] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterState, setNewsletterState] = useState<'idle' | 'error' | 'success'>('idle');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    // 從 Supabase 讀真正的商品；讀不到就沿用上面寫死的那組
    fetchProducts(heroImage).then((live) => {
      if (live.length) setProducts(live);
    });
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!miniCartOpen || miniCartPaused) return;
    const timeout = window.setTimeout(() => setMiniCartOpen(false), 5000);
    return () => window.clearTimeout(timeout);
  }, [miniCartOpen, miniCartPaused, lastAddedProduct]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'All pieces' || product.category === activeCategory;
      const normalizedQuery = query.trim().toLowerCase();
      const matchesSearch =
        !normalizedQuery ||
        `${product.name} ${product.category} ${product.tone}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });
   }, [activeCategory, query, products]);

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const bagTotal = bag.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function addToBag(product: Product) {
    setBag((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...current, { ...product, quantity: 1 }];
    });
    setLastAddedProduct(product);
    setMiniCartPaused(false);
    setMiniCartOpen(true);
    setBagPulse(true);
    window.setTimeout(() => setBagPulse(false), 420);
  }

  function toggleFavorite(id: string) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    setFavoritePulse(true);
    window.setTimeout(() => setFavoritePulse(false), 380);
  }

  function updateQuantity(id: string, delta: number) {
    setBag((current) =>
      current
        .map((item) => item.id === id ? { ...item, quantity: item.quantity + delta } : item)
        .filter((item) => item.quantity > 0),
    );
  }

  function scrollToPieces() {
    document.getElementById('pieces')?.scrollIntoView({ behavior: 'smooth' });
  }

  function changeHeroSlide(direction: number) {
    setHeroSlide((current) => (current + direction + heroSlides.length) % heroSlides.length);
  }

  function submitNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsletterState('error');
      return;
    }
    setNewsletterState('success');
  }

  return (
    <div className="helora-app">
      <div className="announcement-bar">
        Complimentary shipping on orders over $150 <span>·</span> Made slowly in London
      </div>
      <header className="site-header">
        <button
          className="mobile-menu"
          type="button"
          onClick={() => setMobileNav((open) => !open)}
          aria-label="Toggle navigation"
          data-testid="button-mobile-menu"
        >
          <Menu size={20} />
        </button>
        <nav className={`main-nav ${mobileNav ? 'mobile-open' : ''}`} aria-label="Main navigation">
          <button type="button" onClick={() => { setActiveCategory('Necklaces'); scrollToPieces(); setMobileNav(false); }} data-testid="link-necklaces">Necklaces</button>
          <button type="button" onClick={() => { setActiveCategory('Earrings'); scrollToPieces(); setMobileNav(false); }} data-testid="link-earrings">Earrings</button>
          <button type="button" onClick={() => { setActiveCategory('Rings'); scrollToPieces(); setMobileNav(false); }} data-testid="link-rings">Rings</button>
          <button type="button" onClick={() => { setActiveCategory('All pieces'); scrollToPieces(); setMobileNav(false); }} data-testid="link-all-pieces">All pieces</button>
        </nav>
        <button className="wordmark" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} data-testid="link-home">
          HELORA
        </button>
        <div className="header-actions">
          <IconButton label="Search" onClick={() => setSearchOpen(true)} testId="button-open-search"><Search size={18} strokeWidth={1.5} /></IconButton>
          <IconButton label="Open wishlist" onClick={() => { setQuery(''); scrollToPieces(); }} testId="button-open-wishlist" active={favorites.length > 0} pulse={favoritePulse}><Heart size={18} strokeWidth={1.5} /><span className="wishlist-count">{favorites.length}</span></IconButton>
          <button className={`bag-button ${bagPulse ? 'is-pulsing' : ''}`} type="button" onClick={() => { setMiniCartOpen(false); setBagOpen(true); }} data-testid="button-open-bag">
            <ShoppingBag size={17} strokeWidth={1.5} /> <span>Bag</span> <span className="bag-count">{bagCount}</span>
          </button>
        </div>
      </header>

      <div className="brand-line" aria-label="HELORA brand statement">
        HELORA is for the light you carry into ordinary days.
      </div>

      <main>
        <section className="hero-section">
          <div className="hero-copy reveal-up">
            <p className="eyebrow">A small jewellery house</p>
            <h1>Keep what<br /><em>matters.</em></h1>
            <p className="hero-intro">Not for special occasions. For every ordinary day that deserves one.</p>
            <div className="hero-actions">
              <button className="dark-button hero-cta" type="button" onClick={scrollToPieces} data-testid="button-shop-new">
                Find your piece <ArrowRight size={17} />
              </button>
              <button className="text-button hero-secondary" type="button" onClick={() => { setActiveCategory('All pieces'); scrollToPieces(); }} data-testid="button-view-best-sellers">
                See what stays <ArrowRight size={15} />
              </button>
            </div>
            <p className="hero-proof">Made slowly in London <span>·</span> Worn often, kept close</p>
          </div>
          <div className="hero-visual reveal-in">
            <img src={heroSlides[heroSlide].image} alt={`HELORA jewellery — ${heroSlides[heroSlide].label}`} />
            <div className="hero-carousel-controls" aria-label="Hero image carousel controls">
              <button type="button" className="carousel-arrow" onClick={() => changeHeroSlide(-1)} aria-label="Previous hero image" data-testid="button-hero-previous">
                <ChevronLeft size={17} strokeWidth={1.4} />
              </button>
              <div className="carousel-dots" role="tablist" aria-label="Choose hero image">
                {heroSlides.map((slide, index) => (
                  <button
                    key={`${slide.label}-${index}`}
                    type="button"
                    className={`carousel-dot ${heroSlide === index ? 'is-active' : ''}`}
                    onClick={() => setHeroSlide(index)}
                    aria-label={`Show hero image ${index + 1}`}
                    aria-selected={heroSlide === index}
                    role="tab"
                    data-testid={`button-hero-slide-${index + 1}`}
                  />
                ))}
              </div>
              <button type="button" className="carousel-arrow" onClick={() => changeHeroSlide(1)} aria-label="Next hero image" data-testid="button-hero-next">
                <ChevronRight size={17} strokeWidth={1.4} />
              </button>
            </div>
            <div className="image-caption"><span>{String(heroSlide + 1).padStart(2, '0')} / {String(heroSlides.length).padStart(2, '0')}</span><span>{heroSlides[heroSlide].label}</span></div>
          </div>
          <div className="hero-note">EST.<br />2018<br /><span>London</span></div>
        </section>

        <section className="manifesto-section">
          <div className="section-kicker">Our point of view <span>02</span></div>
          <div className="manifesto-copy">
            <p className="large-serif">Some things stay with you.</p>
            <p className="manifesto-body">A glint at the coffee shop. A familiar weight at your collarbone. HELORA makes room for the small, lasting moments that become part of your everyday.</p>
            <button className="text-button" type="button" onClick={() => setStoryOpen(true)} data-testid="button-read-story">
              Read our story <ArrowRight size={15} />
            </button>
          </div>
          <div className="manifesto-mark"><Sparkles size={21} strokeWidth={1} /><span>Considered<br />objects</span></div>
        </section>

        <section className="pieces-section" id="pieces">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The edit / 2024</p>
              <h2>New forms</h2>
            </div>
            <p className="section-aside">Small gestures,<br />lasting impressions.</p>
          </div>
          <div className="collection-toolbar">
            <div className="category-tabs" role="tablist" aria-label="Product categories">
              {categories.map((category) => (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={activeCategory === category}
                  className={activeCategory === category ? 'active' : ''}
                  onClick={() => setActiveCategory(category)}
                  data-testid={`tab-category-${category.toLowerCase().replaceAll(' ', '-')}`}
                >
                  {category}
                </button>
              ))}
            </div>
            <button className="filter-button" type="button" onClick={() => setSearchOpen(true)} data-testid="button-filter-pieces">
              <Search size={14} /> Search pieces
            </button>
          </div>
          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product, index) => (
                <div className={`grid-item grid-item-${index + 1}`} key={product.id}>
                  <ProductCard
                    product={product}
                    favorite={favorites.includes(product.id)}
                    onFavorite={() => toggleFavorite(product.id)}
                    onAdd={() => addToBag(product)}
                    onQuickView={() => setQuickProduct(product)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-search" data-testid="status-empty-search">
              <p className="eyebrow">Nothing found</p>
              <h3>Try a softer search.</h3>
              <p>We couldn't find a piece matching “{query}”.</p>
              <button className="text-button" type="button" onClick={() => { setQuery(''); setActiveCategory('All pieces'); }} data-testid="button-clear-search">Clear search <ArrowRight size={15} /></button>
            </div>
          )}
        </section>

        <section className="collection-banner">
          <div className="banner-copy">
            <p className="eyebrow">Collection no. 03</p>
            <h2>Lines that<br /><em>linger.</em></h2>
            <p>For the in-between moments. A study in soft edges, warm metal and the things we return to.</p>
            <button className="light-button" type="button" onClick={() => { setActiveCategory('All pieces'); scrollToPieces(); }} data-testid="button-explore-collection">
              Explore the collection <ArrowRight size={16} />
            </button>
          </div>
          <div className="banner-detail">
            <span className="detail-circle"></span>
            <span className="detail-caption">Form / function / feeling</span>
          </div>
        </section>

        <section className="journal-section" id="journal">
          <div className="journal-intro">
            <p className="eyebrow">From the journal</p>
            <h2>Notes on<br /><em>keeping.</em></h2>
          </div>
          <div className="journal-grid">
            <article className="journal-card journal-card-tall">
              <div className="journal-art art-still-life"><span>care / 01</span></div>
              <p className="eyebrow">On care</p>
              <h3>A little polish,<br />a longer life.</h3>
              <button type="button" onClick={() => setLocation('/journal/a-little-polish-a-longer-life')} data-testid="button-read-care">Read the note <ArrowRight size={14} /></button>
            </article>
            <article className="journal-card">
              <div className="journal-art art-workshop"><span>making / 02</span></div>
              <p className="eyebrow">In the studio</p>
              <h3>Why the hand<br />still matters.</h3>
              <button type="button" onClick={() => setLocation('/journal/why-the-hand-still-matters')} data-testid="button-read-studio">Read the note <ArrowRight size={14} /></button>
            </article>
            <button className="text-button journal-all-link" type="button" onClick={() => setLocation('/journal')} data-testid="button-view-journal">View all notes <ArrowRight size={15} /></button>
          </div>
        </section>

        <section className="newsletter-section">
          <div><p className="eyebrow">HELORA, in your inbox</p><h2>Keep in touch.</h2></div>
          {newsletterState === 'success' ? (
            <div className="newsletter-confirmation" data-testid="status-newsletter-success">You're in. Watch your inbox.</div>
          ) : (
            <form className="newsletter-form" onSubmit={submitNewsletter} noValidate>
              <input
                name="email"
                type="email"
                value={newsletterEmail}
                onChange={(event) => { setNewsletterEmail(event.target.value); if (newsletterState === 'error') setNewsletterState('idle'); }}
                placeholder="Your email address"
                aria-invalid={newsletterState === 'error'}
                data-testid="input-newsletter-email"
              />
              <button type="submit" aria-label="Subscribe to newsletter" data-testid="button-subscribe"><ArrowRight size={18} /></button>
              {newsletterState === 'error' && <span className="newsletter-error" data-testid="status-newsletter-error">That doesn't look right.</span>}
            </form>
          )}
          <p className="newsletter-fineprint">Studio notes, new pieces, occasional thoughts. Unsubscribe anytime.</p>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand"><span className="wordmark-small">HELORA</span><p>Jewellery for keeping.</p></div>
        <div className="footer-links">
          <div><p className="eyebrow">Explore</p><button type="button" onClick={scrollToPieces} data-testid="footer-shop">Shop all pieces</button><button type="button" onClick={() => setActiveCategory('Rings')} data-testid="footer-rings">Rings</button><button type="button" onClick={() => setActiveCategory('Necklaces')} data-testid="footer-necklaces">Necklaces</button></div>
          <div><p className="eyebrow">Visit</p><button type="button" onClick={() => setSearchOpen(true)} data-testid="footer-contact">Contact us</button><button type="button" onClick={() => setSearchOpen(true)} data-testid="footer-shipping">Shipping &amp; returns</button><button type="button" onClick={() => setSearchOpen(true)} data-testid="footer-care">Jewellery care</button></div>
          <div><p className="eyebrow">Studio</p><button type="button" onClick={() => setStoryOpen(true)} data-testid="footer-story">Our Story</button><button type="button" onClick={() => setLocation('/journal')} data-testid="footer-journal">Journal</button><button type="button" onClick={() => setLocation('/journal/care-for-what-you-keep')} data-testid="footer-care-guide">Care Guide</button></div>
        </div>
        <div className="footer-end">
          <div className="footer-legal"><span>© 2024 HELORA London</span><label><span className="sr-only">Language and region</span><select aria-label="Choose language and region" defaultValue="en-my"><option value="en-my">EN / MY</option><option value="en-gb">EN / UK</option></select><ChevronDown size={12} /></label></div>
          <div className="footer-social"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="HELORA on Instagram" data-testid="link-instagram"><Instagram size={16} strokeWidth={1.3} /></a><span>Made slowly, worn often.</span></div>
        </div>
      </footer>

      {showBackToTop && <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} data-testid="button-back-to-top">↑ Back to top</button>}

      {searchOpen && (
        <div className="search-overlay" role="dialog" aria-modal="true" data-testid="dialog-search">
          <div className="search-panel">
            <div className="search-top"><span className="eyebrow">Find a piece</span><IconButton label="Close search" onClick={() => setSearchOpen(false)} testId="button-close-search"><X size={20} /></IconButton></div>
            <div className="search-input-wrap"><Search size={22} strokeWidth={1.3} /><input autoFocus type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search necklaces, rings, hoops..." data-testid="input-search-products" /><button type="button" onClick={() => setSearchOpen(false)} data-testid="button-search-done">Done</button></div>
            <div className="search-suggestions"><span>Popular searches</span><button type="button" onClick={() => setQuery('gold')} data-testid="button-search-gold">gold</button><button type="button" onClick={() => setQuery('pearl')} data-testid="button-search-pearl">pearl</button><button type="button" onClick={() => setQuery('everyday')} data-testid="button-search-everyday">everyday</button></div>
          </div>
        </div>
      )}

      {storyOpen && (
        <div className="modal-backdrop about-backdrop" role="dialog" aria-modal="true" aria-labelledby="story-title" data-testid="dialog-our-story">
          <article className="story-view about-view">
            <button className="modal-close" type="button" onClick={() => setStoryOpen(false)} data-testid="button-close-story" aria-label="Close about page"><X size={19} /></button>
            <div className="story-kicker">
              <span className="eyebrow">HELORA / About</span>
              <span className="story-mark">✦</span>
            </div>
            <div className="about-content">
              <section className="about-hero" aria-labelledby="story-title">
                <p className="about-hero-wordmark">HELORA</p>
                <h2 id="story-title">Wear Your <em>Aura.</em></h2>
                <p className="about-hero-copy">A little light for the person you already are.</p>
                <button className="text-button" type="button" onClick={() => document.getElementById('about-philosophy')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} data-testid="button-discover-helora">
                  Discover HELORA <ArrowRight size={15} />
                </button>
              </section>

              <section className="about-section about-philosophy" id="about-philosophy" aria-labelledby="about-philosophy-title">
                <div className="about-section-label"><span className="eyebrow">Our philosophy</span><span>02</span></div>
                <h3 id="about-philosophy-title">There is something about you<br />that can’t be copied.</h3>
                <div className="about-section-copy">
                  <p className="about-lead">Not just how you look,<br />but how you carry yourself.<br />Your energy.<br />Your presence.<br />Your aura.</p>
                  <p>HELORA is inspired by halo + aura — the light that is seen and the individuality that is felt.</p>
                  <p>Jewellery does not create your shine. It simply gives you another way to wear it.</p>
                  <p className="about-closing-line">Wear Your Aura.</p>
                </div>
              </section>

              <section className="about-section about-meaning" aria-labelledby="about-meaning-title">
                <div className="about-section-label"><span className="eyebrow">The meaning</span><span>03</span></div>
                <div className="about-meaning-grid">
                  <h3 id="about-meaning-title">HALO + AURA<br /><em>= HELORA</em></h3>
                  <p>Halo represents the light that surrounds you.<br /><br />Aura is the presence that makes you unmistakably you.<br /><br />Together, they inspired HELORA — a name that celebrates both what is seen and what is felt.</p>
                </div>
              </section>

              <section className="about-section about-product" aria-labelledby="about-product-title">
                <div className="about-section-label"><span className="eyebrow">Designed to be yours</span><span>04</span></div>
                <h3 id="about-product-title">Made to be worn your way.</h3>
                <div className="about-section-copy">
                  <p>HELORA creates quiet, expressive pieces for the way you move through a day — a warm glint, a familiar weight, something that slowly feels like yours.</p>
                  <p>They are not made to define you.<br /><strong>You make them yours.</strong></p>
                </div>
              </section>

              <section className="about-section about-founder" aria-labelledby="about-founder-title">
                <div className="about-section-label"><span className="eyebrow">A note from our founder</span><span>05</span></div>
                <div className="about-founder-grid">
                  <h3 id="about-founder-title">A little more<br /><em>of yourself.</em></h3>
                  <div className="about-section-copy">
                    <p>When I first entered the corporate world, my love for dressing up and jewellery earned me the nickname “butterfly.”</p>
                    <p>I was once told to tone it down — to look more professional and less expressive.</p>
                    <p>It left me with one question:</p>
                    <p className="about-question">Why should we become less of ourselves just to fit someone else’s idea of who we should be?</p>
                    <p>That thought became HELORA.</p>
                    <p>I wanted to create jewellery people choose for themselves — not for anyone else’s approval, but simply because it feels like them.</p>
                    <p>And over time, I noticed something unexpected: the people around me began expressing themselves more too.</p>
                    <p>Perhaps being yourself does more than make you feel good. Sometimes, it gives someone else permission to do the same.</p>
                    <p className="about-signoff">Founder of HELORA</p>
                  </div>
                </div>
              </section>

              <section className="about-belief" aria-label="HELORA belief statement">
                <p>You never needed permission<br />to be yourself.</p>
                <p>Wear what feels like you.</p>
                <strong>HELORA</strong>
                <span>Wear Your Aura.</span>
              </section>

              <section className="about-section about-trust" aria-labelledby="about-trust-title">
                <div className="about-section-label"><span className="eyebrow">Quality / trust</span><span>07</span></div>
                <div className="about-trust-heading">
                  <h3 id="about-trust-title">Good things,<br /><em>made to stay.</em></h3>
                  <p>What you wear should feel as considered as why you chose it.</p>
                </div>
                <div className="about-trust-grid">
                  <div><span className="about-fact-number">01</span><h4>Quiet shine</h4><p>Light finds the small details first — a soft glimmer, a warm surface, a little brightness close to the skin.</p></div>
                  <div><span className="about-fact-number">02</span><h4>Made with feeling</h4><p>Each piece is finished in our London studio, leaving a trace of the hand that made it.</p></div>
                  <div><span className="about-fact-number">03</span><h4>Made for keeping</h4><p>Designed for ordinary days, familiar rituals and the moments you will want to remember.</p></div>
                </div>
              </section>

              <section className="about-final-cta" aria-labelledby="about-final-title">
                <p className="eyebrow">Find your piece</p>
                <h3 id="about-final-title">Your style.<br />Your story.<br /><em>Your aura.</em></h3>
                <p>Find the one that feels like yours.</p>
                <div className="about-cta-actions">
                  <button className="dark-button" type="button" onClick={() => { setStoryOpen(false); scrollToPieces(); }} data-testid="button-shop-jewellery">
                    Find your piece <ArrowRight size={16} />
                  </button>
                  <button className="text-button" type="button" onClick={() => { setStoryOpen(false); setActiveCategory('All pieces'); scrollToPieces(); }} data-testid="button-explore-collections">
                    See what stays <ArrowRight size={15} />
                  </button>
                </div>
              </section>
            </div>
          </article>
        </div>
      )}

      {quickProduct && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" data-testid="dialog-quick-view">
          <div className="quick-view">
            <button className="modal-close" type="button" onClick={() => setQuickProduct(null)} data-testid="button-close-quick-view" aria-label="Close quick view"><X size={19} /></button>
            <div className="quick-image"><img src={quickProduct.image} alt={quickProduct.name} /></div>
            <div className="quick-copy"><p className="eyebrow">{quickProduct.category} / HELORA</p><h2>{quickProduct.name}</h2><p className="quick-detail">{quickProduct.detail}</p><p className="quick-tone">{quickProduct.tone}</p><div className="quick-buy"><span>{money(quickProduct.price)}</span><button className="dark-button" type="button" onClick={() => { addToBag(quickProduct); setQuickProduct(null); }} data-testid={`button-quick-add-${quickProduct.id}`}>Add to bag <ArrowRight size={16} /></button></div></div>
          </div>
        </div>
      )}

      {miniCartOpen && lastAddedProduct && (
        <aside
          className="mini-cart"
          aria-live="polite"
          data-testid="mini-cart"
          onMouseEnter={() => setMiniCartPaused(true)}
          onMouseLeave={() => setMiniCartPaused(false)}
          onFocusCapture={() => setMiniCartPaused(true)}
          onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setMiniCartPaused(false); }}
        >
          <div className="mini-cart-top"><p className="eyebrow">Added to your bag</p><button type="button" onClick={() => { setMiniCartPaused(false); setMiniCartOpen(false); }} aria-label="Close mini cart" data-testid="button-close-mini-cart"><X size={17} /></button></div>
          <div className="mini-cart-product"><img src={lastAddedProduct.image} alt="" /><div><h3>{lastAddedProduct.name}</h3><p>{lastAddedProduct.note}</p><span>{money(lastAddedProduct.price)}</span></div></div>
          <button className="text-button" type="button" onClick={() => { setMiniCartPaused(false); setMiniCartOpen(false); setBagOpen(true); }} data-testid="button-view-bag-mini">View your bag <ArrowRight size={14} /></button>
        </aside>
      )}

      {bagOpen && (
        <div className="bag-layer" role="dialog" aria-modal="true" data-testid="dialog-shopping-bag">
          <button className="bag-scrim" type="button" aria-label="Close shopping bag" onClick={() => setBagOpen(false)} data-testid="button-close-bag-scrim" />
          <aside className="bag-drawer">
            <div className="bag-header"><div><p className="eyebrow">Your selection</p><h2>Shopping bag <span>({bagCount})</span></h2></div><IconButton label="Close shopping bag" onClick={() => setBagOpen(false)} testId="button-close-bag"><X size={20} /></IconButton></div>
            {bag.length === 0 ? (
              <div className="empty-bag" data-testid="status-empty-bag"><div className="empty-bag-mark"><ShoppingBag size={24} strokeWidth={1} /></div><h3>Your bag is waiting.</h3><p>Pieces you love will live here.</p><button className="text-button" type="button" onClick={() => { setBagOpen(false); scrollToPieces(); }} data-testid="button-browse-bag">Browse the collection <ArrowRight size={15} /></button></div>
            ) : (
              <><div className="bag-lines">{bag.map((item) => <div className="bag-line" key={item.id} data-testid={`row-bag-item-${item.id}`}><img src={item.image} alt="" /><div className="bag-line-copy"><h3>{item.name}</h3><p>{money(item.price)}</p><div className="quantity-control"><button type="button" onClick={() => updateQuantity(item.id, -1)} aria-label={`Decrease ${item.name} quantity`} data-testid={`button-decrease-${item.id}`}><Minus size={13} /></button><span data-testid={`text-quantity-${item.id}`}>{item.quantity}</span><button type="button" onClick={() => updateQuantity(item.id, 1)} aria-label={`Increase ${item.name} quantity`} data-testid={`button-increase-${item.id}`}><Plus size={13} /></button></div></div><span className="bag-line-total">{money(item.price * item.quantity)}</span></div>)}</div><div className="bag-summary"><div><span>Subtotal</span><strong>{money(bagTotal)}</strong></div><p>Shipping calculated at checkout. Complimentary over $150.</p><button className="dark-button checkout-button" type="button" onClick={() => setBagOpen(false)} data-testid="button-checkout">Continue to checkout <ArrowRight size={16} /></button></div></>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

function JournalHeader() {
  const [, setLocation] = useLocation();
  return (
    <header className="journal-site-header">
      <button type="button" onClick={() => setLocation('/')} data-testid="journal-home">HELORA</button>
      <button className="text-button" type="button" onClick={() => setLocation('/')} data-testid="journal-back-home">Back to the house <ArrowRight size={14} /></button>
    </header>
  );
}

function JournalListPage() {
  const [, setLocation] = useLocation();

  useEffect(() => window.scrollTo(0, 0), []);

  return (
    <div className="journal-page">
      <JournalHeader />
      <main>
        <header className="journal-page-intro">
          <p className="eyebrow">HELORA / Journal</p>
          <h1>Notes on<br /><em>keeping.</em></h1>
          <p>On care, making, light, and the ordinary moments that stay with us.</p>
        </header>
        <section className="journal-list-grid" aria-label="All journal notes">
          {journalEntries.map((entry, index) => (
            <article className="journal-list-card" key={entry.slug}>
              <div className={`journal-list-art journal-list-art-${(index % 3) + 1}`}><span>{String(index + 1).padStart(2, '0')}</span></div>
              <div className="journal-list-meta"><span>{entry.category}</span><time>{entry.date}</time></div>
              <h2>{entry.title}</h2>
              <p>{entry.summary}</p>
              <button type="button" onClick={() => setLocation(`/journal/${entry.slug}`)} data-testid={`journal-entry-${entry.slug}`}>Read the note <ArrowRight size={14} /></button>
            </article>
          ))}
        </section>
      </main>
      <footer className="journal-page-footer"><span>HELORA Journal</span><span>Made slowly, read quietly.</span></footer>
    </div>
  );
}

function JournalArticlePage() {
  const [, params] = useRoute('/journal/:slug');
  const [, setLocation] = useLocation();
  const entryIndex = journalEntries.findIndex((item) => item.slug === params?.slug);
  const entry = journalEntries[entryIndex];

  useEffect(() => window.scrollTo(0, 0), [params?.slug]);

  if (!entry) return <NotFound />;

  const previous = journalEntries[(entryIndex - 1 + journalEntries.length) % journalEntries.length];
  const next = journalEntries[(entryIndex + 1) % journalEntries.length];

  return (
    <div className="journal-page journal-article-page">
      <JournalHeader />
      <main>
        <article className="journal-article">
          <header>
            <div className="journal-article-meta"><span>{entry.category}</span><time>{entry.date}</time></div>
            <h1>{entry.title}</h1>
            <p className="journal-article-summary">{entry.summary}</p>
          </header>
          <div className="journal-article-body">
            {entry.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </article>
        <nav className="journal-article-nav" aria-label="Journal article navigation">
          <button type="button" onClick={() => setLocation(`/journal/${previous.slug}`)} data-testid="journal-previous"><span>← Previous note</span><strong>{previous.title}</strong></button>
          <button type="button" onClick={() => setLocation(`/journal/${next.slug}`)} data-testid="journal-next"><span>Next note →</span><strong>{next.title}</strong></button>
        </nav>
      </main>
      <footer className="journal-page-footer"><button type="button" onClick={() => setLocation('/journal')}>All notes</button><span>HELORA Journal</span></footer>
    </div>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/journal/:slug" component={JournalArticlePage} />
        <Route path="/journal" component={JournalListPage} />
        <Route path="/" component={AppStorefront} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
