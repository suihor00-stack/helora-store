import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  CreditCard,
  Gem,
  Heart,
  Hammer,
  Instagram,
  Menu,
  Minus,
  Plus,
  QrCode,
  Search,
  ShoppingBag,
  Sparkles,
  Truck,
  WalletCards,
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
type Locale = 'en' | 'ms';

const supportedLocales: Locale[] = ['en', 'ms'];

function isLocale(value: string | undefined): value is Locale {
  return !!value && supportedLocales.includes(value as Locale);
}

function localizedPath(locale: Locale, path: string) {
  return `/${locale}${path === '/' ? '' : path}`;
}

const localeCopy: Record<Locale, {
  nav: { necklaces: string; earrings: string; rings: string; looseStones: string; all: string };
  hero: { eyebrow: string; before: string; emphasis: string; intro: string; cta: string; note: string };
  announcement: string;
  bag: string;
  brandLine: string;
  trust: string[];
  footer: { tagline: string; explore: string; visit: string; studio: string; legal: string; contact: string; ourStory: string; journal: string; care: string; terms: string; privacy: string; shipping: string; returns: string; cookies: string; madeSlowly: string };
}> = {
  en: {
    nav: { necklaces: 'Necklaces', earrings: 'Earrings', rings: 'Rings', looseStones: 'Stone library', all: 'All pieces' },
    hero: { eyebrow: 'Designed & made in Malaysia', before: 'Keep what ', emphasis: 'matters.', intro: 'For the light you carry through ordinary days.', cta: 'Find your piece', note: 'Handmade in Malaysia since 2018' },
   announcement: 'Complimentary shipping on orders RM300 and above',
    bag: 'Bag',
    brandLine: 'HELORA is for the light you carry into ordinary days.',
   trust: ['Hand-finished pieces', 'Precision-cut Moissanite', 'Complimentary shipping on orders RM300 and above'],
    footer: { tagline: 'Jewellery for keeping.', explore: 'Explore', visit: 'Visit', studio: 'Studio', legal: 'Legal', contact: 'Contact us', ourStory: 'Our Story', journal: 'Journal', care: 'Care Guide', terms: 'Terms & Conditions', privacy: 'Privacy Policy', shipping: 'Shipping Policy', returns: 'Refund & Return Policy', cookies: 'Cookie Policy', madeSlowly: 'Made slowly, worn often.' },
  },
  ms: {
    nav: { necklaces: 'Kalung', earrings: 'Anting-anting', rings: 'Cincin', looseStones: 'Perpustakaan batu', all: 'Semua karya' },
    hero: { eyebrow: 'Direka & dibuat di Malaysia', before: 'Simpan yang ', emphasis: 'bermakna.', intro: 'Untuk cahaya yang menemani hari-hari biasa.', cta: 'Cari pilihan anda', note: 'Dibuat tangan di Malaysia sejak 2018' },
   announcement: 'Complimentary shipping on orders RM300 and above',
    bag: 'Beg',
    brandLine: 'HELORA untuk cahaya yang anda bawa dalam hari-hari biasa.',
   trust: ['Dikemas tangan', 'Moissanite potongan tepat', 'Complimentary shipping on orders RM300 and above'],
    footer: { tagline: 'Barang kemas untuk disimpan.', explore: 'Teroka', visit: 'Kunjungi', studio: 'Studio', legal: 'Undang-undang', contact: 'Hubungi kami', ourStory: 'Kisah Kami', journal: 'Jurnal', care: 'Panduan Penjagaan', terms: 'Terma & Syarat', privacy: 'Dasar Privasi', shipping: 'Dasar Penghantaran', returns: 'Dasar Pulangan', cookies: 'Dasar Kuki', madeSlowly: 'Dibuat perlahan, dipakai selalu.' },
  },
};

const trustIcons = [Hammer, Gem, Truck];

function PaymentMark({ kind, label }: { kind: 'card' | 'mastercard' | 'qr' | 'wallet'; label: string }) {
  if (kind === 'mastercard') {
    return <span className="payment-icon payment-mastercard" role="img" aria-label={label}><i /><i /></span>;
  }
  const Icon = kind === 'card' ? CreditCard : kind === 'qr' ? QrCode : WalletCards;
  return <span className={`payment-icon payment-${kind}`} role="img" aria-label={label}><Icon size={17} strokeWidth={1.35} /></span>;
}

