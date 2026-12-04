import { Frame, BASE } from './_shared';
import { contactBlocks } from './contact-config';
import './Contact.css';

export default function Contact() {
  return (
    <Frame>
      <main className="container helora-contact">
        <nav className="helora-contact__breadcrumbs" aria-label="Breadcrumb">
          <a href={BASE}>Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Contact Us</span>
        </nav>
        <div className="helora-contact__layout">
          <h1 className="helora-contact__heading">Contact Us</h1>
          <dl className="helora-contact__blocks">
            {contactBlocks.map((block) => (
              <div className="helora-contact__block" key={block.label}>
                <dt>{block.label}</dt>
                <dd>
                  {'href' in block && block.href ? (
                    <a
                      href={block.href}
                      target={'target' in block ? block.target : undefined}
                      rel={'rel' in block ? block.rel : undefined}
                    >
                      {block.content}
                    </a>
                  ) : (
                    block.content
                  )}
                  {'note' in block && block.note && (
                    <span className="helora-contact__note">{block.note}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </main>
    </Frame>
  );
}
