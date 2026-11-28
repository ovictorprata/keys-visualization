import type { MouseButton } from '../api';
import '../styles/click.css';

/** Mouse em miniatura com o botão clicado destacado */
function MouseGlyph({ button }: { button: MouseButton }) {
  return (
    <svg className="mouse-glyph" viewBox="0 0 24 34" aria-hidden>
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
  x?: number;
  y?: number;
  /** Sem animação (prévia nas configurações) */
  still?: boolean;
}

/** Anel no ponto do clique e, se ativado, qual botão foi usado */
export function ClickMark({ button, showButton, x, y, still }: Props) {
  return (
    <span className="click" data-still={still || undefined} style={x != null ? { left: x, top: y } : undefined}>
      <span className="ripple" />
      {showButton && <MouseGlyph button={button} />}
    </span>
  );
}
