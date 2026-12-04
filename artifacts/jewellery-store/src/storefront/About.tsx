import { BASE, Frame, photo } from './_shared';
import { aboutConfig } from './about-config';
import './About.css';

export default function About() {
  return (
    <Frame>
      <main className="container helora-about" aria-label="About HELORA">
        <nav className="helora-about__breadcrumbs" aria-label="Breadcrumb">
          <a href={BASE}>{aboutConfig.breadcrumb[0]}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{aboutConfig.breadcrumb[1]}</span>
        </nav>
        <div className="helora-about__rows">
          {aboutConfig.rows.map((row, index) => {
            const Heading = index === 0 ? 'h1' : 'h2';
            return (
              <section className="helora-about__row" key={row.heading.join('-')}>
                <img
                  className="helora-about__image"
                  src={photo(row.image)}
                  alt={row.imageAlt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
                <div className="helora-about__copy">
                  <Heading className="helora-about__heading">
                    <span>{row.heading[0]}</span>
                    <span>{row.heading[1]}</span>
                  </Heading>
                  <dl className="helora-about__blocks">
                    {row.blocks.map(block => (
                      <div className="helora-about__block" key={block.label}>
                        <dt>{block.label}</dt>
                        <dd>{block.text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </section>
            );
          })}
        </div>
        <div className="helora-about__shop">
          <a href={`${BASE}${aboutConfig.shopLink.href.replace(/^\//, '')}`}>{aboutConfig.shopLink.label}</a>
        </div>
      </main>
    </Frame>
  );
}
