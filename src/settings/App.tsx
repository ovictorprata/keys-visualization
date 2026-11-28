import { useState } from 'react';
import { replaceSettings, type MonitorInfo } from '../shared/api';
import { I18nProvider, useI18n } from '../shared/i18n';
import type { MessageKey } from '../shared/i18n/messages/en';
import { DEFAULT_SETTINGS } from '../shared/settings';
import { useKeyHistory } from '../shared/useKeyHistory';
import { useSettings } from '../shared/useSettings';
import { IconAppearance, IconGeneral, IconKeys, IconMouse, IconPosition } from './components/icons';
import { Sidebar, type NavItem } from './components/Sidebar';
import { AppearancePage } from './pages/AppearancePage';
import { GeneralPage } from './pages/GeneralPage';
import { KeysPage } from './pages/KeysPage';
import { MousePage } from './pages/MousePage';
import { PositionPage } from './pages/PositionPage';
import { useMonitors, usePaused } from './useAppState';

type PageId = 'position' | 'keys' | 'appearance' | 'mouse' | 'general';

const NAV: (Omit<NavItem<PageId>, 'label'> & { label: MessageKey })[] = [
  { id: 'position', label: 'nav.position', icon: <IconPosition /> },
  { id: 'keys', label: 'nav.keys', icon: <IconKeys /> },
  { id: 'appearance', label: 'nav.appearance', icon: <IconAppearance /> },
  { id: 'mouse', label: 'nav.mouse', icon: <IconMouse /> },
  { id: 'general', label: 'nav.general', icon: <IconGeneral /> },
];

const FALLBACK_MONITOR: MonitorInfo = {
  id: 'default',
  name: 'Tela',
  width: 1920,
  height: 1080,
  x: 0,
  y: 0,
  scale: 1,
  primary: true,
};

function pickMonitor(monitors: MonitorInfo[], id: string | null) {
  return monitors.find((m) => m.id === id) ?? monitors.find((m) => m.primary) ?? monitors[0] ?? FALLBACK_MONITOR;
}

export function App() {
  const [settings, update, setLocal] = useSettings();
  if (!settings) return null;
  return (
    <I18nProvider setting={settings.language}>
      <SettingsWindow settings={settings} update={update} setLocal={setLocal} />
    </I18nProvider>
  );
}

type SettingsState = ReturnType<typeof useSettings>;

interface WindowProps {
  settings: NonNullable<SettingsState[0]>;
  update: SettingsState[1];
  setLocal: SettingsState[2];
}

function SettingsWindow({ settings, update, setLocal }: WindowProps) {
  const { t } = useI18n();
  const monitors = useMonitors();
  const [paused, setPaused] = usePaused();
  const { combos } = useKeyHistory(settings);
  const [page, setPage] = useState<PageId>('position');
  const nav = NAV.map((item) => ({ ...item, label: t(item.label) }));

  const reset = async () =>
    setLocal(await replaceSettings({ ...DEFAULT_SETTINGS, monitor: settings.monitor, language: settings.language }));
  const common = { settings, onChange: update };

  return (
    <div className="app">
      <Sidebar items={nav} active={page} onSelect={setPage} paused={paused} onPausedChange={setPaused} />
      <main className="content">
        {page === 'position' && (
          <PositionPage
            {...common}
            combos={combos}
            monitors={monitors}
            monitor={pickMonitor(monitors, settings.monitor)}
          />
        )}
        {page === 'keys' && <KeysPage {...common} />}
        {page === 'appearance' && <AppearancePage {...common} combos={combos} />}
        {page === 'mouse' && <MousePage {...common} />}
        {page === 'general' && <GeneralPage {...common} onReset={reset} />}
      </main>
    </div>
  );
}
