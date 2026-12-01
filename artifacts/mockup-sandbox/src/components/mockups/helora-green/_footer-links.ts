export type FooterLink = {
  label: string;
  href: string;
  enabled: boolean;
  testId?: string;
};

export function footerColumns(shopHref: string) {
  const category = (name: string) => `/__mockup/shop?category=${encodeURIComponent(name)}`;
  return [
    {title:'Shop',links:[
      {label:'Shop All',href:shopHref,enabled:true,testId:'footer-all-pieces'},
      ...['Rings','Earrings','Necklaces','Bracelets'].map(name=>({label:name,href:category(name),enabled:true})),
    ]},
    // Dedicated collection and size-guide pages do not exist yet.
    {title:'Collections',links:[
      {label:'Essentials',href:'/en/collections/essentials',enabled:false},
      {label:'Signature',href:'/en/collections/signature',enabled:false},
      {label:'Editions',href:'/en/collections/editions',enabled:false},
    ]},
    {title:'Help',links:[
      {label:'Shipping',href:'/en/legal/shipping',enabled:true},
      {label:'Returns & Exchanges',href:'/en/legal/refunds-returns',enabled:true},
      {label:'Size Guide',href:'/en/size-guide',enabled:false},
      {label:'Care Guide',href:'/en/journal/a-little-polish-a-longer-life',enabled:true},
      {label:'Contact Us',href:'mailto:hello@helora.my',enabled:true},
    ]},
    {title:'Helora',links:[
      {label:'Our Story',href:'/en?about=1',enabled:true},
      {label:'Journal',href:'/en/journal',enabled:true},
    ]},
  ] satisfies {title:string;links:FooterLink[]}[];
}

export const footerLegalLinks: FooterLink[] = [
  {label:'Privacy Policy',href:'/en/legal/privacy',enabled:true},
  {label:'Terms & Conditions',href:'/en/legal/terms',enabled:true},
  {label:'Refund & Return Policy',href:'/en/legal/refunds-returns',enabled:true},
  {label:'Cookie Policy',href:'/en/legal/cookies',enabled:true},
];