const seedProducts: Product[] = [
  {
    id: '01',
    name: 'The Solace Pendant',
    category: 'Necklaces',
    price: 285,
    image: necklaceImage,
    tone: '14k recycled gold · freshwater pearl',
    note: 'A small, luminous anchor.',
    detail: 'Hand-finished in our Malaysia studio, the Solace holds one quiet pearl on a fine, adjustable chain.',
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

type CollectionShape = 'round' | 'oval' | 'cushion' | 'marquise' | 'pear';
type CollectionProduct = Product & {
  secondImage: string;
  colour: string;
  shape: CollectionShape;
};

const collectionColours = [
  { id: 'rose', label: 'Rose', value: '#b88e96' },
  { id: 'champagne', label: 'Champagne', value: '#c7aa7e' },
  { id: 'teal', label: 'Teal', value: '#719a96' },
  { id: 'violet', label: 'Violet', value: '#91829e' },
  { id: 'ice', label: 'Ice blue', value: '#90aab2' },
  { id: 'garnet', label: 'Garnet', value: '#9a6668' },
];

const collectionShapes: { id: CollectionShape; label: string }[] = [
  { id: 'round', label: 'Round cut' },
  { id: 'oval', label: 'Oval cut' },
  { id: 'cushion', label: 'Cushion cut' },
  { id: 'marquise', label: 'Marquise cut' },
  { id: 'pear', label: 'Pear cut' },
];

const collectionProducts: CollectionProduct[] = [
  { id: 'line-01', name: 'Rose Current', category: 'Pendant', price: 325, image: necklaceImage, secondImage: heroImage, tone: 'Rose', note: 'A soft light, held close.', detail: 'A considered pendant for the days that ask for a little colour.', colour: 'rose', shape: 'round' },
  { id: 'line-02', name: 'Quiet Orbit', category: 'Ring', price: 360, image: heroImage, secondImage: necklaceImage, tone: 'Teal', note: 'A line that keeps returning.', detail: 'A smooth ring with a cool flash that moves with the hand.', colour: 'teal', shape: 'oval' },
  { id: 'line-03', name: 'Afterglow Arc', category: 'Earrings', price: 290, image: hoopsImage, secondImage: necklaceImage, tone: 'Champagne', note: 'Warm light, softly framed.', detail: 'Small arcs that catch the room without taking it over.', colour: 'champagne', shape: 'cushion' },
  { id: 'line-04', name: 'Violet Trace', category: 'Pendant', price: 345, image: necklaceImage, secondImage: hoopsImage, tone: 'Violet', note: 'A little depth for everyday.', detail: 'A quiet stone suspended on a fine chain, made to sit near the collarbone.', colour: 'violet', shape: 'marquise' },
  { id: 'line-05', name: 'Blue Hour Band', category: 'Ring', price: 380, image: heroImage, secondImage: hoopsImage, tone: 'Ice blue', note: 'The last light before evening.', detail: 'A sculpted band with a cool, pale glint that changes as you move.', colour: 'ice', shape: 'pear' },
  { id: 'line-06', name: 'Garnet After Rain', category: 'Earrings', price: 315, image: hoopsImage, secondImage: heroImage, tone: 'Garnet', note: 'A deeper note, close to skin.', detail: 'A pair of small drops with a softened jewel tone and an easy swing.', colour: 'garnet', shape: 'round' },
  { id: 'line-07', name: 'Soft Meridian', category: 'Necklace', price: 410, image: necklaceImage, secondImage: heroImage, tone: 'Teal', note: 'A fine line, a clear point.', detail: 'A delicate chain finished with an elongated stone that finds the light.', colour: 'teal', shape: 'marquise' },
  { id: 'line-08', name: 'Cushion Light', category: 'Ring', price: 395, image: heroImage, secondImage: necklaceImage, tone: 'Champagne', note: 'A warm shape to keep.', detail: 'A low profile ring with a gently softened square cut.', colour: 'champagne', shape: 'cushion' },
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
      'A ring catches the last of the afternoon while you wipe down the kitchen. For a moment, the day feels held in your hand.',
      'Caring for a piece is less about keeping it untouched than letting it return to itself. Use a soft, dry cloth and take your time around the edges. A little warmth from your palm is enough to bring back the quiet shine. Small marks are not a failure; they are a record of where the piece has been.',
      'Keep jewellery somewhere dry and close at hand, ideally in its own soft place. Take it off before sleep, swimming, a long shower, or any moment when it may catch on the day. Let it rest before you reach for it again. The ritual need not be elaborate. It only needs to happen often enough to feel familiar.',
      'Every few weeks, look a little closer. Check the clasp, follow the chain with your fingertips, and notice whether a setting has shifted. If something feels different, pause wearing it until a jeweller can take a look. A small repair made early keeps an ordinary piece in the rhythm of your life.',
      'The best things are not kept perfect. They are kept close, and cared for in between.',
    ],
  },
  {
    slug: 'why-the-hand-still-matters',
    category: 'In the studio',
    title: 'Why the hand still matters.',
    summary: 'On the traces, pauses and small decisions that make a piece feel alive.',
    date: '28.05.24',
    paragraphs: [
      'Before the final polish, a maker turns the piece toward the window and waits for the light to answer.',
      'A hand notices what a machine can pass over: the slight turn of a surface, the place where a curve should soften, the moment something feels finished rather than merely complete. These decisions are small enough to miss when you are in a hurry. They are also the decisions that make a piece comfortable to return to.',
      'In the studio, making is a conversation between the material and the person holding it. The pace is slower. A tool leaves a trace, a thumb tests the balance, and a surface is allowed to keep a little evidence of its making. The aim is not to disguise the process, but to give the object a life beyond it.',
      'Finishing by hand also means knowing when to stop. Too much polish can erase the softness of an edge; too much correction can remove the character that made the form worth keeping. Attention is not the same as control. Sometimes the most considered choice is to leave a quiet irregularity exactly where it is.',
      'Wear it often enough and the hand that made it meets the hand that keeps it somewhere in the middle.',
    ],
  },
  {
    slug: 'the-light-between-moments',
    category: 'A note from HELORA',
    title: 'The light between moments.',
    summary: 'A small note on ordinary days, warm rooms and the things we keep.',
    date: '09.04.24',
    paragraphs: [
      'Late light moves across the table, and a small glint answers from your wrist.',
      'Some of the moments we remember best were not meant to be remembered: a hand on a shoulder in a crowded room, a familiar voice from the next room, the walk home after everyone else has gone. They arrive without ceremony and stay because something in them felt true.',
      'A little shine can hold a moment without asking it to become more than it was. It becomes part of the background of a life: present at the first coffee, a long train ride, a quiet dinner, a day that changed shape halfway through. Jewellery does not need to announce the memory. It only needs to be there when you look down.',
      'Perhaps that is why the smallest pieces often become the hardest to leave behind. They are easy to wear without thinking, then suddenly carry the shape of a season. Their value gathers quietly: in photographs, in gestures, in the familiar place they occupy against the skin. Nothing dramatic has to happen for something to begin to matter.',
      'Wear what brings you back to yourself. Let the light fall where it does.',
    ],
  },
  {
    slug: 'care-for-what-you-keep',
    category: 'On care',
    title: 'Care for what you keep.',
    summary: 'A slower way to live with the small things that matter.',
    date: '18.03.24',
    paragraphs: [
      'Beside the bed, a small dish waits for the pieces you will reach for tomorrow.',
      'Keeping something is an active kind of love. It asks for attention, but never all at once. Make a small place for the things you wear most: a dish beside the bed, a soft cloth in the drawer, a pause before you leave the house. When a piece has somewhere to return to, it becomes easier to notice when it needs a little care.',
      'Look over chains before they knot. Keep separate surfaces from rubbing together. Let a pendant rest flat and give earrings a quiet pair of seconds before they disappear into a pocket. These gestures are ordinary, which is why they last. Care becomes part of the rhythm rather than another task to complete.',
      'If a piece goes unworn for a while, let that be part of the relationship too. There is no need to force it back into rotation. Clean it, put it somewhere safe, and wait for the day it feels right again. Keeping is not constant use. Sometimes it is simply leaving the door open for a return.',
      'Over time, the object remembers your hands. You begin to remember where you left it.',
    ],
  },
];

