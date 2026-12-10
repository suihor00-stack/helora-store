import './_Aura.css';

/** Full-section decoration. Tune --aura-intensity on .hg-meaning (0–1). */
export function Aura() {
  return <div className="hg-aura" aria-hidden="true">
    <i className="hg-aura-core"/>
    <i className="hg-aura-coral"/>
    <i className="hg-aura-emerald"/>
    <i className="hg-aura-rose"/>
    <i className="hg-aura-ring"/>
  </div>;
}
