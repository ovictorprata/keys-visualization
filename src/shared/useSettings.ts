import { useCallback, useEffect, useRef, useState } from 'react';
import { getSettings, onSettingsChanged, updateSettings, type DeepPartial } from './api';
import type { Settings } from './settings';

type Obj = Record<string, unknown>;

function merged<T>(base: T, patch: DeepPartial<T>): T {
  const out: Obj = { ...(base as Obj) };
  for (const [k, v] of Object.entries(patch as Obj)) {
    out[k] = v && typeof v === 'object' && !Array.isArray(v) ? merged(out[k] as Obj, v as Obj) : v;
  }
  return out as T;
}

/**
 * Configurações compartilhadas entre as janelas.
 * A mudança aparece na hora nesta janela e é enviada ao backend com um pequeno
 * atraso (sliders disparam muitas mudanças seguidas).
 */
export function useSettings(delay = 60) {
  const [settings, setSettings] = useState<Settings | null>(null);
  const pending = useRef<DeepPartial<Settings> | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    getSettings().then(setSettings);
    return onSettingsChanged((s) => {
      // Enquanto há mudança local não enviada, ela é a versão mais nova
      if (!pending.current) setSettings(s);
    });
  }, []);

  const flush = useCallback(() => {
    const patch = pending.current;
    pending.current = null;
    if (patch) updateSettings(patch);
  }, []);

  const update = useCallback(
    (patch: DeepPartial<Settings>) => {
      setSettings((s) => (s ? merged(s, patch) : s));
      pending.current = pending.current ? merged(pending.current, patch) : patch;
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(flush, delay);
    },
    [delay, flush],
  );

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return [settings, update, setSettings] as const;
}
