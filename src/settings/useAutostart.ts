import { disable, enable, isEnabled } from '@tauri-apps/plugin-autostart';
import { useCallback, useEffect, useState } from 'react';
import { isTauri } from '../shared/api';

export function useAutostart() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (isTauri) isEnabled().then(setEnabled).catch(() => setEnabled(false));
  }, []);

  const set = useCallback(async (value: boolean) => {
    setEnabled(value);
    try {
      await (value ? enable() : disable());
    } catch {
      setEnabled(!value);
    }
  }, []);

  return { available: isTauri, enabled, set };
}
