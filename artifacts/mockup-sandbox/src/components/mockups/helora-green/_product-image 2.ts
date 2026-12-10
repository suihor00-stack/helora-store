import type { HeloraProduct } from '../../../../../../lib/helora-catalog';

export type ProductImage = {
  src: string;
  secondary?: string;
  fit: 'contain' | 'cover';
};

const imageConfig: Record<string, Pick<ProductImage, 'fit'>> = {
  solace: {fit:'cover'},
  arc: {fit:'cover'},
  rill: {fit:'cover'},
};

// Existing first-three photos are lifestyle shots, not studio cut-outs.
// A placeholder is only used when neither real image is available.
export function productImage(product: HeloraProduct): ProductImage {
  const studio = product.imageStudio !== 'helora-placeholder-studio.svg' ? product.imageStudio : undefined;
  return {
    src: studio ?? product.imageLifestyle ?? 'helora-placeholder-studio.svg',
    secondary: studio ? product.imageLifestyle : undefined,
    fit: imageConfig[product.id]?.fit ?? (studio ? 'contain' : product.imageLifestyle ? 'cover' : 'contain'),
  };
}
