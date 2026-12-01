/** Homepage placeholder catalogue. Edit product copy, collection and prices here. */
export type HeloraProduct = {
  id: string;
  slug: string;
  name: string;
  collection: 'essentials' | 'signature';
  category: 'Necklaces' | 'Earrings' | 'Rings' | 'Bracelets';
  priceMY: number;
  priceSG: number;
  imageStudio: string;
  imageLifestyle: string | undefined;
  /** Optional transparent PNG artwork for the editorial product spotlight. */
  cutout?: string;
  /** Kept for existing bag, order, and product-page consumers. */
  image: string;
  material: string;
  images: string[];
  fit: 'contain' | 'cover';
  blurb: string;
  plating: string;
  stone?: string;
  dimensions: Record<string, string>;
  sizes?: {value: string; label: string; available?: boolean}[];
  stock?: string;
  shippingReturns: {shipping: string; returns: string};
};

type DetailField = 'images' | 'fit' | 'blurb' | 'plating' | 'dimensions' | 'shippingReturns';
type CatalogEntry = Omit<HeloraProduct, DetailField> & Partial<Pick<HeloraProduct, DetailField>>;

// The first three entries intentionally retain their existing store values.
// REPLACE with HELORA studio photography on #F3F1EC.
const catalogEntries: CatalogEntry[] = [
  { id: 'solace', slug: 'solace-pendant', name: 'Solace Pendant', collection: 'essentials', category: 'Necklaces', priceMY: 449, priceSG: 149, imageStudio: 'helora-placeholder-studio.svg', imageLifestyle: 'helora-necklace.jpg', cutout: '', image: 'helora-necklace.jpg', material: '925 sterling silver' },
  { id: 'arc', slug: 'arc-hoops', name: 'Arc Hoops', collection: 'essentials', category: 'Earrings', priceMY: 499, priceSG: 169, imageStudio: 'helora-placeholder-studio.svg', imageLifestyle: 'helora-hoops.jpg', image: 'helora-hoops.jpg', material: '925 sterling silver' },
  { id: 'rill', slug: 'rill-signet', name: 'Rill Signet', collection: 'signature', category: 'Rings', priceMY: 799, priceSG: 259, imageStudio: 'helora-placeholder-studio.svg', imageLifestyle: 'helora-detail.jpg', image: 'helora-detail.jpg', material: '925 sterling silver' },
  // REPLACE with HELORA studio photography on #F3F1EC.
  { id: 'stillwater-chain', slug: 'stillwater-chain', name: 'Stillwater Chain', collection: 'essentials', category: 'Necklaces', priceMY: 349, priceSG: 119, imageStudio: 'helora-placeholder-studio.svg', imageLifestyle: undefined, image: 'helora-placeholder-studio.svg', material: '925 sterling silver' },
  { id: 'orbit-studs', slug: 'orbit-studs', name: 'Orbit Studs', collection: 'essentials', category: 'Earrings', priceMY: 399, priceSG: 135, imageStudio: 'helora-placeholder-studio.svg', imageLifestyle: undefined, image: 'helora-placeholder-studio.svg', material: '925 sterling silver' },
  { id: 'linea-band', slug: 'linea-band', name: 'Linea Band', collection: 'essentials', category: 'Rings', priceMY: 449, priceSG: 149, imageStudio: 'helora-placeholder-studio.svg', imageLifestyle: undefined, image: 'helora-placeholder-studio.svg', material: '925 sterling silver' },
  { id: 'tide-cuff', slug: 'tide-cuff', name: 'Tide Cuff', collection: 'essentials', category: 'Bracelets', priceMY: 549, priceSG: 185, imageStudio: 'helora-placeholder-studio.svg', imageLifestyle: undefined, image: 'helora-placeholder-studio.svg', material: '925 sterling silver' },
  { id: 'solstice-drop', slug: 'solstice-drop-earrings', name: 'Solstice Drop', collection: 'signature', category: 'Earrings', priceMY: 699, priceSG: 235, imageStudio: 'helora-placeholder-studio.svg', imageLifestyle: undefined, image: 'helora-placeholder-studio.svg', material: '925 sterling silver' },
  { id: 'halo-threader', slug: 'halo-threader', name: 'Halo Threader', collection: 'signature', category: 'Earrings', priceMY: 849, priceSG: 285, imageStudio: 'helora-placeholder-studio.svg', imageLifestyle: undefined, image: 'helora-placeholder-studio.svg', material: '925 sterling silver' },
  { id: 'aura-collar', slug: 'aura-collar', name: 'Aura Collar', collection: 'signature', category: 'Necklaces', priceMY: 999, priceSG: 335, imageStudio: 'helora-placeholder-studio.svg', imageLifestyle: undefined, image: 'helora-placeholder-studio.svg', material: '925 sterling silver' },
  { id: 'eclipse-ring', slug: 'eclipse-ring', name: 'Eclipse Ring', collection: 'signature', category: 'Rings', priceMY: 1099, priceSG: 369, imageStudio: 'helora-placeholder-studio.svg', imageLifestyle: undefined, image: 'helora-placeholder-studio.svg', material: '925 sterling silver' },
  { id: 'arc-line-bracelet', slug: 'arc-line-bracelet', name: 'Arc Line Bracelet', collection: 'signature', category: 'Bracelets', priceMY: 899, priceSG: 299, imageStudio: 'helora-placeholder-studio.svg', imageLifestyle: undefined, image: 'helora-placeholder-studio.svg', material: '925 sterling silver' },
  { id: 'still-form-pendant', slug: 'still-form-pendant', name: 'Still Form Pendant', collection: 'essentials', category: 'Necklaces', priceMY: 649, priceSG: 219, imageStudio: 'helora-placeholder-studio.svg', imageLifestyle: undefined, image: 'helora-placeholder-studio.svg', material: '925 sterling silver' },
];

