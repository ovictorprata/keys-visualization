import type { ReactNode } from 'react';
import { useI18n } from '../../shared/i18n';
import './sidebar.css';

/** Marca do app: tecla clara com um V e sombra só embaixo (mesmo desenho do ícone) */
function AppMark() {
  return (
    <svg className="brand-mark" viewBox="96 76 832 872" aria-hidden>
      <rect x="104" y="164" width="816" height="776" rx="180" fill="#A9B1BF" />
      <rect x="104" y="84" width="816" height="776" rx="180" fill="#FFFFFF" stroke="#D2D7E0" strokeWidth="16" />
      <path
        d="M362 318 512 646 662 318"
        fill="none"
        stroke="#2A2F3A"
        strokeWidth="104"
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
        <span className="status-dot" aria-hidden />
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
