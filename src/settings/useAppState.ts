import { useCallback, useEffect, useState } from 'react';
import { getPaused, listMonitors, onPausedChanged, setPaused, type MonitorInfo } from '../shared/api';

export function useMonitors() {
  const [monitors, setMonitors] = useState<MonitorInfo[]>([]);
  useEffect(() => {
    const refresh = () => listMonitors().then(setMonitors).catch(() => setMonitors([]));
    refresh();
    window.addEventListener('focus', refresh);
    return () => window.removeEventListener('focus', refresh);
  }, []);
  return monitors;
}

export function usePaused() {
  const [paused, setLocal] = useState(false);
  useEffect(() => {
    getPaused().then(setLocal);
    return onPausedChanged(setLocal);
  }, []);
  const change = useCallback((value: boolean) => {
    setLocal(value);
    setPaused(value);
  }, []);
  return [paused, change] as const;
}
