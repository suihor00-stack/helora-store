export const showAboutInHeader = false;

export const aboutConfig = {
  breadcrumb: ['Home', 'About us'],
  rows: [
    {
      heading: ['About', 'HELORA'],
      image: 'helora-wearing-editorial.jpg',
      imageAlt: 'HELORA rings and bracelets worn in a quiet, sunlit portrait',
      blocks: [
        { label: 'MEANING', text: 'HELORA comes from halo + aura. The light you show, and the presence you carry.' },
        { label: 'EVERYDAY', text: 'Small pieces for the moments of an ordinary day. Made to be worn often and kept close.' },
        { label: 'SILVER', text: 'Every piece is 925 sterling silver and carries a purity mark.' },
      ],
    },
    {
      heading: ['Our', 'Promise'],
      image: 'helora-detail.jpg',
      imageAlt: 'A HELORA ring and pendant arranged in warm natural light',
      blocks: [
        { label: 'ESSENTIALS', text: 'Everyday pieces at honest prices, finished and checked by HELORA.' },
        { label: 'SIGNATURE', text: 'HELORA Original pieces with a point of view, for the days you want to stand out.' },
        { label: 'CARE', text: 'Arrives like a gift, in a deep emerald box with a velvet pouch and a note.' },
      ],
    },
  ],
  shopLink: { label: 'Shop the pieces →', href: '/shop' },
} as const;
