import { BASE } from './_paths';
export type FooterLink = {
  label: string;
  href: string;
  enabled: boolean;
  testId?: string;
};

export function footerColumns(shopHref: string) {
  const category = (name: string) => `${BASE}shop?category=${encodeURIComponent(name)}`;
  return [
    {title:'Shop',links:[
      {label:'Shop All',href:shopHref,enabled:true,testId:'footer-all-pieces'},
      ...['Rings','Earrings','Necklaces','Bracelets'].map(name=>({label:name,href:category(name),enabled:true})),
    ]},
    {title:'Help',links:[
      {label:'Shipping',href:`${BASE}legal/shipping`,enabled:true},
      {label:'Returns & Exchanges',href:`${BASE}legal/refunds-returns`,enabled:true},
      {label:'Size Guide',href:'/en/size-guide',enabled:false},
      {label:'Care Guide',href:`${BASE}journal/a-little-polish-a-longer-life`,enabled:true},
      {label:'Contact Us',href:`${BASE}contact`,enabled:true},
    ]},
    {title:'HELORA',links:[
      {label:'Our Story',href:`${BASE}about`,enabled:true},
      {label:'Journal',href:`${BASE}journal`,enabled:true},
    ]},
  ] satisfies {title:string;links:FooterLink[]}[];
}

export const footerLegalLinks: FooterLink[] = [
  {label:'Privacy Policy',href:`${BASE}legal/privacy`,enabled:true},
  {label:'Terms & Conditions',href:`${BASE}legal/terms`,enabled:true},
  {label:'Refund & Return Policy',href:`${BASE}legal/refunds-returns`,enabled:true},
  {label:'Cookie Policy',href:`${BASE}legal/cookies`,enabled:true},
];
