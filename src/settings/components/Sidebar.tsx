import type { ReactNode } from 'react';
import './sidebar.css';

/** Marca do app: uma tecla com a seta do Shift (mesmo desenho do ícone) */
function AppMark() {
  return (
    <svg className="brand-mark" viewBox="96 64 832 896" aria-hidden>
      <rect x="96" y="120" width="832" height="840" rx="200" fill="color-mix(in srgb, var(--primary) 70%, #000)" />
      <rect x="96" y="64" width="832" height="800" rx="200" fill="var(--primary)" />
      <path d="M512 262 292 494h120v170h200V494h120z" fill="none" stroke="#fff" strokeWidth="56" strokeLinejoin="round" />
    </svg>
  );
}

export interface NavItem<T extends string> {
  id: T;
  label: string;
  icon: ReactNode;
}

interface Props<T extends string> {
  items: NavItem<T>[];
  active: T;
  onSelect: (id: T) => void;
  paused: boolean;
  onPausedChange: (paused: boolean) => void;
}

export function Sidebar<T extends string>({ items, active, onSelect, paused, onPausedChange }: Props<T>) {
  return (
    <nav className="sidebar" aria-label="Seções">
      <div className="sidebar-brand">
        <AppMark />
        <div>
          <strong>Keys Visualization</strong>
          <span>versão {__APP_VERSION__}</span>
        </div>
      </div>

      <ul className="sidebar-nav">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className="nav-item"
              aria-current={item.id === active ? 'page' : undefined}
              onClick={() => onSelect(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          </li>
        ))}
      </ul>

      <label className="sidebar-status" data-paused={paused || undefined}>
        <span className="status-dot" aria-hidden />
        <span className="status-text">{paused ? 'Pausado' : 'Mostrando teclas'}</span>
        <input
          type="checkbox"
          role="switch"
          className="switch"
          checked={!paused}
          onChange={(e) => onPausedChange(!e.target.checked)}
          aria-label="Mostrar teclas na tela"
        />
      </label>
    </nav>
  );
}
