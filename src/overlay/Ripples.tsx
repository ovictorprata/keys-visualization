import { ClickMark } from '../shared/components/ClickMark';
import type { Ripple } from '../shared/useKeyHistory';

import type { GlyphTheme } from '../shared/settings';

interface Props {
  ripples: Ripple[];
  showButton: boolean;
  glyph: GlyphTheme;
}

export function Ripples({ ripples, showButton, glyph }: Props) {
  return (
    <>
      {ripples.map((r) => (
        <ClickMark key={r.key} button={r.button} showButton={showButton} glyph={glyph} x={r.x} y={r.y} />
      ))}
    </>
  );
}
