import type { ReactNode } from 'react';
import { useI18n } from '../../shared/i18n';
import './sidebar.css';

/** Marca do app: tecla Enter clara em relevo (mesmo desenho do ícone) */
function AppMark() {
  return (
    <svg className="brand-mark" viewBox="20 20 984 984" aria-hidden>
      <rect x="36" y="150" width="952" height="838" rx="180" fill="#8F99AA" />
      <rect x="36" y="36" width="952" height="844" rx="180" fill="#FFFFFF" stroke="#C3CAD5" strokeWidth="22" />
      <path
        transform="translate(71 46) scale(36)"
        d="M19.5 4.5v7a2.5 2.5 0 0 1-2.5 2.5H5M9.5 9.5 5 14l4.5 4.5"
        fill="none"
        stroke="#2A2F3A"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
  const { t } = useI18n();
  return (
    <nav className="sidebar" aria-label={t('nav.sections')}>
      <div className="sidebar-brand">
        <AppMark />
        <div>
          <strong>Keys Visualization</strong>
          <span>{t('app.version', { v: __APP_VERSION__ })}</span>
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
        <span className="status-text">{t(paused ? 'status.paused' : 'status.showing')}</span>
        <input
          type="checkbox"
          role="switch"
          className="switch"
          checked={!paused}
          onChange={(e) => onPausedChange(!e.target.checked)}
          aria-label={t('status.toggle')}
        />
      </label>
    </nav>
  );
}
