import { useId } from 'react';
import logoAsset from '../../../../../../attached_assets/image_1796103614776.svg?url';

export function FooterLogo() {
  const maskId = `footer-logo-${useId().replace(/:/g,'')}`;
  // Crop only the uploaded artwork's empty margins; preserve its vector geometry.
  // The ivory treatment adds no blur, scaling transform or raster derivative.
  return <svg className="hg-footer-logo" viewBox="312 979 2242 919" role="img" aria-label="HELORA" xmlns="http://www.w3.org/2000/svg">
    <defs><filter id={maskId} colorInterpolationFilters="sRGB">
      <feColorMatrix type="luminanceToAlpha" result="luminance"/>
      <feComponentTransfer in="luminance" result="ink"><feFuncA type="table" tableValues="1 1 0 0"/></feComponentTransfer>
      <feFlood floodColor="#F4F1EA" result="ivory"/>
      <feComposite in="ivory" in2="ink" operator="in"/>
    </filter></defs>
    <image href={logoAsset} x="0" y="0" width="2839" height="2839" filter={`url(#${maskId})`}/>
  </svg>;
}
