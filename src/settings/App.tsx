import { useState } from 'react';
import { replaceSettings, type MonitorInfo } from '../shared/api';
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

const NAV: NavItem<PageId>[] = [
  { id: 'position', label: 'Posição', icon: <IconPosition /> },
  { id: 'keys', label: 'Teclas', icon: <IconKeys /> },
  { id: 'appearance', label: 'Aparência', icon: <IconAppearance /> },
  { id: 'mouse', label: 'Mouse', icon: <IconMouse /> },
  { id: 'general', label: 'Geral', icon: <IconGeneral /> },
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
  const monitors = useMonitors();
  const [paused, setPaused] = usePaused();
  const { combos } = useKeyHistory(settings);
  const [page, setPage] = useState<PageId>('position');

  if (!settings) return null;

  const reset = async () => setLocal(await replaceSettings({ ...DEFAULT_SETTINGS, monitor: settings.monitor }));
  const common = { settings, onChange: update };

  return (
    <div className="app">
      <Sidebar items={NAV} active={page} onSelect={setPage} paused={paused} onPausedChange={setPaused} />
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
        {page === 'general' && <GeneralPage onReset={reset} />}
      </main>
    </div>
  );
}