const signatureBlurbs: Record<string, string> = {
  rill: 'A sculptural Signature ring with a quiet presence, chosen to express your own sense of self.',
  'solstice-drop': 'An expressive Signature earring that brings a considered accent to your everyday.',
  'halo-threader': 'A flowing Signature earring for a subtle expression of your own style.',
  'aura-collar': 'A distinctive Signature necklace to wear close and make your own.',
  'eclipse-ring': 'A bold Signature ring for the details that feel most like you.',
  'arc-line-bracelet': 'A considered Signature bracelet with a presence all its own.',
};

// These are design-preview choices, not confirmed stock or production measurements.
const previewSizes = ['S', 'M', 'L'].map(value => ({value, label:value}));
const dimensionLabels: Record<HeloraProduct['category'], string[]> = {
  Necklaces:['Chain length', 'Pendant size'],
  Earrings:['Length', 'Width'],
  Rings:['Ring band width'],
  Bracelets:['Bracelet length'],
};

export const heloraCatalog: HeloraProduct[] = catalogEntries.map(product => {
  const images = [...new Set([product.imageStudio, product.imageLifestyle]
    .filter((image): image is string => Boolean(image) && image !== 'helora-placeholder-studio.svg'))];
  return {
    ...product,
    images:product.images ?? images,
    fit: product.fit ?? (product.imageStudio === 'helora-placeholder-studio.svg' && images.length ? 'cover' : 'contain'),
    blurb: product.blurb ?? (product.collection === 'essentials'
      ? 'Jewellery chosen with care, finished and checked by HELORA. Pieces to live in, and keep close.'
      : signatureBlurbs[product.id]),
    plating:product.plating ?? '',
    dimensions:product.dimensions ?? Object.fromEntries(dimensionLabels[product.category].map(label=>[label,'[spec TBC]'])),
    sizes:product.sizes ?? (product.category === 'Rings' || product.category === 'Bracelets' ? previewSizes.map(size=>({...size})) : undefined),
    shippingReturns:product.shippingReturns ?? {
      shipping:'[Shipping information TBC]',
      returns:'[Returns policy TBC]',
    },
  };
});

// Store/cart surfaces intentionally retain only the original live products.
export const heloraProducts: HeloraProduct[] = heloraCatalog.slice(0, 3);
