import type { Ripple } from '../shared/useKeyHistory';

/** Anel que aparece onde o mouse foi clicado */
export function Ripples({ ripples }: { ripples: Ripple[] }) {
  return (
    <>
      {ripples.map((r) => (
        <span key={r.key} className="ripple" data-button={r.button} style={{ left: r.x, top: r.y }} />
      ))}
    </>
  );
}
