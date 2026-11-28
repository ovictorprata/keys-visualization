import { replaceSettings, type MonitorInfo } from '../shared/api';
import { DEFAULT_SETTINGS, type Settings } from '../shared/settings';
import { useKeyHistory } from '../shared/useKeyHistory';
import { useSettings } from '../shared/useSettings';
import { Header } from './components/Header';
import { Stage } from './components/Stage';
import { DisplaySection } from './sections/DisplaySection';
import { GeneralSection } from './sections/GeneralSection';
import { StyleSection } from './sections/StyleSection';
import { useMonitors, usePaused } from './useAppState';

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

  if (!settings) return null;

  const change = (patch: Partial<Settings>) => update(patch);
  const reset = async () => setLocal(await replaceSettings({ ...DEFAULT_SETTINGS, monitor: settings.monitor }));

  return (
    <div className="app">
      <Header paused={paused} onPausedChange={setPaused} />
      <main className="layout">
        <Stage
          settings={settings}
          combos={combos}
          monitor={pickMonitor(monitors, settings.monitor)}
          onPosition={(position) => update({ position })}
        />
        <aside className="panel" aria-label="Configurações">
          <DisplaySection settings={settings} onChange={change} />
          <StyleSection settings={settings} onChange={change} />
          <GeneralSection settings={settings} monitors={monitors} onChange={change} onReset={reset} />
        </aside>
      </main>
    </div>
  );
}
