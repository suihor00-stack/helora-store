import { Fragment } from 'react';
import { BASE, Frame, photo } from './_shared';
import { aboutConfig } from './about-config';
import './About.css';

export default function About() {
  return (
    <Frame>
      <main className="helora-about" aria-label="About HELORA">
        <nav className="container helora-about__breadcrumbs" aria-label="Breadcrumb">
          <a href={BASE}>{aboutConfig.breadcrumb[0]}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{aboutConfig.breadcrumb[1]}</span>
        </nav>
          {aboutConfig.rows.map((row, index) => {
            const Heading = index === 0 ? 'h1' : 'h2';
            return (
              <Fragment key={row.heading}>
              <section className={`container helora-about__row${index === 1 ? ' helora-about__row--mirrored' : ''}`}>
                <img
                  className="helora-about__image"
                  src={photo(row.image)}
                  alt={row.imageAlt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
                <div className="helora-about__copy">
                  <Heading className="helora-about__heading">{row.heading}</Heading>
                  <p className="helora-about__lead">{row.lead}</p>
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
              {index === 0 && <section className="helora-about__band" aria-labelledby="about-name-heading">
                <div className="container helora-about__band-content">
                  <p className="helora-about__band-label">{aboutConfig.nameBand.label}</p>
                  <h2 id="about-name-heading" className="helora-about__band-heading">{aboutConfig.nameBand.heading}</h2>
                </div>
              </section>}
              </Fragment>
            );
          })}
        <div className="container helora-about__shop">
          <a href={`${BASE}${aboutConfig.shopLink.href.replace(/^\//, '')}`}>{aboutConfig.shopLink.label}</a>
        </div>
      </main>
    </Frame>
  );
}
