import type { CSSProperties } from 'react';
import { isModifier, keyLabel } from '../keys';
import type { Settings } from '../settings';
import type { Combo, Token } from '../useKeyHistory';
import '../styles/keys.css';

/** Texto escuro ou claro, o que tiver mais contraste com a cor de destaque. */
export function readableOn(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.4 ? '#141821' : '#FFFFFF';
}

export function keyVars(s: Settings): CSSProperties {
  return {
    '--kv-size': `${s.size}px`,
    '--kv-radius': `${(s.radius / 28) * s.size}px`,
    '--kv-accent': s.accent,
    '--kv-on-accent': readableOn(s.accent),
  } as CSSProperties;
}

interface ComboProps {
  tokens: Token[];
  count?: number;
  leaving?: boolean;
  settings: Settings;
}

export function KeyCombo({ tokens, count = 1, leaving, settings }: ComboProps) {
  return (
    <div className="kv-combo" data-leaving={leaving || undefined}>
      {tokens.map((t, i) => (
        <span className="kv-slot" key={`${t.id}-${i}`}>
          {i > 0 && settings.showPlus && <span className="kv-plus" aria-hidden>+</span>}
          <kbd className="kv-key" data-mod={isModifier(t.id) || undefined}>
            {keyLabel(t.id, t.label, settings.labels)}
          </kbd>
        </span>
      ))}
      {count > 1 && <span className="kv-count">×{count}</span>}
    </div>
  );
}

interface StackProps {
  combos: Combo[];
  settings: Settings;
  /** Mostrado quando não há nada no histórico (prévia nas configurações) */
  fallback?: Token[];
  style?: CSSProperties;
  className?: string;
}

/** Pilha de combinações; a mais nova fica do lado da borda em que o bloco está preso. */
export function KeyStack({ combos, settings, fallback, style, className }: StackProps) {
  const { alignX, alignY } = settings.position;
  const items = alignY === 'top' ? [...combos].reverse() : combos;
  const showFallback = fallback && combos.length === 0;

  return (
    <div
      className={`kv-stack ${className ?? ''}`}
      data-theme={settings.theme}
      data-anim={settings.animation}
      data-align-x={alignX}
      data-align-y={alignY}
      style={{ ...keyVars(settings), ...style }}
    >
      {showFallback ? (
        <KeyCombo tokens={fallback} settings={settings} />
      ) : (
        items.map((c) => (
          <KeyCombo key={c.key} tokens={c.tokens} count={c.count} leaving={c.leaving} settings={settings} />
        ))
      )}
    </div>
  );
}
