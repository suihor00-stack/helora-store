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
  /** Kept for existing bag, order, and product-page consumers. */
  image: string;
  material: string;
};

// The first three entries intentionally retain their existing store values.
// REPLACE with HELORA studio photography on #F3F1EC.
export const heloraCatalog: HeloraProduct[] = [
  { id: 'solace', slug: 'solace-pendant', name: 'Solace Pendant', collection: 'essentials', category: 'Necklaces', priceMY: 449, priceSG: 149, imageStudio: 'helora-placeholder-studio.svg', imageLifestyle: 'helora-necklace.jpg', image: 'helora-necklace.jpg', material: '925 sterling silver' },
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

// Store/cart surfaces intentionally retain only the original live products.
export const heloraProducts: HeloraProduct[] = heloraCatalog.slice(0, 3);
