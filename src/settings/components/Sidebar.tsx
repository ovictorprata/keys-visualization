import type { ReactNode } from 'react';
import { useI18n } from '../../shared/i18n';
import './sidebar.css';

/** Marca do app: uma tecla clara em relevo (mesmo desenho do ícone) */
function AppMark() {
  return (
    <svg className="brand-mark" viewBox="40 40 944 944" aria-hidden>
      <rect x="40" y="40" width="944" height="944" rx="220" fill="var(--primary)" />
      <rect x="200" y="226" width="624" height="640" rx="130" fill="#AEB8CC" />
      <rect x="200" y="210" width="624" height="610" rx="130" fill="#D5DBE6" />
      <rect x="270" y="250" width="484" height="460" rx="90" fill="#FFFFFF" />
      <rect x="452" y="600" width="120" height="28" rx="14" fill="#9AA6BC" />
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
