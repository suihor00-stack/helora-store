import { Frame, Notice, BASE } from './_shared';
import { journalEntries, legalPages } from '../LegacyContent';
import { heloraCatalog, type HeloraProduct } from '../../../../lib/helora-catalog';
import { ProductTile } from './_ProductTile';
import { useProductSaved } from './_product-actions';
export { default as About } from './About';

export function Journal({slug}:{slug?:string}) {
  const entry=journalEntries.find(item=>item.slug===slug);
  return <Frame><Notice/><main className="container hg-content-page">
    {!slug?<><p className="hg-eyebrow">HELORA / Journal</p><h1>Notes on<br/><em>keeping.</em></h1><p>On care, details, light, and the ordinary moments that stay with us.</p>
      <section className="hg-journal-grid" aria-label="All journal notes">{journalEntries.map((item,index)=><article key={item.slug}>
        <div className="hg-journal-art">{String(index+1).padStart(2,'0')}</div><p className="hg-content-meta">{item.category} · {item.date}</p><h2>{item.title}</h2><p>{item.summary}</p><a href={`${BASE}journal/${item.slug}`}>Read the note →</a>
      </article>)}</section><p>HELORA Journal</p><p>Chosen with care, read quietly.</p></>:entry?<article className="hg-reading"><p className="hg-content-meta">{entry.category} · {entry.date}</p><h1>{entry.title}</h1><p>{entry.summary}</p>{entry.paragraphs.map(p=><p key={p}>{p}</p>)}<a href={`${BASE}journal`}>All notes</a></article>:<h1>404 Page Not Found</h1>}
  </main></Frame>;
}

export function Legal({slug}:{slug:string}) {
  const page=legalPages.find(item=>item.slug===slug);
  return <Frame><Notice/><main className="container hg-content-page hg-reading">{page?<><p className="hg-eyebrow">{page.eyebrow}</p><h1>{page.title}</h1><p>{page.intro}</p><div className="hg-demo-note">Draft for legal review — replace or approve this text before launch.</div>
    {page.sections.map((section,index)=><section className="hg-content-section" key={section.heading}><span className="hg-content-meta">{String(index+1).padStart(2,'0')}</span><h2>{section.heading}</h2><p>{section.body}</p></section>)}
    <p><a href={BASE}>Back to HELORA</a></p><p>Legal draft / Malaysia</p></>:<h1>404 Page Not Found</h1>}</main></Frame>;
}

function SavedTile({product}:{product:HeloraProduct}) {
  const saved=useProductSaved(product.id);
  return saved?<ProductTile product={product}/>:null;
}
export function Wishlist() {
  return <Frame><Notice/><main className="container hg-content-page"><h1>Wishlist</h1><div className="hg-bestgrid">{heloraCatalog.map(product=><SavedTile key={product.id} product={product}/>)}</div><a href={`${BASE}shop`}>Shop All</a></main></Frame>;
}
export function Contact() {
  return <Frame><Notice/><main className="container hg-content-page hg-reading"><h1>Contact Us</h1><p><a href="mailto:hello@helora.my">hello@helora.my</a></p></main></Frame>;
}
