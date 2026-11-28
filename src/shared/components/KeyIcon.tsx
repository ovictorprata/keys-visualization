import type { KeyIconName } from '../keys';

/** Ícones desenhados para as teclas: mesmo tamanho e traço em qualquer sistema */
const PATHS: Record<Exclude<KeyIconName, 'win'>, string> = {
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

export function KeyIcon({ name }: { name: KeyIconName }) {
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
