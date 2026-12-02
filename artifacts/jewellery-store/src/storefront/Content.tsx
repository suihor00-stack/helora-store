import { Frame, Notice, BASE } from './_shared';
import { journalEntries, legalPages } from '../LegacyContent';
import { heloraCatalog, type HeloraProduct } from '../../../../lib/helora-catalog';
import { ProductTile } from './_ProductTile';
import { useProductSaved } from './_product-actions';

export function About() {
  return <Frame><Notice/><main className="container hg-content-page hg-about-page">
    <p className="hg-eyebrow">HELORA / About</p>
    <section className="hg-content-section">
      <p className="hg-eyebrow">A note from our founder <span>01</span></p>
      <div className="hg-about-founder">
        <div className="hg-founder-placeholder" role="img" aria-label="Founder portrait space"><span>Founder portrait</span><small>Your photograph will live here</small></div>
        <div><h1>Be more<br/><em>of yourself.</em></h1>
          <p>When I first entered the corporate world, my love for dressing up and jewellery earned me the nickname “butterfly.” I was once told to tone it down — to look more professional and less expressive.</p>
          <p>It made me wonder:</p>
          <p>Why should we become less of ourselves just to fit someone else's idea of who we should be?</p>
          <p>That thought became HELORA.</p>
          <p>We create jewellery not to change who you are, but to reflect who you already are — pieces you choose because they feel like you, not because they seek anyone else's approval.</p>
          <p>And I learned something along the way: when you feel free to be yourself, you quietly give others permission to do the same.</p>
          <p>You were never meant to blend in.</p><p>Wear Your <em>Aura.</em></p><p>Founder of HELORA</p>
        </div>
      </div>
    </section>
    <section className="hg-content-section"><p className="hg-eyebrow">The meaning <span>02</span></p>
      <div className="hg-about-meaning"><h2>HALO + AURA<br/>= HELORA</h2><div>
        <h3>What makes you, you?</h3>
        <p>The way you dress. The way you carry yourself. The little details you choose — even when no one else notices.</p>
        <p>We call that your aura.</p><p>HELORA is inspired by halo + aura — the light you show and the presence you carry.</p>
        <p>Because the most beautiful thing you can wear isn&apos;t someone else&apos;s idea of you.</p><p>It&apos;s your own.</p>
      </div></div>
    </section>
  </main></Frame>;
}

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
