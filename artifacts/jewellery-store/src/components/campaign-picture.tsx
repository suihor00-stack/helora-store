import desktop1600 from '../assets/campaign/campaign-desktop-1600.webp';
import desktop2400 from '../assets/campaign/campaign-desktop-2400.webp';
import desktop3840 from '../assets/campaign/campaign-desktop-3840.webp';
import desktop5760 from '../assets/campaign/campaign-desktop-5760.webp';
import desktopJpeg from '../assets/campaign/campaign-desktop-2400.jpg';
import mobile480 from '../assets/campaign/campaign-mobile-480.webp';
import mobile800 from '../assets/campaign/campaign-mobile-800.webp';
import mobile1200 from '../assets/campaign/campaign-mobile-1200.webp';
import mobile1600 from '../assets/campaign/campaign-mobile-1600.webp';
import mobileJpeg from '../assets/campaign/campaign-mobile-1200.jpg';

/** Art-directed crops from a native 6000 × 4000 photograph, never upscaled. */
export function CampaignPicture() {
  return (
    <picture className="campaign-picture">
      {/* Cover can scale by height rather than viewport width. */}
      <source
        media="(max-width: 680px)"
        type="image/webp"
        srcSet={`${mobile480} 480w, ${mobile800} 800w, ${mobile1200} 1200w, ${mobile1600} 1600w`}
        sizes="max(100vw, min(50.25svh, 487.5px), 345px)"
        width={1200}
        height={1600}
      />
      <source
        media="(max-width: 680px)"
        type="image/jpeg"
        srcSet={mobileJpeg}
        width={1200}
        height={1600}
      />
      <source
        type="image/webp"
        srcSet={`${desktop1600} 1600w, ${desktop2400} 2400w, ${desktop3840} 3840w, ${desktop5760} 5760w`}
        sizes="max(100vw, min(150vh, 1640px), 1100px)"
      />
      <img
        className="campaign-photo"
        src={desktopJpeg}
        width={2400}
        height={1200}
        alt="Reclining model wearing gold jewellery against a warm golden backdrop"
        fetchPriority="high"
        loading="eager"
        decoding="async"
      />
    </picture>
  );
}
