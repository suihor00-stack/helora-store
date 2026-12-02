import { useEffect, type ReactNode } from 'react';
import { Router, useLocation, useSearch } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/toaster';
import { ErrorBoundary } from '@/components/error-boundary';
import Home from './storefront/Home';
import Shop from './storefront/Shop';
import Product from './storefront/Product';
import Bag from './storefront/Bag';
import { Checkout } from './storefront/_Checkout';
import Login from './storefront/Login';
import Orders from './storefront/Orders';
import OrderDetail from './storefront/OrderDetail';
import { Frame, Notice } from './storefront/_shared';
import { About, Contact, Journal, Legal, Wishlist } from './storefront/Content';
import { CollectionDetailPage, LooseStoneDetailPage, LooseStonesPage } from './LegacyContent';
import { BASE } from './storefront/_paths';

const queryClient=new QueryClient();

/** Keep existing bookmarks working without ever rendering the retired storefront. */
export function canonicalPath(path:string,search=window.location.search) {
  const params=new URLSearchParams(search);
  const local=path.replace(/^\/(?:en|ms)(?=\/|$)/,'') || '/';
  if(params.get('about')==='1' && local==='/')return '/about';
  const aliases:Record<string,string>={
    '/Home':'/','/Shop':'/shop','/shop-all':'/shop','/Bag':'/bag','/cart':'/bag',
    '/our-story':'/about',
    '/Login':'/account','/login':'/account','/Orders':'/account/orders',
    '/Delivery':'/checkout/delivery','/delivery':'/checkout/delivery',
    '/Payment':'/checkout/payment','/PaymentPreview':'/checkout/payment','/payment':'/checkout/payment',
    '/checkout':'/checkout/delivery',
  };
  if(local==='/Product')return `/product/${encodeURIComponent(params.get('slug')??params.get('piece')??'')}`;
  return aliases[local]??local;
}

function ContentShell({children}:{children:ReactNode}) {
  return <Frame><Notice/><div className="container hg-content-page">{children}</div></Frame>;
}

function WebsiteRoutes() {
  const [location,navigate]=useLocation();
  const search=useSearch();
  const path=canonicalPath(location,search);
  useEffect(()=>{
    if(path!==location) {
      const params=new URLSearchParams(window.location.search);
      params.delete('about');
      if(location==='/Product'){params.delete('slug');params.delete('piece');}
      const search=params.toString();
      navigate(`${path}${search?`?${search}`:''}${window.location.hash}`,{replace:true});
    }
  },[path,location,navigate]);
  useEffect(()=>{
    const label=path==='/'?'HELORA':path.startsWith('/product/')?'Jewellery':path.includes('orders')?'My orders':path.includes('checkout')?'Checkout':path==='/about'?'About us':path==='/shop'?'Shop All':path.slice(1).split('/')[0].replace(/^\w/,c=>c.toUpperCase());
    document.title=label==='HELORA'?label:`${label} · HELORA`;
    let meta=document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if(!meta){meta=document.createElement('meta');meta.name='description';document.head.append(meta);}
    meta.content='Wear Your Aura. HELORA.';
    for(const [property,content] of [['og:title',document.title],['og:description',meta.content]]){
      let tag=document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
      if(!tag){tag=document.createElement('meta');tag.setAttribute('property',property);document.head.append(tag);}
      tag.content=content;
    }
    if(window.location.hash) requestAnimationFrame(()=>document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView());
    else window.scrollTo(0,0);
  },[path]);
  useEffect(()=>{
    const onClick=(event:MouseEvent)=>{
      if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      const anchor=(event.target as Element).closest<HTMLAnchorElement>('a[href]');
      if(!anchor||anchor.target||anchor.hasAttribute('download'))return;
      const url=new URL(anchor.href,window.location.href);
      if(url.origin!==window.location.origin||!['http:','https:'].includes(url.protocol)||!url.pathname.startsWith(BASE))return;
      event.preventDefault();
      const local=url.pathname.slice(BASE.length-1);
      const next=canonicalPath(local,url.search);
      navigate(`${next}${url.search}${url.hash}`);
      if(url.hash)requestAnimationFrame(()=>document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView());
    };
    document.addEventListener('click',onClick);
    return ()=>document.removeEventListener('click',onClick);
  },[navigate]);
  let page:ReactNode;
  if(path==='/')page=<Home/>;
  else if(path==='/shop')page=<Shop key={search}/>;
  else if(/^\/products?\/[^/]+\/?$/.test(path))page=<Product key={path}/>;
  else if(path==='/bag')page=<Bag/>;
  else if(path==='/checkout/delivery'||path==='/checkout/payment')page=<Checkout initialStep={path.endsWith('/payment')?'Payment':'Delivery'} noCod/>;
  else if(path==='/account/orders')page=<Orders/>;
  else if(/^\/account\/orders\/[^/]+\/?$/.test(path))page=<OrderDetail key={path}/>;
  else if(path==='/account'||path.startsWith('/account/'))page=<Login/>;
  else if(path==='/about')page=<About/>;
  else if(path==='/wishlist')page=<Wishlist/>;
  else if(path==='/contact')page=<Contact/>;
  else if(path==='/journal'||path.startsWith('/journal/'))page=<Journal slug={path.split('/')[2]}/>;
  else if(path.startsWith('/legal/'))page=<Legal slug={path.split('/')[2]}/>;
  else if(path==='/collections/lines-that-linger')page=<ContentShell><CollectionDetailPage/></ContentShell>;
  else if(/^\/(?:stone-library|loose-stones)(?:\/[^/]+)?$/.test(path)){
    const [,root,id]=path.split('/');
    page=<ContentShell>{id?<LooseStoneDetailPage basePath={`/${root}`} stoneId={id}/>:<LooseStonesPage basePath={`/${root}`}/>}</ContentShell>;
  } else page=<ContentShell><h1>404 Page Not Found</h1></ContentShell>;
  return <ErrorBoundary resetKey={path}>{page}</ErrorBoundary>;
}

export default function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><Router base={BASE.replace(/\/$/,'')}><WebsiteRoutes/></Router><Toaster/></TooltipProvider></QueryClientProvider>;
}
