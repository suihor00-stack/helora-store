import { useLayoutEffect, useRef } from 'react';
import { BASE, Frame, photo } from './_shared';
import { aboutConfig } from './about-config';
import './About.css';

export default function About() {
  const pageRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const copies = [...page.querySelectorAll<HTMLElement>('.helora-about__copy')];
    const update = () => {
      for (const copy of copies) {
        const blocks = copy.querySelector<HTMLElement>('.helora-about__blocks');
        const image = copy.previousElementSibling as HTMLElement | null;
        if (!blocks || !image) continue;
        const height = image.getBoundingClientRect().height;
        const contentHeight = [...blocks.children].reduce(
          (total, block) => total + block.getBoundingClientRect().height, 0,
        );
        const gapCount = Math.max(0, blocks.children.length - 1);
        let gap = 52;
        let groupHeight = contentHeight + gap * gapCount;
        let start = height * 0.38;
        // Move toward 30% first; tighten the gap only if that is insufficient.
        if (start + groupHeight > height) {
          start = Math.max(height * 0.30, height - groupHeight);
        }
        if (start + groupHeight > height) {
          gap = 36;
          groupHeight = contentHeight + gap * gapCount;
        }
        // Keep the complete text visible even at narrower desktop widths.
        start = Math.max(0, Math.min(start, height - groupHeight));
        copy.style.setProperty('--about-info-gap', `${gap}px`);
        copy.style.setProperty('--about-info-start', `${start}px`);
      }
    };
    // Apply resize-driven writes in the next frame to avoid observer-loop errors.
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    });
    for (const copy of copies) {
      observer.observe(copy);
      if (copy.previousElementSibling) observer.observe(copy.previousElementSibling);
      const blocks = copy.querySelector('.helora-about__blocks');
      if (blocks) observer.observe(blocks);
    }
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Frame>
      <main ref={pageRef} className="container helora-about" aria-label="About HELORA">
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
