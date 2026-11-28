import { ClickMark } from '../shared/components/ClickMark';
import type { Ripple } from '../shared/useKeyHistory';

export function Ripples({ ripples, showButton }: { ripples: Ripple[]; showButton: boolean }) {
  return (
    <>
      {ripples.map((r) => (
        <ClickMark key={r.key} button={r.button} showButton={showButton} x={r.x} y={r.y} />
      ))}
    </>
  );
}
