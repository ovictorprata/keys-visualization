import type { ReactNode } from 'react';
import './sidebar.css';

/** Marca do app: uma tela com as teclas posicionadas embaixo (mesmo desenho do ícone) */
function AppMark() {
  return (
    <svg className="brand-mark" viewBox="40 40 944 944" aria-hidden>
      <rect x="40" y="40" width="944" height="944" rx="220" fill="var(--primary)" />
      <rect x="196" y="236" width="632" height="468" rx="64" fill="none" stroke="#fff" strokeWidth="52" />
      <rect x="462" y="704" width="100" height="74" fill="#fff" />
      <rect x="356" y="770" width="312" height="52" rx="26" fill="#fff" />
      <rect x="322" y="534" width="156" height="96" rx="24" fill="#fff" />
      <rect x="502" y="534" width="96" height="96" rx="24" fill="#fff" />
      <rect x="622" y="534" width="80" height="96" rx="24" fill="#fff" opacity="0.55" />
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
