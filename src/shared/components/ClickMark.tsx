import type { MouseButton } from '../api';
import type { GlyphTheme } from '../settings';
import '../styles/click.css';

/** Mouse em miniatura com o botão clicado destacado */
function MouseGlyph({ button, theme }: { button: MouseButton; theme: GlyphTheme }) {
  return (
    <svg className="mouse-glyph" data-theme={theme} viewBox="0 0 24 34" aria-hidden>
      <rect x="1" y="1" width="22" height="32" rx="11" className="mouse-body" />
      <path d="M12 1 A11 11 0 0 0 1 12 L1 14 L12 14 Z" className="mouse-btn" data-on={button === 'left' || undefined} />
      <path d="M12 1 A11 11 0 0 1 23 12 L23 14 L12 14 Z" className="mouse-btn" data-on={button === 'right' || undefined} />
      <rect x="10" y="4.5" width="4" height="7" rx="2" className="mouse-wheel" data-on={button === 'middle' || undefined} />
      <path d="M1 14 H23 M12 1 V4.5 M12 11.5 V14" className="mouse-lines" />
      {button === 'back' && <path d="M-3 14 l-4 4 l4 4" className="mouse-side" />}
      {button === 'forward' && <path d="M27 14 l4 4 l-4 4" className="mouse-side" />}
    </svg>
  );
}

interface Props {
  button: MouseButton;
  showButton: boolean;
  glyph: GlyphTheme;
  x?: number;
  y?: number;
  /** Sem animação (prévia nas configurações) */
  still?: boolean;
  /** Desenha a seta do mouse no ponto do clique (prévia) */
  showCursor?: boolean;
}

function Cursor() {
  return (
    <svg className="click-cursor" viewBox="0 0 16 24" aria-hidden>
      <path d="M1 1v19.5l5-4.8 3.2 7.3 3.2-1.4-3.1-7.1H16z" fill="#fff" stroke="#111" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

/** Anel no ponto do clique e, se ativado, qual botão foi usado */
export function ClickMark({ button, showButton, glyph, x, y, still, showCursor }: Props) {
  return (
    <span className="click" data-still={still || undefined} style={x != null ? { left: x, top: y } : undefined}>
      <span className="click-offset">
        <span className="ripple" />
        {showButton && <MouseGlyph button={button} theme={glyph} />}
      </span>
      {showCursor && <Cursor />}
    </span>
  );
}
