export const showAboutInHeader = false;

export const aboutConfig = {
  breadcrumb: ['Home', 'About us'],
  rows: [
    {
      heading: ['About', 'HELORA'],
      image: 'helora-wearing-editorial.jpg',
      imageAlt: 'HELORA rings and bracelets worn in a quiet, sunlit portrait',
      blocks: [
        { label: 'ORIGIN', text: 'HELORA is built on a simple idea: everyone carries a light. A halo is the glow you give off, an aura is the presence you leave behind. We wanted jewellery that sits quietly on that line, close to the skin and never louder than the person wearing it.' },
        { label: 'QUALITY', text: 'Quality is something you feel before you see it. The weight in the hand, the smooth edge of a ring, the way a pair of hoops catches the light without asking for attention. Every piece is finished and checked by HELORA, and carries a purity mark.' },
      ],
    },
    {
      heading: ['Our', 'Promise'],
      image: 'helora-detail.jpg',
      imageAlt: 'A HELORA ring and pendant arranged in warm natural light',
      blocks: [
        { label: 'EVERYDAY', text: 'Meant for ordinary days: the commute, the coffee, the late dinner. Pieces light enough to forget you are wearing them, and refined enough that you never want to take them off.' },
        { label: 'CARE', text: 'Each order arrives like a gift, in a deep emerald box with a velvet pouch and a short note. Wear them often, keep them close, and they will keep your story with them.' },
      ],
    },
  ],
  shopLink: { label: 'Shop the pieces →', href: '/shop' },
} as const;
