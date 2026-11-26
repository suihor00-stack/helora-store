/** Homepage placeholder catalogue. Edit product copy, collection and prices here. */
export type HeloraProduct = {
  id: string;
  name: string;
  collection: 'essentials' | 'signature';
  category: 'Necklaces' | 'Earrings' | 'Rings';
  priceMY: number;
  priceSG: number;
  image: string;
  material: string;
};

export const heloraProducts: HeloraProduct[] = [
  { id: 'solace', name: 'Solace Pendant', collection: 'essentials', category: 'Necklaces', priceMY: 449, priceSG: 149, image: 'helora-necklace.jpg', material: '925 sterling silver' },
  { id: 'arc', name: 'Arc Hoops', collection: 'essentials', category: 'Earrings', priceMY: 499, priceSG: 169, image: 'helora-hoops.jpg', material: '925 sterling silver' },
  { id: 'rill', name: 'Rill Signet', collection: 'signature', category: 'Rings', priceMY: 799, priceSG: 259, image: 'helora-detail.jpg', material: '925 sterling silver' },
];
