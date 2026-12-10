export const showAboutInHeader = false;

export const aboutConfig = {
  breadcrumb: ['Home', 'About us'],
  rows: [
    {
      heading: ['About', 'HELORA'],
      image: 'helora-wearing-editorial.jpg',
      imageAlt: 'HELORA rings and bracelets worn in a quiet, sunlit portrait',
      blocks: [
        { label: 'ORIGIN', text: 'HELORA began with a word. Early in my career, a manager called me a butterfly, and it was not a compliment. I kept dressing as myself. Slowly, the women around me began to do the same, with more confidence every day. That is what HELORA is for: the courage to be seen as yourself.' },
        { label: 'ESSENCE', text: 'Everyone carries their own energy, and with it a light that is entirely theirs. A halo is the light you show. An aura is the presence you leave behind. HELORA is how you wear yours.' },
      ],
    },
    {
      heading: ['Our', 'Philosophy'],
      image: 'helora-detail.jpg',
      imageAlt: 'A HELORA ring and pendant arranged in warm natural light',
      blocks: [
        { label: 'QUALITY', text: 'Quality is something you feel before you see it: the weight in the hand, the smooth edge of a ring, a surface that catches the light without asking for attention. Every piece is finished and checked by HELORA, and carries a purity mark.' },
        { label: 'EVERYDAY', text: 'Meant for ordinary days: the commute, the coffee, the late dinner. Pieces light enough to forget you are wearing them, and refined enough that you never want to take them off.' },
      ],
    },
  ],
  shopLink: { label: 'Shop the pieces →', href: '/shop' },
} as const;