type LegalPage = {
  slug: string;
  title: string;
  eyebrow: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

const legalPages: LegalPage[] = [
  {
    slug: 'terms',
    title: 'Terms & Conditions',
    eyebrow: 'Legal / 01',
    intro: 'A plain-language draft of the terms that guide purchases from HELORA.',
    sections: [
      { heading: 'Purchases', body: 'By placing an order, you confirm that the information provided is accurate and that you are authorised to use the selected payment method. An order is accepted once HELORA confirms it by email. Product availability, pricing and descriptions may change without notice before confirmation.' },
      { heading: 'Intellectual property', body: 'The HELORA name, wordmark, imagery, writing and original product designs belong to HELORA or its licensors. Please do not copy, modify, reproduce or use them commercially without written permission.' },
      { heading: 'Governing law', body: 'These terms are intended to be governed by the laws of Malaysia. Any dispute should first be raised with HELORA so that we can try to resolve it thoughtfully; unresolved disputes may be referred to the courts of Malaysia.' },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    eyebrow: 'Legal / 02',
    intro: 'This draft explains the personal information HELORA may collect and why.',
    sections: [
      { heading: 'What we collect', body: 'We may collect your name, contact details, delivery address, order details and messages you choose to send us. Payment details are handled by our payment provider and are not stored by HELORA in full.' },
      { heading: 'How we use it', body: 'We use information to fulfil orders, answer questions, provide service updates and, only with your permission, send studio notes. We do not sell personal data. You may ask to access, correct or withdraw consent for your personal data, subject to applicable Malaysian PDPA requirements.' },
      { heading: 'Keeping it safe', body: 'We take reasonable steps to protect personal information and keep it only as long as needed for the purpose collected or required by law. Please contact HELORA if you have a privacy question or concern.' },
    ],
  },
  {
    slug: 'shipping',
    title: 'Shipping Policy',
    eyebrow: 'Legal / 03',
    intro: 'A starting point for delivery expectations across Malaysia and Southeast Asia.',
    sections: [
      { heading: 'Malaysia', body: 'Orders within Malaysia are prepared with care and usually dispatched within 2–4 business days. Delivery timing varies by destination and courier. Shipping charges, if any, are shown at checkout before payment.' },
      { heading: 'Singapore, Thailand and SEA', body: 'We ship across Southeast Asia. International delivery is usually dispatched within 2–4 business days and may take approximately 5–12 business days in transit, depending on customs and the destination.' },
      { heading: 'Delays and duties', body: 'Courier or customs delays are outside HELORA’s direct control. Any import duties, taxes or clearance fees charged by the destination country are the customer’s responsibility unless stated otherwise at checkout.' },
    ],
  },
  {
    slug: 'refunds-returns',
    title: 'Refund & Return Policy',
    eyebrow: 'Legal / 04',
    intro: 'Our draft 30-day return framework for pieces that do not feel right.',
    sections: [
      { heading: '30-day window', body: 'You may request a return within 30 days of delivery. The piece must be unworn, undamaged and returned in its original packaging, with any tags or accompanying materials included.' },
      { heading: 'How to start', body: 'Email HELORA with your order number and a short reason for the return. We will review the request and share the return address and next steps. Please wait for approval before sending anything back.' },
      { heading: 'Refunds and exceptions', body: 'Once the return is received and checked, approved refunds are issued to the original payment method, excluding non-refundable delivery charges where applicable. Custom, personalised, worn or damaged pieces may not qualify. Faulty items will be reviewed with care.' },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookie Policy',
    eyebrow: 'Legal / 05',
    intro: 'A short draft describing the small data files a website may use.',
    sections: [
      { heading: 'Essential cookies', body: 'Some cookies are needed for basic site functions such as remembering a bag or keeping a page secure. These cannot be switched off through the site.' },
      { heading: 'Optional measurement', body: 'If HELORA adds analytics or marketing tools, those tools may use optional cookies to understand visits and improve the experience. We will request consent where required and explain the choices available.' },
      { heading: 'Your choices', body: 'You can adjust cookie settings in your browser and remove existing cookies. This draft must be reviewed and updated to match the tools actually active on the published site.' },
    ],
  },
];

type LooseShape = 'round' | 'oval' | 'princess' | 'pear' | 'cushion' | 'emerald';
type LooseStone = {
  id: string; name: string; shape: LooseShape; colour: string; colourName: string;
  carat: number; dimensions: string; cut: string; priceFrom: number; priceTo: number;
  primary: string; secondary: string; side?: string; angle?: string; scale?: string;
  video?: string;
};

// Temporary finished-jewellery fallbacks. Replace each media field with a macro asset when available.
const looseStones: LooseStone[] = [
  { id: 'round-01', name: 'Round / Ice', shape: 'round', colour: '#d9e3df', colourName: 'Ice', carat: .50, dimensions: '5.0 × 5.0 × 3.1', cut: 'Excellent', priceFrom: 180, priceTo: 240, primary: necklaceImage, secondary: heroImage },
  { id: 'oval-01', name: 'Oval / Champagne', shape: 'oval', colour: '#cbb58f', colourName: 'Champagne', carat: .75, dimensions: '6.0 × 4.0 × 2.8', cut: 'Excellent', priceFrom: 220, priceTo: 295, primary: heroImage, secondary: necklaceImage },
  { id: 'princess-01', name: 'Princess / Clear', shape: 'princess', colour: '#e2e6e1', colourName: 'Clear', carat: 1, dimensions: '5.5 × 5.5 × 3.8', cut: 'Very good', priceFrom: 260, priceTo: 340, primary: hoopsImage, secondary: heroImage },
  { id: 'pear-01', name: 'Pear / Rose', shape: 'pear', colour: '#bb9297', colourName: 'Rose', carat: 1.25, dimensions: '8.0 × 5.0 × 3.2', cut: 'Excellent', priceFrom: 290, priceTo: 390, primary: necklaceImage, secondary: hoopsImage },
  { id: 'cushion-01', name: 'Cushion / Teal', shape: 'cushion', colour: '#719a96', colourName: 'Teal', carat: 1.5, dimensions: '7.0 × 7.0 × 4.1', cut: 'Excellent', priceFrom: 330, priceTo: 440, primary: heroImage, secondary: necklaceImage },
  { id: 'emerald-01', name: 'Emerald / Violet', shape: 'emerald', colour: '#91829e', colourName: 'Violet', carat: 2, dimensions: '9.0 × 7.0 × 4.4', cut: 'Very good', priceFrom: 390, priceTo: 520, primary: hoopsImage, secondary: heroImage },
];

function LooseShapeIcon({ shape }: { shape: LooseShape }) {
  return <svg className="loose-shape-icon" viewBox="0 0 36 36" aria-hidden="true">
    {shape === 'round' && <circle cx="18" cy="18" r="10" />}
    {shape === 'oval' && <ellipse cx="18" cy="18" rx="8" ry="12" />}
    {shape === 'princess' && <rect x="8" y="8" width="20" height="20" />}
    {shape === 'pear' && <path d="M18 5c2 6 10 9 10 16a10 10 0 1 1-20 0c0-7 8-10 10-16Z" />}
    {shape === 'cushion' && <rect x="7" y="7" width="22" height="22" rx="5" />}
    {shape === 'emerald' && <path d="m11 7 14 0 5 5-3 17H9L6 12l5-5Z" />}
    <path d="M8 18h20M18 8v20" className="shape-facet" />
  </svg>;
}

function stoneAsProduct(stone: LooseStone): Product {
  return { id: `stone-${stone.id}`, name: `Loose stone — ${stone.name}`, category: 'Loose Stones', price: stone.priceFrom, image: stone.primary, tone: `${stone.colourName} · ${stone.carat}ct`, note: 'Precision-cut moissanite.', detail: 'Selected from the HELORA loose stone counter.' };
}

function LooseStoneCard({ stone, onAdd, onOpen }: { stone: LooseStone; onAdd: () => void; onOpen: () => void }) {
  return <article className="loose-card" data-testid={`card-loose-stone-${stone.id}`}>
    <button className="loose-card-media" type="button" onClick={onOpen} data-testid={`button-view-stone-${stone.id}`}>
      <img src={stone.primary} alt={`${stone.name} temporary media`} />
      <img className="loose-card-secondary" src={stone.secondary} alt="" aria-hidden="true" />
      {stone.video && <span className="video-affordance">Video</span>}
      <span className="loose-view">View stone <ArrowRight size={14} /></span>
    </button>
    <div className="loose-card-meta">
      <div><p className="loose-overline">{stone.shape} / {stone.colourName}</p><h3>{stone.name}</h3><p>{stone.carat.toFixed(2)} ct · {stone.dimensions} mm</p></div>
      <span>RM {stone.priceFrom}–{stone.priceTo}</span>
    </div>
    <button className="loose-add" type="button" onClick={onAdd} data-testid={`button-add-stone-${stone.id}`}>Add to bag <ArrowRight size={14} /></button>
  </article>;
}

function LooseStonesPage({ addToBag, basePath = '/loose-stones' }: { addToBag: (product: Product) => void; basePath?: string }) {
  const [, setLocation] = useLocation();
  const [colour, setColour] = useState('All');
  const [shape, setShape] = useState<LooseShape | 'All'>('All');
  const [maxCarat, setMaxCarat] = useState(2);
  const colours = [{ name: 'All', value: 'transparent' }, ...Array.from(new Map(looseStones.map(s => [s.colourName, s.colour])).entries()).map(([name, value]) => ({ name, value }))];
  const shapes: LooseShape[] = ['round', 'oval', 'princess', 'pear', 'cushion', 'emerald'];
  const filtered = looseStones.filter(s => (colour === 'All' || s.colourName === colour) && (shape === 'All' || s.shape === shape) && s.carat <= maxCarat);
  const clear = () => { setColour('All'); setShape('All'); setMaxCarat(2); };
  return <div className="loose-page">
    <JournalHeader locale="en" />
    <section className="loose-intro"><div><p className="eyebrow">The stone library / 01</p><h1>Stone Library</h1></div><p className="loose-subtitle">Precision-cut moissanite, in every colour and shape.</p></section>
    <section className="loose-counter"><aside className="loose-filters">
      <div className="filter-heading"><span>Refine selection</span><button type="button" onClick={clear} data-testid="button-clear-stone-filters">Clear</button></div>
      <fieldset><legend>Colour</legend><div className="colour-swatches">{colours.map(c => <button key={c.name} type="button" title={c.name} aria-label={`Colour ${c.name}`} className={`colour-swatch ${colour === c.name ? 'selected' : ''}`} style={c.name === 'All' ? undefined : { background: c.value }} onClick={() => setColour(c.name)} data-testid={`filter-colour-${c.name.toLowerCase()}`}><span>{c.name === 'All' ? 'All' : ''}</span></button>)}</div><small>{colour}</small></fieldset>
      <fieldset><legend>Shape</legend><div className="shape-filters">{shapes.map(s => <button key={s} type="button" className={shape === s ? 'selected' : ''} onClick={() => setShape(shape === s ? 'All' : s)} data-testid={`filter-shape-${s}`}><LooseShapeIcon shape={s} /><span>{s}</span></button>)}</div></fieldset>
      <fieldset><legend>Carat / size</legend><div className="range-label"><span>0.50 ct</span><strong>Up to {maxCarat.toFixed(2)} ct</strong></div><input type="range" min=".5" max="2" step=".25" value={maxCarat} onChange={e => setMaxCarat(Number(e.target.value))} data-testid="input-carat-range" /></fieldset>
    </aside><div className="loose-results"><div className="loose-results-head"><span>{filtered.length} stones</span><span>Showing available selection</span></div>{filtered.length ? <div className="loose-grid">{filtered.map(stone => <LooseStoneCard key={stone.id} stone={stone} onAdd={() => addToBag(stoneAsProduct(stone))} onOpen={() => setLocation(`${basePath}/${stone.id}`)} />)}</div> : <div className="loose-empty"><p className="eyebrow">No matching stones</p><h2>Open the filter a little.</h2><button className="text-button" type="button" onClick={clear}>Clear selection <ArrowRight size={14} /></button></div>}</div></section>
  </div>;
}

function LooseStoneDetailPage({ addToBag, basePath = '/loose-stones', stoneId }: { addToBag: (product: Product) => void; basePath?: string; stoneId?: string }) {
  const [, params] = useRoute('/loose-stones/:id');
  const [, setLocation] = useLocation();
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryClosing, setEnquiryClosing] = useState(false);
  const stone = looseStones.find(s => s.id === (stoneId ?? params?.id)) ?? looseStones[0];
  const [activeMedia, setActiveMedia] = useState(0);
  const mediaItems = [
    { label: 'Front', src: stone.primary, kind: 'image' as const },
    { label: 'Side', src: stone.side ?? stone.secondary, kind: 'image' as const },
    { label: '45°', src: stone.angle ?? stone.primary, kind: 'image' as const },
    { label: 'Scale', src: stone.scale ?? stone.secondary, kind: 'image' as const },
    ...(stone.video ? [{ label: 'Video', src: stone.video, kind: 'video' as const }] : []),
  ];
  const selectedMedia = mediaItems[activeMedia] ?? mediaItems[0];
  const openEnquiry = () => {
    setEnquiryClosing(false);
    setEnquiryOpen(true);
  };
  const closeEnquiry = () => {
    if (!enquiryOpen || enquiryClosing) return;
    setEnquiryClosing(true);
    window.setTimeout(() => {
      setEnquiryOpen(false);
      setEnquiryClosing(false);
    }, 180);
  };
  return <div className="stone-detail-page"><JournalHeader locale="en" /><button className="detail-back" type="button" onClick={() => setLocation(basePath)} data-testid="button-back-loose-stones"><ChevronLeft size={15} /> Stone library</button><main className="stone-detail">
    <section className="stone-media-panel"><div className="stone-main-media">{selectedMedia.kind === 'video' ? <video src={selectedMedia.src} autoPlay loop muted controls playsInline aria-label={`${stone.name} rotating video`} /> : <img src={selectedMedia.src} alt={`${stone.name} ${selectedMedia.label.toLowerCase()} temporary media`} />}</div><div className="stone-thumbs">{mediaItems.map((item, index) => <button key={item.label} type="button" className={activeMedia === index ? 'selected' : ''} onClick={() => setActiveMedia(index)} data-testid={`button-media-${item.label.toLowerCase()}`}>{item.kind === 'video' ? <span className="stone-video-thumb">Video</span> : <img src={item.src} alt="" />}<span>{item.label}</span></button>)}</div><p className="media-note">Temporary finished-jewellery media — macro stone assets can be added to this product record.</p></section>
    <section className="stone-info">
      <p className="eyebrow">Loose stone / {stone.id}</p>
      <h1>{stone.name}</h1>
      <p className="stone-lead">A single {stone.colourName.toLowerCase()} moissanite, cut for a clean, quiet flash.</p>
      <div className="stone-price">RM {stone.priceFrom}–{stone.priceTo}</div>
      <div className="stone-actions">
        <button className="dark-button" type="button" onClick={() => addToBag(stoneAsProduct(stone))} data-testid="button-add-detail-stone">Add to bag <ShoppingBag size={15} /></button>
        <button className="light-stone-button" type="button" onClick={openEnquiry} data-testid="button-enquire-stone">Enquire about this stone <ArrowRight size={14} /></button>
      </div>
      <div className="stone-specs">
        <h2>Specifications</h2>
        <dl>
          <div><dt>Shape</dt><dd>{stone.shape}</dd></div>
          <div><dt>Carat Weight</dt><dd>{stone.carat.toFixed(2)} ct</dd></div>
          <div><dt>Dimensions (mm)</dt><dd>{stone.dimensions}</dd></div>
          <div><dt>Colour Grade</dt><dd>{stone.colourName}</dd></div>
          <div><dt>Cut Grade</dt><dd>{stone.cut}</dd></div>
          <div><dt>Origin (Lab-grown)</dt><dd>Lab-grown</dd></div>
        </dl>
        <p className="quality-note">Each stone is individually inspected for brilliance, symmetry and cut precision — before it finds its setting.</p>
      </div>
    </section>
  </main>
  <section className="stone-related">
    <p className="eyebrow">A considered pairing</p>
    <h2>You may also like</h2>
    <div>{looseStones.filter(s => s.id !== stone.id).slice(0, 3).map(s => <button type="button" key={s.id} onClick={() => setLocation(`${basePath}/${s.id}`)}><img src={s.primary} alt="" /><span>{s.name}</span></button>)}</div>
  </section>
  {enquiryOpen && (
    <div className={`stone-enquiry-layer ${enquiryClosing ? 'is-closing' : ''}`} role="dialog" aria-modal="true" aria-labelledby="stone-enquiry-title">
      <button className="stone-enquiry-scrim" type="button" onClick={closeEnquiry} aria-label="Close enquiry options" />
      <div className="stone-enquiry-panel">
        <button className="modal-close" type="button" onClick={closeEnquiry} aria-label="Close enquiry options"><X size={17} /></button>
        <p className="eyebrow">Enquire about {stone.name}</p>
        <h2 id="stone-enquiry-title">Tell us what you're building.</h2>
        <p>Share your vision with the studio and we will help you compare the right stone.</p>
        <div className="stone-enquiry-options">
          <a href={`https://wa.me/?text=${encodeURIComponent(`I'm enquiring about the HELORA ${stone.name}.`)}`} target="_blank" rel="noreferrer" data-testid="link-enquire-whatsapp">WhatsApp <ArrowRight size={14} /></a>
          <a href={`mailto:hello@helora.my?subject=${encodeURIComponent(`Enquiry about ${stone.name}`)}`} data-testid="link-enquire-email">Email the studio <ArrowRight size={14} /></a>
        </div>
      </div>
    </div>
  )}
  </div>;
}

function LooseStonesRoute() {
  const [added, setAdded] = useState(0);
  const add = () => setAdded(count => count + 1);
  return <><LooseStonesPage addToBag={add} />{added > 0 && <div className="stone-bag-toast" role="status">Added to bag · {added}</div>}</>;
}

function LooseStoneDetailRoute() {
  const [added, setAdded] = useState(0);
  const add = () => setAdded(count => count + 1);
  return <><LooseStoneDetailPage addToBag={add} />{added > 0 && <div className="stone-bag-toast" role="status">Added to bag · {added}</div>}</>;
}

function StoneLibraryRoute() {
  const [added, setAdded] = useState(0);
  const add = () => setAdded(count => count + 1);
  return <><LooseStonesPage addToBag={add} basePath="/stone-library" />{added > 0 && <div className="stone-bag-toast" role="status">Added to bag · {added}</div>}</>;
}

function StoneLibraryDetailRoute() {
  const [, params] = useRoute('/stone-library/:id');
  const [added, setAdded] = useState(0);
  const add = () => setAdded(count => count + 1);
  return <><LooseStoneDetailPage addToBag={add} basePath="/stone-library" stoneId={params?.id} />{added > 0 && <div className="stone-bag-toast" role="status">Added to bag · {added}</div>}</>;
}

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

function GemstoneIcon({ colour }: { colour: string }) {
  return (
    <svg className="gemstone-icon" viewBox="0 0 44 44" aria-hidden="true">
      <polygon points="22,3 36,10 42,23 33,38 14,40 3,25 8,10" fill={colour} />
      <path d="M8 10 22 3l14 7-4 12 1 16-11-16-8 18V22L8 10Zm6 12h18L22 3 14 22Z" fill="none" stroke="rgba(243,238,229,.64)" strokeWidth="1" />
      <path d="m3 25 11-3 8 0 10 0 10 1M14 40l8-18 11 16" fill="none" stroke="rgba(30,51,46,.35)" strokeWidth=".8" />
    </svg>
  );
}

function ShapeIcon({ shape }: { shape: CollectionShape }) {
  return (
    <svg viewBox="0 0 34 34" aria-hidden="true">
      {shape === 'round' && <circle cx="17" cy="17" r="10.5" />}
      {shape === 'oval' && <ellipse cx="17" cy="17" rx="8.5" ry="12" />}
      {shape === 'cushion' && <rect x="7" y="7" width="20" height="20" rx="5.5" />}
      {shape === 'marquise' && <path d="M5 17C10 7 15 5 17 5s7 2 12 12c-5 10-10 12-12 12S10 27 5 17Z" />}
      {shape === 'pear' && <path d="M17 4c1.8 5.2 9.5 10.2 9.5 16.2A9.5 9.5 0 1 1 7.5 20.2C7.5 14.2 15.2 9.2 17 4Z" />}
      <path className="shape-facet" d="m17 7-4 10 4 10 4-10-4-10Zm-9 10h18" />
    </svg>
  );
}

function CollectionCard({ product }: { product: CollectionProduct }) {
  return (
    <article className="collection-product-card" data-testid={`collection-product-${product.id}`}>
      <div className="collection-product-media">
        <img className="collection-product-primary" src={product.image} alt={`${product.name} finished jewellery`} />
        <img className="collection-product-secondary" src={product.secondImage} alt={`${product.name} worn or styled`} />
        <span className="collection-product-view">View in another light</span>
      </div>
      <div className="collection-product-meta">
        <div>
          <p>{product.category} / {product.tone}</p>
          <h2>{product.name}</h2>
          <span>{product.note}</span>
        </div>
        <strong>{money(product.price)}</strong>
      </div>
    </article>
  );
}

function AppStorefront({ locale = 'en' }: { locale?: Locale }) {
  const [, setLocation] = useLocation();
  const copy = localeCopy[locale];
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
  const [closingPanel, setClosingPanel] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);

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
    const timeout = window.setTimeout(() => dismissPanel('mini-cart', () => setMiniCartOpen(false)), 5000);
    return () => window.clearTimeout(timeout);
  }, [miniCartOpen, miniCartPaused, lastAddedProduct]);

  useEffect(() => {
    if (!mobileNav) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest('.site-header')) setMobileNav(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [mobileNav]);

  useEffect(() => () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
  }, []);

  function dismissPanel(panel: string, close: () => void) {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    setClosingPanel(panel);
    closeTimer.current = window.setTimeout(() => {
      close();
      setClosingPanel(null);
      closeTimer.current = null;
    }, 180);
  }

  function revealPanel(open: () => void) {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
    setClosingPanel(null);
    open();
  }

  const closeSearch = () => dismissPanel('search', () => setSearchOpen(false));
  const closeStory = () => dismissPanel('story', () => setStoryOpen(false));
  const closeQuickView = () => dismissPanel('quick-view', () => setQuickProduct(null));
  const closeMiniCart = () => {
    setMiniCartPaused(false);
    dismissPanel('mini-cart', () => setMiniCartOpen(false));
  };
  const closeBag = () => dismissPanel('bag', () => setBagOpen(false));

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
    const pieces = document.getElementById('pieces');
    if (!pieces) return;
    const top = pieces.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: 'smooth' });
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
        {copy.announcement} <span>·</span> Malaysia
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
          <button type="button" onClick={() => { setActiveCategory('Necklaces'); scrollToPieces(); setMobileNav(false); }} data-testid="link-necklaces">{copy.nav.necklaces}</button>
          <button type="button" onClick={() => { setActiveCategory('Earrings'); scrollToPieces(); setMobileNav(false); }} data-testid="link-earrings">{copy.nav.earrings}</button>
          <button type="button" onClick={() => { setActiveCategory('Rings'); scrollToPieces(); setMobileNav(false); }} data-testid="link-rings">{copy.nav.rings}</button>
          <button type="button" onClick={() => { setLocation('/stone-library'); setMobileNav(false); }} data-testid="link-loose-stones">{copy.nav.looseStones}</button>
          <button type="button" onClick={() => { setActiveCategory('All pieces'); scrollToPieces(); setMobileNav(false); }} data-testid="link-all-pieces">{copy.nav.all}</button>
        </nav>
        <button className="wordmark" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} data-testid="link-home">
          HELORA
        </button>
        <div className="header-actions">
          <IconButton label="Search" onClick={() => revealPanel(() => setSearchOpen(true))} testId="button-open-search"><Search size={18} strokeWidth={1.5} /></IconButton>
          <IconButton label="Open wishlist" onClick={() => { setQuery(''); scrollToPieces(); }} testId="button-open-wishlist" active={favorites.length > 0} pulse={favoritePulse}><Heart size={18} strokeWidth={1.5} /><span className="wishlist-count">{favorites.length}</span></IconButton>
          <label className="header-locale">
            <span className="sr-only">Language</span>
            <select
              aria-label="Choose language"
              value={locale}
              onChange={(event) => setLocation(localizedPath(event.target.value as Locale, '/'))}
              data-testid="select-language"
            >
              <option value="en">EN</option>
              <option value="ms">MS</option>
            </select>
            <ChevronDown size={11} />
          </label>
          <button className={`bag-button ${bagPulse ? 'is-pulsing' : ''}`} type="button" onClick={() => { setMiniCartOpen(false); revealPanel(() => setBagOpen(true)); }} data-testid="button-open-bag">
            <ShoppingBag size={17} strokeWidth={1.5} /> <span>{copy.bag}</span> <span className="bag-count">{bagCount}</span>
          </button>
        </div>
      </header>

      <div className="brand-line" aria-label="HELORA brand statement">
        {copy.brandLine}
      </div>

      <main>
        <section className="hero-section">
          <div className="hero-copy reveal-up">
            <p className="eyebrow hero-eyebrow">{copy.hero.eyebrow}</p>
            <h1>{copy.hero.before}<em>{copy.hero.emphasis}</em></h1>
            <p className="hero-intro">{copy.hero.intro}</p>
            <div className="hero-actions">
              <a className="dark-button hero-cta" href="#pieces" data-testid="button-shop-new">
                {copy.hero.cta} <ArrowRight size={17} />
              </a>
            </div>
          </div>
          <div className="hero-media reveal-in">
            <div className="hero-visual">
              <img src={heroSlides[heroSlide].image} alt={`HELORA jewellery — ${heroSlides[heroSlide].label}`} />
              <div className="image-caption"><span>{heroSlides[heroSlide].label}</span></div>
            </div>
            <div className="hero-carousel-footer">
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
              <div className="hero-note">{copy.hero.note}</div>
            </div>
          </div>
        </section>

        <section className="trust-bar" aria-label="HELORA service promises">
          {copy.trust.map((label, index) => {
            const TrustIcon = trustIcons[index];
            return (
              <div className="trust-item" key={label}>
                <TrustIcon size={25} strokeWidth={1.25} aria-hidden="true" />
                <span>{label}</span>
              </div>
            );
          })}
        </section>

        <section className="manifesto-section">
          <div className="section-kicker">Our point of view <span>02</span></div>
          <div className="manifesto-copy">
            <p className="large-serif">Some things stay with you.</p>
            <p className="manifesto-body">A glint at the coffee shop. A familiar weight at your collarbone. HELORA makes room for the small, lasting moments that become part of your everyday.</p>
            <button className="text-button" type="button" onClick={() => revealPanel(() => setStoryOpen(true))} data-testid="button-read-story">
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
            <button className="filter-button" type="button" onClick={() => revealPanel(() => setSearchOpen(true))} data-testid="button-filter-pieces">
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
                    onQuickView={() => revealPanel(() => setQuickProduct(product))}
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
            <p className="eyebrow">The Stone Library</p>
            <h2>Stones without<br /><em>settings.</em></h2>
            <p>Every shape, every shade. Hand-selected moissanite,<br />ready for your vision.</p>
            <button className="light-button" type="button" onClick={() => setLocation('/stone-library')} data-testid="button-explore-collection">
              Browse the library <ArrowRight size={16} />
            </button>
          </div>
          <div className="banner-detail">
            <span className="detail-circle"></span>
            <span className="gemstone-orbit gemstone-orbit-rose"><GemstoneIcon colour="#b78994" /></span>
            <span className="gemstone-orbit gemstone-orbit-teal"><GemstoneIcon colour="#6f9992" /></span>
            <span className="gemstone-orbit gemstone-orbit-champagne"><GemstoneIcon colour="#bfa477" /></span>
            <span className="gemstone-orbit gemstone-orbit-violet"><GemstoneIcon colour="#8e809b" /></span>
            <div className="detail-caption">
              <span>Cut / colour / clarity</span>
            </div>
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
              <button type="button" onClick={() => setLocation(localizedPath(locale, '/journal/a-little-polish-a-longer-life'))} data-testid="button-read-care">Read the note <ArrowRight size={14} /></button>
            </article>
            <article className="journal-card">
              <div className="journal-art art-workshop"><span>making / 02</span></div>
              <p className="eyebrow">In the studio</p>
              <h3>Why the hand<br />still matters.</h3>
              <button type="button" onClick={() => setLocation(localizedPath(locale, '/journal/why-the-hand-still-matters'))} data-testid="button-read-studio">Read the note <ArrowRight size={14} /></button>
            </article>
            <button className="text-button journal-all-link" type="button" onClick={() => setLocation(localizedPath(locale, '/journal'))} data-testid="button-view-journal">View all notes <ArrowRight size={15} /></button>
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
        <div className="footer-brand"><span className="wordmark-small">HELORA</span><p>{copy.footer.tagline}</p></div>
        <div className="footer-links">
          <div><p className="eyebrow">{copy.footer.explore}</p><button type="button" onClick={scrollToPieces} data-testid="footer-shop">{copy.nav.all}</button><button type="button" onClick={() => setActiveCategory('Rings')} data-testid="footer-rings">{copy.nav.rings}</button><button type="button" onClick={() => setActiveCategory('Necklaces')} data-testid="footer-necklaces">{copy.nav.necklaces}</button></div>
          <div><p className="eyebrow">{copy.footer.visit}</p><button type="button" onClick={() => revealPanel(() => setSearchOpen(true))} data-testid="footer-contact">{copy.footer.contact}</button><button type="button" onClick={() => setLocation(localizedPath(locale, '/legal/shipping'))} data-testid="footer-shipping">{copy.footer.shipping}</button><button type="button" onClick={() => setLocation(localizedPath(locale, '/journal/care-for-what-you-keep'))} data-testid="footer-care">{copy.footer.care}</button></div>
           <div><p className="eyebrow">{copy.footer.studio}</p><button type="button" onClick={() => revealPanel(() => setStoryOpen(true))} data-testid="footer-story">{copy.footer.ourStory}</button><button type="button" onClick={() => setLocation(localizedPath(locale, '/journal'))} data-testid="footer-journal">{copy.footer.journal}</button><button type="button" onClick={() => setLocation(localizedPath(locale, '/journal/care-for-what-you-keep'))} data-testid="footer-care-guide">{copy.footer.care}</button></div>
          <div><p className="eyebrow">{copy.footer.legal}</p><button type="button" onClick={() => setLocation(localizedPath(locale, '/legal/terms'))} data-testid="footer-terms">{copy.footer.terms}</button><button type="button" onClick={() => setLocation(localizedPath(locale, '/legal/privacy'))} data-testid="footer-privacy">{copy.footer.privacy}</button><button type="button" onClick={() => setLocation(localizedPath(locale, '/legal/refunds-returns'))} data-testid="footer-returns">{copy.footer.returns}</button><button type="button" onClick={() => setLocation(localizedPath(locale, '/legal/cookies'))} data-testid="footer-cookies">{copy.footer.cookies}</button></div>
        </div>
        <div className="footer-end">
          <div className="footer-legal">
            <span>© 2026 HELORA Malaysia</span>
            <div className="payment-marks" aria-label="Accepted payment methods">
              <PaymentMark kind="card" label="Visa" />
              <PaymentMark kind="mastercard" label="Mastercard" />
              <PaymentMark kind="qr" label="FPX" />
              <PaymentMark kind="wallet" label="GrabPay" />
            </div>
          </div>
          <div className="footer-social"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="HELORA on Instagram" data-testid="link-instagram"><Instagram size={16} strokeWidth={1.3} /></a><span>{copy.footer.madeSlowly}</span></div>
        </div>
      </footer>

      {showBackToTop && <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" data-testid="button-back-to-top"><ArrowUp size={18} strokeWidth={1.25} /></button>}

      {searchOpen && (
        <div className={`search-overlay ${closingPanel === 'search' ? 'is-closing' : ''}`} role="dialog" aria-modal="true" onMouseDown={(event) => { if (event.target === event.currentTarget) closeSearch(); }} data-testid="dialog-search">
          <div className="search-panel">
            <div className="search-top"><span className="eyebrow">Find a piece</span><IconButton label="Close search" onClick={closeSearch} testId="button-close-search"><X size={20} /></IconButton></div>
            <div className="search-input-wrap"><Search size={22} strokeWidth={1.3} /><input autoFocus type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search necklaces, rings, hoops..." data-testid="input-search-products" /><button type="button" onClick={closeSearch} data-testid="button-search-done">Done</button></div>
            <div className="search-suggestions"><span>Popular searches</span><button type="button" onClick={() => setQuery('gold')} data-testid="button-search-gold">gold</button><button type="button" onClick={() => setQuery('pearl')} data-testid="button-search-pearl">pearl</button><button type="button" onClick={() => setQuery('everyday')} data-testid="button-search-everyday">everyday</button></div>
          </div>
        </div>
      )}

      {storyOpen && (
        <div className={`modal-backdrop about-backdrop ${closingPanel === 'story' ? 'is-closing' : ''}`} role="dialog" aria-modal="true" aria-labelledby="about-founder-title" onMouseDown={(event) => { if (event.target === event.currentTarget) closeStory(); }} data-testid="dialog-our-story">
          <article className="story-view about-view">
            <button className="modal-close" type="button" onClick={closeStory} data-testid="button-close-story" aria-label="Close about page"><X size={19} /></button>
            <div className="story-kicker">
              <span className="eyebrow">HELORA / About</span>
              <span className="story-mark">✦</span>
            </div>
            <div className="about-content">
              <section className="about-section about-founder" id="about-founder" aria-labelledby="about-founder-title">
                <div className="about-section-label"><span className="eyebrow">A note from our founder</span><span>01</span></div>
                <div className="about-founder-grid">
                  <div className="founder-photo-slot" role="img" aria-label="Founder portrait space">
                    <span>Founder portrait</span>
                    <small>Your photograph will live here</small>
                  </div>
                  <div className="about-section-copy">
                    <h3 id="about-founder-title">Be more<br /><em>of yourself.</em></h3>
                    <p>When I first entered the corporate world, my love for dressing up and jewellery earned me the nickname “butterfly.” I was once told to tone it down — to look more professional and less expressive.</p>
                    <p>It made me wonder:</p>
                    <p className="about-question">Why should we become less of ourselves just to fit someone else's idea of who we should be?</p>
                    <p>That thought became HELORA.</p>
                    <p>We create jewellery not to change who you are, but to reflect who you already are — pieces you choose because they feel like you, not because they seek anyone else's approval.</p>
                    <p>And I learned something along the way: when you feel free to be yourself, you quietly give others permission to do the same.</p>
                    <p className="about-founder-declaration">You were never meant to blend in.</p>
                    <p className="about-aura-lockup">Wear Your <em>Aura.</em></p>
                    <p className="about-signoff">Founder of HELORA</p>
                  </div>
                </div>
              </section>

              <section className="about-section about-meaning" aria-labelledby="about-meaning-title">
                <div className="about-section-label"><span className="eyebrow">The meaning</span><span>02</span></div>
                <div className="about-meaning-grid">
                  <h3 id="about-meaning-title"><span>HALO</span><b>+</b><span>AURA</span><em>= HELORA</em></h3>
                  <div>
                    <p className="about-lead">What makes you, you?</p>
                    <p>The way you dress. The way you carry yourself. The little details you choose — even when no one else notices.</p>
                    <p>We call that your aura.</p>
                    <p>HELORA is inspired by halo + aura — the light you show and the presence you carry.</p>
                    <p>Because the most beautiful thing you can wear isn&apos;t someone else&apos;s idea of you.</p>
                    <p className="about-closing-line">It&apos;s your own.</p>
                  </div>
                </div>
              </section>

            </div>
          </article>
        </div>
      )}

      {quickProduct && (
        <div className={`modal-backdrop ${closingPanel === 'quick-view' ? 'is-closing' : ''}`} role="dialog" aria-modal="true" onMouseDown={(event) => { if (event.target === event.currentTarget) closeQuickView(); }} data-testid="dialog-quick-view">
          <div className="quick-view">
            <button className="modal-close" type="button" onClick={closeQuickView} data-testid="button-close-quick-view" aria-label="Close quick view"><X size={19} /></button>
            <div className="quick-image"><img src={quickProduct.image} alt={quickProduct.name} /></div>
            <div className="quick-copy"><p className="eyebrow">{quickProduct.category} / HELORA</p><h2>{quickProduct.name}</h2><p className="quick-detail">{quickProduct.detail}</p><p className="quick-tone">{quickProduct.tone}</p><div className="quick-buy"><span>{money(quickProduct.price)}</span><button className="dark-button" type="button" onClick={() => { addToBag(quickProduct); closeQuickView(); }} data-testid={`button-quick-add-${quickProduct.id}`}>Add to bag <ArrowRight size={16} /></button></div></div>
          </div>
        </div>
      )}

      {miniCartOpen && lastAddedProduct && (
        <>
          <button className={`mini-cart-scrim ${closingPanel === 'mini-cart' ? 'is-closing' : ''}`} type="button" onClick={closeMiniCart} aria-label="Close added-to-bag panel" />
        <aside
          className={`mini-cart ${closingPanel === 'mini-cart' ? 'is-closing' : ''}`}
          aria-live="polite"
          data-testid="mini-cart"
          onMouseEnter={() => setMiniCartPaused(true)}
          onMouseLeave={() => setMiniCartPaused(false)}
          onFocusCapture={() => setMiniCartPaused(true)}
          onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setMiniCartPaused(false); }}
        >
          <div className="mini-cart-top"><p className="eyebrow">Added to your bag</p><button type="button" onClick={closeMiniCart} aria-label="Close mini cart" data-testid="button-close-mini-cart"><X size={17} /></button></div>
          <div className="mini-cart-product"><img src={lastAddedProduct.image} alt="" /><div><h3>{lastAddedProduct.name}</h3><p>{lastAddedProduct.note}</p><span>{money(lastAddedProduct.price)}</span></div></div>
          <button className="text-button" type="button" onClick={() => { setMiniCartPaused(false); setMiniCartOpen(false); revealPanel(() => setBagOpen(true)); }} data-testid="button-view-bag-mini">View your bag <ArrowRight size={14} /></button>
        </aside>
        </>
      )}

      {bagOpen && (
        <div className={`bag-layer ${closingPanel === 'bag' ? 'is-closing' : ''}`} role="dialog" aria-modal="true" data-testid="dialog-shopping-bag">
          <button className="bag-scrim" type="button" aria-label="Close shopping bag" onClick={closeBag} data-testid="button-close-bag-scrim" />
          <aside className="bag-drawer">
            <div className="bag-header"><div><p className="eyebrow">Your selection</p><h2>Shopping bag <span>({bagCount})</span></h2></div><IconButton label="Close shopping bag" onClick={closeBag} testId="button-close-bag"><X size={20} /></IconButton></div>
            {bag.length === 0 ? (
              <div className="empty-bag" data-testid="status-empty-bag"><div className="empty-bag-mark"><ShoppingBag size={24} strokeWidth={1} /></div><h3>Your bag is waiting.</h3><p>Pieces you love will live here.</p><button className="text-button" type="button" onClick={() => { closeBag(); scrollToPieces(); }} data-testid="button-browse-bag">Browse the collection <ArrowRight size={15} /></button></div>
            ) : (
              <><div className="bag-lines">{bag.map((item) => <div className="bag-line" key={item.id} data-testid={`row-bag-item-${item.id}`}><img src={item.image} alt="" /><div className="bag-line-copy"><h3>{item.name}</h3><p>{money(item.price)}</p><div className="quantity-control"><button type="button" onClick={() => updateQuantity(item.id, -1)} aria-label={`Decrease ${item.name} quantity`} data-testid={`button-decrease-${item.id}`}><Minus size={13} /></button><span data-testid={`text-quantity-${item.id}`}>{item.quantity}</span><button type="button" onClick={() => updateQuantity(item.id, 1)} aria-label={`Increase ${item.name} quantity`} data-testid={`button-increase-${item.id}`}><Plus size={13} /></button></div></div><span className="bag-line-total">{money(item.price * item.quantity)}</span></div>)}</div><div className="bag-summary"><div><span>Subtotal</span><strong>{money(bagTotal)}</strong></div><p>Complimentary shipping on orders RM300 and above</p><button className="dark-button checkout-button" type="button" onClick={closeBag} data-testid="button-checkout">Continue to checkout <ArrowRight size={16} /></button></div></>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

function CollectionDetailPage({ locale = 'en' }: { locale?: Locale }) {
  const [, setLocation] = useLocation();
  const [activeColour, setActiveColour] = useState<string | null>(null);
  const [activeShape, setActiveShape] = useState<CollectionShape | null>(null);

  useEffect(() => window.scrollTo(0, 0), []);

  const visibleProducts = useMemo(
    () => collectionProducts.filter((product) => (
      (!activeColour || product.colour === activeColour) &&
      (!activeShape || product.shape === activeShape)
    )),
    [activeColour, activeShape],
  );
  const hasFilters = Boolean(activeColour || activeShape);

  const clearFilters = () => {
    setActiveColour(null);
    setActiveShape(null);
  };

  return (
    <div className="collection-detail-page">
      <header className="collection-detail-hero">
        <nav className="collection-detail-nav" aria-label="Collection navigation">
          <button type="button" onClick={() => setLocation(localizedPath(locale, '/'))}>HELORA</button>
          <button className="collection-back" type="button" onClick={() => setLocation(localizedPath(locale, '/'))}>
            Back to the house <ArrowRight size={14} />
          </button>
        </nav>
        <div className="collection-detail-title">
          <div>
            <p className="eyebrow">Collection no. 03</p>
            <h1>Lines that<br /><em>linger.</em></h1>
          </div>
          <p>Colour, cut, character — every stone finds its light.</p>
        </div>
        <div className="collection-hero-stones" aria-hidden="true">
          <GemstoneIcon colour="#b78994" />
          <GemstoneIcon colour="#6f9992" />
          <GemstoneIcon colour="#bfa477" />
          <GemstoneIcon colour="#8e809b" />
        </div>
      </header>

      <main className="collection-detail-main">
        <section className="collection-filters" aria-label="Filter collection">
          <div className="collection-filter-group">
            <span className="collection-filter-label">Colour</span>
            <div className="colour-filter-options">
              {collectionColours.map((colour) => (
                <button
                  type="button"
                  key={colour.id}
                  className={activeColour === colour.id ? 'is-active' : ''}
                  aria-label={`Filter by ${colour.label}`}
                  aria-pressed={activeColour === colour.id}
                  onClick={() => setActiveColour(activeColour === colour.id ? null : colour.id)}
                  data-testid={`filter-colour-${colour.id}`}
                >
                  <span style={{ backgroundColor: colour.value }} />
                </button>
              ))}
            </div>
          </div>
          <div className="collection-filter-group">
            <span className="collection-filter-label">Shape</span>
            <div className="shape-filter-options">
              {collectionShapes.map((shape) => (
                <button
                  type="button"
                  key={shape.id}
                  className={activeShape === shape.id ? 'is-active' : ''}
                  aria-label={`Filter by ${shape.label}`}
                  aria-pressed={activeShape === shape.id}
                  onClick={() => setActiveShape(activeShape === shape.id ? null : shape.id)}
                  data-testid={`filter-shape-${shape.id}`}
                >
                  <ShapeIcon shape={shape.id} />
                  <span>{shape.label.replace(' cut', '')}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="collection-filter-status">
            <span>{visibleProducts.length} pieces</span>
            {hasFilters && <button type="button" onClick={clearFilters} data-testid="clear-collection-filters">Clear filters</button>}
          </div>
        </section>

        {visibleProducts.length > 0 ? (
          <section className="collection-product-grid" aria-live="polite" aria-label="Lines that linger products">
            {visibleProducts.map((product) => <CollectionCard product={product} key={product.id} />)}
          </section>
        ) : (
          <div className="collection-empty">
            <p className="eyebrow">No pieces in this light</p>
            <h2>Try another pairing.</h2>
            <button type="button" className="text-button" onClick={clearFilters}>Clear filters <ArrowRight size={14} /></button>
          </div>
        )}

        <aside className="collection-stone-note">
          <span>Stone note</span>
          <p>Each stone is hand-selected for brilliance and precision cut. From soft pastels to deep jewel tones.</p>
        </aside>
      </main>
      <footer className="journal-page-footer">
        <button type="button" onClick={() => setLocation(localizedPath(locale, '/'))}>Back to HELORA</button>
        <span>Collection no. 03</span>
      </footer>
    </div>
  );
}

function JournalHeader({ locale = 'en' }: { locale?: Locale }) {
  const [, setLocation] = useLocation();
  return (
    <header className="journal-site-header">
      <button type="button" onClick={() => setLocation(localizedPath(locale, '/'))} data-testid="journal-home">HELORA</button>
      <button className="text-button" type="button" onClick={() => setLocation(localizedPath(locale, '/'))} data-testid="journal-back-home">Back to the house <ArrowRight size={14} /></button>
    </header>
  );
}

function JournalListPage({ locale = 'en' }: { locale?: Locale }) {
  const [, setLocation] = useLocation();

  useEffect(() => window.scrollTo(0, 0), []);

  return (
    <div className="journal-page">
      <JournalHeader locale={locale} />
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
              <button type="button" onClick={() => setLocation(localizedPath(locale, `/journal/${entry.slug}`))} data-testid={`journal-entry-${entry.slug}`}>Read the note <ArrowRight size={14} /></button>
            </article>
          ))}
        </section>
      </main>
      <footer className="journal-page-footer"><span>HELORA Journal</span><span>Made slowly, read quietly.</span></footer>
    </div>
  );
}

function JournalArticlePage({ locale = 'en', slug }: { locale?: Locale; slug?: string }) {
  const [, setLocation] = useLocation();
  const entryIndex = journalEntries.findIndex((item) => item.slug === slug);
  const entry = journalEntries[entryIndex];

  useEffect(() => window.scrollTo(0, 0), [slug]);

  if (!entry) return <NotFound />;

  const previous = journalEntries[(entryIndex - 1 + journalEntries.length) % journalEntries.length];
  const next = journalEntries[(entryIndex + 1) % journalEntries.length];

  return (
    <div className="journal-page journal-article-page">
      <JournalHeader locale={locale} />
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
          <button type="button" onClick={() => setLocation(localizedPath(locale, `/journal/${previous.slug}`))} data-testid="journal-previous"><span>← Previous note</span><strong>{previous.title}</strong></button>
          <button type="button" onClick={() => setLocation(localizedPath(locale, `/journal/${next.slug}`))} data-testid="journal-next"><span>Next note →</span><strong>{next.title}</strong></button>
        </nav>
      </main>
      <footer className="journal-page-footer"><button type="button" onClick={() => setLocation(localizedPath(locale, '/journal'))}>All notes</button><span>HELORA Journal</span></footer>
    </div>
  );
}

function LegalPageView({ locale = 'en', slug }: { locale?: Locale; slug?: string }) {
  const page = legalPages.find((item) => item.slug === slug);
  const [, setLocation] = useLocation();

  useEffect(() => window.scrollTo(0, 0), [slug]);

  if (!page) return <NotFound />;

  return (
    <div className="legal-page">
      <JournalHeader locale={locale} />
      <main className="legal-main">
        <header className="legal-intro">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
          <div className="legal-draft-note">Draft for legal review — replace or approve this text before launch.</div>
        </header>
        <div className="legal-sections">
          {page.sections.map((section, index) => (
            <section key={section.heading}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div><h2>{section.heading}</h2><p>{section.body}</p></div>
            </section>
          ))}
        </div>
      </main>
      <footer className="journal-page-footer"><button type="button" onClick={() => setLocation(localizedPath(locale, '/'))}>Back to HELORA</button><span>Legal draft / Malaysia</span></footer>
    </div>
  );
}

function EnglishJournalArticleRoute() {
  const [, params] = useRoute('/journal/:slug');
  return <JournalArticlePage locale="en" slug={params?.slug} />;
}

function LocalizedCollectionRoute() {
  const [, params] = useRoute('/:locale/collections/lines-that-linger');
  if (!isLocale(params?.locale)) return <NotFound />;
  return <CollectionDetailPage locale={params.locale} />;
}

function LocalizedJournalArticleRoute() {
  const [, params] = useRoute('/:locale/journal/:slug');
  if (!isLocale(params?.locale)) return <NotFound />;
  return <JournalArticlePage locale={params.locale} slug={params?.slug} />;
}

function LocalizedJournalListRoute() {
  const [, params] = useRoute('/:locale/journal');
  if (!isLocale(params?.locale)) return <NotFound />;
  return <JournalListPage locale={params.locale} />;
}

function EnglishLegalRoute() {
  const [, params] = useRoute('/legal/:slug');
  return <LegalPageView locale="en" slug={params?.slug} />;
}

function LocalizedLegalRoute() {
  const [, params] = useRoute('/:locale/legal/:slug');
  if (!isLocale(params?.locale)) return <NotFound />;
  return <LegalPageView locale={params.locale} slug={params?.slug} />;
}

function LocalizedHomeRoute() {
  const [, params] = useRoute('/:locale');
  if (!isLocale(params?.locale)) return <NotFound />;
  return <AppStorefront locale={params.locale} />;
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/stone-library/:id" component={StoneLibraryDetailRoute} />
        <Route path="/stone-library" component={StoneLibraryRoute} />
        <Route path="/loose-stones/:id" component={LooseStoneDetailRoute} />
        <Route path="/loose-stones" component={LooseStonesRoute} />
        <Route path="/:locale/collections/lines-that-linger" component={LocalizedCollectionRoute} />
        <Route path="/:locale/journal/:slug" component={LocalizedJournalArticleRoute} />
        <Route path="/:locale/journal" component={LocalizedJournalListRoute} />
        <Route path="/:locale/legal/:slug" component={LocalizedLegalRoute} />
        <Route path="/collections/lines-that-linger"><CollectionDetailPage locale="en" /></Route>
        <Route path="/journal/:slug" component={EnglishJournalArticleRoute} />
        <Route path="/journal"><JournalListPage locale="en" /></Route>
        <Route path="/legal/:slug" component={EnglishLegalRoute} />
        <Route path="/:locale" component={LocalizedHomeRoute} />
        <Route path="/"><AppStorefront locale="en" /></Route>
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
