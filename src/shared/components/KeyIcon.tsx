import type { KeyIconName, MouseIconName } from '../keys';

/** Ícones desenhados para as teclas: mesmo tamanho e traço em qualquer sistema */
const PATHS: Record<Exclude<KeyIconName, 'win' | MouseIconName>, string> = {
  shift: 'M12 3.5 3.5 12.5H8v7.5h8v-7.5h4.5z',
  caps: 'M12 3.5 3.5 11.5H8v4h8v-4h4.5zM8 20h8',
  enter: 'M19.5 4.5v7a2.5 2.5 0 0 1-2.5 2.5H5M9.5 9.5 5 14l4.5 4.5',
  backspace: 'M21 5.5H9L2.8 12 9 18.5h12zM12.5 9.5l5 5M17.5 9.5l-5 5',
  delete: 'M3 5.5h12l6.2 6.5-6.2 6.5H3zM6.5 9.5l5 5M11.5 9.5l-5 5',
  tab: 'M3 12h14M12 7l5 5-5 5M20.5 6v12',
  up: 'M12 20V4.5M5.5 11 12 4.5l6.5 6.5',
  down: 'M12 4v15.5M5.5 13l6.5 6.5 6.5-6.5',
  left: 'M20 12H4.5M11 5.5 4.5 12l6.5 6.5',
  right: 'M4 12h15.5M13 5.5l6.5 6.5-6.5 6.5',
};

const MOUSE_PART: Record<MouseIconName, 'left' | 'right' | 'wheel' | null> = {
  'mouse-left': 'left',
  'mouse-right': 'right',
  'mouse-middle': 'wheel',
  'mouse-back': null,
  'mouse-forward': null,
  'wheel-up': 'wheel',
  'wheel-down': 'wheel',
  'wheel-left': 'wheel',
  'wheel-right': 'wheel',
};

/** Seta ao lado do mouse (voltar/avançar e direção da rolagem) */
const MOUSE_ARROW: Partial<Record<MouseIconName, string>> = {
  'mouse-back': 'M4.5 8.5 1 12l3.5 3.5M1 12h5.5',
  'mouse-forward': 'M19.5 8.5 23 12l-3.5 3.5M23 12h-5.5',
  'wheel-up': 'M17.6 8.1 20 5.5l2.4 2.6M20 5.5v11',
  'wheel-down': 'M17.6 15.9l2.4 2.6 2.4-2.6M20 18.5v-11',
  'wheel-left': 'M19.5 9.3 16.8 12l2.7 2.7M16.8 12h6.4',
  'wheel-right': 'M20 9.6l2.4 2.4-2.4 2.4M22.4 12h-6',
};

const isMouse = (name: KeyIconName): name is MouseIconName => name.startsWith('mouse-') || name.startsWith('wheel-');

/** Mouse com o botão usado preenchido */
function MouseIcon({ name }: { name: MouseIconName }) {
  const part = MOUSE_PART[name];
  const arrow = MOUSE_ARROW[name];
  // Com seta ao lado, o mouse vai para o lado oposto
  const shift = !arrow ? 0 : name === 'mouse-back' ? 3.5 : -4.5;
  return (
    <svg
      className="kv-icon kv-icon-mouse"
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform={`translate(${shift} 0)`}>
        {part === 'left' && <path d="M12 2a6.5 6.5 0 0 0-6.5 6.5v2H12z" fill="currentColor" stroke="none" />}
        {part === 'right' && <path d="M12 2a6.5 6.5 0 0 1 6.5 6.5v2H12z" fill="currentColor" stroke="none" />}
        <rect x="5.5" y="2" width="13" height="20" rx="6.5" />
        <path d="M5.5 10.5h13" />
        {part === 'wheel' ? (
          <>
            <path d="M12 2v1.6M12 9v1.5" />
            <rect x="10.4" y="3.8" width="3.2" height="5" rx="1.6" fill="currentColor" stroke="none" />
          </>
        ) : (
          <path d="M12 2v8.5" />
        )}
      </g>
      {arrow && <path d={arrow} strokeWidth="2.1" />}
    </svg>
  );
}

export function KeyIcon({ name }: { name: KeyIconName }) {
  if (isMouse(name)) return <MouseIcon name={name} />;
  if (name === 'win') {
    return (
      <svg className="kv-icon" viewBox="0 0 24 24" aria-hidden fill="currentColor">
        <rect x="3.5" y="3.5" width="7.6" height="7.6" rx="1" />
        <rect x="12.9" y="3.5" width="7.6" height="7.6" rx="1" />
        <rect x="3.5" y="12.9" width="7.6" height="7.6" rx="1" />
        <rect x="12.9" y="12.9" width="7.6" height="7.6" rx="1" />
      </svg>
    );
  }
  return (
    <svg
      className="kv-icon"
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
