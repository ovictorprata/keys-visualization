import { invoke } from '@tauri-apps/api/core';
import { listen, type UnlistenFn } from '@tauri-apps/api/event';
import { DEFAULT_SETTINGS, normalizeSettings, type Settings } from './settings';

/**
 * Ponte entre o React e o backend em Rust.
 * Fora do Tauri (npm run dev no navegador) cai num modo de simulação,
 * útil para trabalhar no visual sem compilar o app.
 */

export type MouseButton = 'left' | 'right' | 'middle' | 'back' | 'forward';

export type InputEvent =
  | { type: 'key'; down: boolean; id: string; label?: string | null }
  | { type: 'mouse'; down: boolean; button: MouseButton; x?: number | null; y?: number | null }
  | { type: 'wheel'; deltaX: number; deltaY: number };

export interface MonitorInfo {
  id: string;
  name: string;
  width: number;
  height: number;
  x: number;
  y: number;
  scale: number;
  primary: boolean;
}

export type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] };

export const isTauri = typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;

/* ---------- modo navegador (simulação) ---------- */

const STORAGE_KEY = 'kv-settings';
const channel = !isTauri && typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('kv') : null;
const localHandlers = new Map<string, Set<(payload: unknown) => void>>();

function localEmit(event: string, payload: unknown) {
  localHandlers.get(event)?.forEach((h) => h(payload));
  channel?.postMessage({ event, payload });
}
channel?.addEventListener('message', (e: MessageEvent<{ event: string; payload: unknown }>) => {
  localHandlers.get(e.data.event)?.forEach((h) => h(e.data.payload));
});

function localListen<T>(event: string, cb: (payload: T) => void): UnlistenFn {
  const set = localHandlers.get(event) ?? new Set();
  const handler = cb as (p: unknown) => void;
  set.add(handler);
  localHandlers.set(event, set);
  return () => set.delete(handler);
}

function deepMerge(target: Record<string, unknown>, patch: Record<string, unknown>) {
  for (const [k, v] of Object.entries(patch)) {
    const cur = target[k];
    if (v && typeof v === 'object' && !Array.isArray(v) && cur && typeof cur === 'object') {
      deepMerge(cur as Record<string, unknown>, v as Record<string, unknown>);
    } else {
      target[k] = v;
    }
  }
}

if (!isTauri && typeof window !== 'undefined') {
  // Simula a captura global usando os eventos da própria página
  const toEvent = (e: KeyboardEvent, down: boolean): InputEvent => ({
    type: 'key',
    down,
    id: e.code,
    label: e.key.length === 1 ? e.key.toUpperCase() : null,
  });
  window.addEventListener('keydown', (e) => localEmit('input', toEvent(e, true)));
  window.addEventListener('keyup', (e) => localEmit('input', toEvent(e, false)));
}

/* ---------- API pública ---------- */

function subscribe<T>(event: string, cb: (payload: T) => void): () => void {
  if (!isTauri) return localListen(event, cb);
  let unlisten: UnlistenFn | null = null;
  let cancelled = false;
  listen<T>(event, (e) => cb(e.payload)).then((fn) => {
    if (cancelled) fn();
    else unlisten = fn;
  });
  return () => {
    cancelled = true;
    unlisten?.();
  };
}

export async function getSettings(): Promise<Settings> {
  if (!isTauri) {
    try {
      return normalizeSettings(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}'));
    } catch {
      return DEFAULT_SETTINGS;
    }
  }
  return normalizeSettings(await invoke('get_settings'));
}

export async function updateSettings(patch: DeepPartial<Settings>): Promise<Settings> {
  if (!isTauri) {
    const current = await getSettings();
    deepMerge(current as unknown as Record<string, unknown>, patch as Record<string, unknown>);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    localEmit('settings-changed', current);
    return current;
  }
  return normalizeSettings(await invoke('update_settings', { patch }));
}

export async function replaceSettings(value: Settings): Promise<Settings> {
  if (!isTauri) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    localEmit('settings-changed', value);
    return value;
  }
  return normalizeSettings(await invoke('replace_settings', { value }));
}

export async function listMonitors(): Promise<MonitorInfo[]> {
  if (!isTauri) {
    return [{ id: 'local', name: 'Tela', width: 1920, height: 1080, x: 0, y: 0, scale: 1, primary: true }];
  }
  return invoke('list_monitors');
}

export async function setOverlayEdit(active: boolean): Promise<void> {
  if (!isTauri) return localEmit('overlay-edit', active);
  await invoke('set_overlay_edit', { active });
}

export async function setPaused(paused: boolean): Promise<void> {
  if (!isTauri) return localEmit('paused-changed', paused);
  await invoke('set_paused', { paused });
}

export async function setUiLanguage(lang: string): Promise<void> {
  if (isTauri) await invoke('set_ui_language', { lang });
}

export async function getPaused(): Promise<boolean> {
  return isTauri ? invoke('get_paused') : false;
}

export const onSettingsChanged = (cb: (s: Settings) => void) =>
  subscribe<unknown>('settings-changed', (raw) => cb(normalizeSettings(raw)));
export const onInput = (cb: (e: InputEvent) => void) => subscribe<InputEvent>('input', cb);
export const onOverlayEdit = (cb: (active: boolean) => void) => subscribe<boolean>('overlay-edit', cb);
export const onPausedChanged = (cb: (paused: boolean) => void) => subscribe<boolean>('paused-changed', cb);
