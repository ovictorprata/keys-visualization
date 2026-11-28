import type { ReactNode } from 'react';
import './sidebar.css';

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
        <span className="brand-mark" aria-hidden>
          K
        </span>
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
