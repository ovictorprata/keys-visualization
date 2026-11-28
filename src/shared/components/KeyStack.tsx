import type { CSSProperties } from 'react';
import { useI18n } from '../i18n';
import { keyFace } from '../keys';
import { KeyIcon } from './KeyIcon';
import type { Settings } from '../settings';
import type { Combo, Token } from '../useKeyHistory';
import '../styles/keys.css';

/** Texto escuro ou claro, o que tiver mais contraste com a cor de fundo. */
export function readableOn(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.4 ? '#17191E' : '#F8F8F8';
}

function withAlpha(hex: string, alpha: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

export function keyVars(s: Settings): CSSProperties {
  return {
    '--kv-size': `${s.size}px`,
    '--kv-radius': `${(s.radius / 24) * s.size * 0.9}px`,
    '--kv-key': withAlpha(s.keyColor, s.keyOpacity),
    '--kv-key-solid': s.keyColor,
    '--kv-text': s.textColor ?? readableOn(s.keyColor),
    '--kv-anim': `${s.animationMs}ms`,
    '--kv-click': s.clickColor,
    '--kv-click-size': `${s.clickSize}px`,
    '--kv-click-dx': `${s.clickOffsetX}px`,
    '--kv-click-dy': `${s.clickOffsetY}px`,
  } as CSSProperties;
}

function KeyCap({ token, settings }: { token: Token; settings: Settings }) {
  const { t } = useI18n();
  const face = keyFace(token.id, token.label, settings.layout, t);
  // Setas são só ícone; teclas com nome seguem a opção Símbolo / Nome / Ambos
  const iconOnly = Boolean(
    face.icon &&
      (!face.text ||
        settings.keyLabel === 'symbol' ||
        (face.iconFirst && settings.keyLabel === 'both')),
  );
  const showIcon = face.icon && (iconOnly || settings.keyLabel !== 'name');
  const showText = !iconOnly;
  return (
    <kbd
      className="kv-key"
      data-kind={face.kind}
      data-wide={face.wide || undefined}
      data-icon-only={iconOnly || undefined}
      data-mouse={face.iconFirst || undefined}
    >
      {showIcon && face.icon && <KeyIcon name={face.icon} />}
      {showText && <span className="kv-text">{face.text}</span>}
      {token.count > 1 && <span className="kv-badge">{token.count}</span>}
    </kbd>
  );
}

interface StackProps {
  combos: Combo[];
  settings: Settings;
  /** Mostrado quando não há nada no histórico (prévias nas configurações) */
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
      data-style={settings.keyStyle}
      data-case={settings.textCase}
      data-anim={settings.animation}
      data-align-x={alignX}
      data-align-y={alignY}
      style={{ ...keyVars(settings), ...style }}
    >
      {showFallback ? (
        <div className="kv-combo">
          {fallback.map((t, i) => (
            <KeyCap key={`${t.id}-${i}`} token={t} settings={settings} />
          ))}
        </div>
      ) : (
        items.map((c) => (
          <div key={c.key} className="kv-combo" data-leaving={c.leaving || undefined}>
            {c.tokens.map((t, i) => (
              <KeyCap key={`${t.id}-${i}`} token={t} settings={settings} />
            ))}
          </div>
        ))
      )}
    </div>
  );
}
