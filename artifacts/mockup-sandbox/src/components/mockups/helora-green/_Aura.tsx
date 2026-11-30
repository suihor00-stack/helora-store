import { useLayoutEffect, useRef, type CSSProperties } from 'react';
import './_Aura.css';

export const meaningAuraConfig = {
  size: 'clamp(520px, 62vw, 900px)',
  offsetX: '0px',
  offsetY: '0px',
  intensity: 0.7,
};

type AuraConfig = typeof meaningAuraConfig;

/** Decorative only; follows the existing plus without moving any page content. */
export function Aura({ config = meaningAuraConfig }: { config?: AuraConfig }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const window = ref.current;
    const section = window?.closest('section');
    const plus = section?.querySelector<HTMLElement>('.hg-meaning-plus');
    const copy = section?.querySelector<HTMLElement>('.hg-meaning-copy');
    const label = section?.querySelector<HTMLElement>('.hg-meaning-label');
    if (!window || !section || !plus || !copy || !label) return;
    const measure = () => {
      const bounds = section.getBoundingClientRect();
      const anchor = plus.getBoundingClientRect();
      const text = copy.getBoundingClientRect();
      const labelBottom = label.getBoundingClientRect().bottom - bounds.top + 12;
      const stacked = text.top >= anchor.bottom;
      const width = stacked ? bounds.width : text.left - bounds.left - 24;
      const bottom = stacked ? text.top - bounds.top - 20 : bounds.height;
      window.style.top = `${labelBottom}px`;
      window.style.width = `${width}px`;
      window.style.height = `${Math.max(0, bottom - labelBottom)}px`;
      window.style.setProperty('--aura-core-x', `${anchor.left - bounds.left + anchor.width / 2}px`);
      window.style.setProperty('--aura-core-y', `${anchor.top - bounds.top + anchor.height / 2 - labelBottom}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    observer.observe(plus);
    observer.observe(copy);
    let mounted = true;
    void document.fonts.ready.then(() => { if (mounted) measure(); });
    return () => { mounted = false; observer.disconnect(); };
  }, []);
  const style = {
    '--aura-size': config.size,
    '--aura-offset-x': config.offsetX,
    '--aura-offset-y': config.offsetY,
    '--aura-intensity': Math.min(1, Math.max(0, config.intensity)),
  } as CSSProperties;
  return <div ref={ref} className="hg-aura-window" style={style} aria-hidden="true">
    <div className="hg-aura">
      <i className="hg-aura-core"/>
      <i className="hg-aura-coral"/>
      <i className="hg-aura-emerald"/>
      <i className="hg-aura-rose"/>
      <i className="hg-aura-ring"/>
      <i className="hg-aura-grain"/>
    </div>
  </div>;
}
