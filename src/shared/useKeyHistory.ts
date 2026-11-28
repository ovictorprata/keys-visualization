import { useCallback, useEffect, useRef, useState } from 'react';
import { onInput, type InputEvent, type MouseButton } from './api';
import { compareModifiers, isModifier, isSpecial, modifierGroup } from './keys';
import type { Settings } from './settings';

export interface Token {
  id: string;
  label?: string | null;
}

export interface Combo {
  key: number;
  tokens: Token[];
  count: number;
  updatedAt: number;
  /** Só modificadores pressionados, esperando a próxima tecla */
  pending: boolean;
  leaving: boolean;
  leftAt: number;
}

export interface Ripple {
  key: number;
  x: number;
  y: number;
  button: MouseButton;
}

const EXIT_MS = 240;
const RIPPLE_MS = 650;
/** Se a tecla "solta" se perder (ex.: Win+L), o modificador não fica preso para sempre */
const STALE_KEY_MS = 8000;

const sameTokens = (a: Token[], b: Token[]) => a.length === b.length && a.every((t, i) => t.id === b[i].id);

/**
 * Transforma os eventos brutos de teclado/mouse no histórico de combinações
 * que aparece na tela (com contador para repetições e saída animada).
 */
export function useKeyHistory(settings: Settings | null) {
  const [combos, setCombos] = useState<Combo[]>([]);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const cfg = useRef(settings);
  cfg.current = settings;
  const pressed = useRef(new Map<string, { token: Token; at: number }>());
  const list = useRef<Combo[]>([]);
  const seq = useRef(0);

  const render = () => setCombos([...list.current]);
  const lastActive = () => [...list.current].reverse().find((c) => !c.leaving);
  const currentModifiers = () =>
    [...pressed.current.values()]
      .map((p) => p.token)
      .filter((t) => isModifier(t.id))
      .sort((a, b) => compareModifiers(a.id, b.id));

  const push = useCallback((tokens: Token[], pending: boolean) => {
    const s = cfg.current;
    if (!s) return;
    const now = performance.now();
    const last = lastActive();

    if (last?.pending) {
      Object.assign(last, { tokens, pending, updatedAt: now, count: 1 });
    } else if (!pending && last && sameTokens(last.tokens, tokens) && now - last.updatedAt < s.lingerMs) {
      last.count += 1;
      last.updatedAt = now;
      list.current = list.current.map((c) => (c === last ? { ...c } : c));
    } else {
      list.current.push({ key: ++seq.current, tokens, count: 1, updatedAt: now, pending, leaving: false, leftAt: 0 });
      const active = list.current.filter((c) => !c.leaving);
      active.slice(0, Math.max(0, active.length - s.historyMax)).forEach((c) => {
        c.leaving = true;
        c.leftAt = now;
      });
    }
    render();
  }, []);

  const handle = useCallback(
    (ev: InputEvent) => {
      const s = cfg.current;
      if (!s) return;
      const now = performance.now();

      if (ev.type === 'key') {
        const token: Token = { id: ev.id, label: ev.label };
        if (!ev.down) {
          pressed.current.delete(ev.id);
          const last = lastActive();
          if (isModifier(ev.id) && last?.pending) {
            last.pending = false;
            last.updatedAt = now;
          }
          return;
        }

        const repeat = pressed.current.has(ev.id);
        pressed.current.set(ev.id, { token, at: now });
        if (repeat) {
          const last = lastActive();
          if (last?.tokens.some((t) => t.id === ev.id)) last.updatedAt = now;
          return;
        }

        if (isModifier(ev.id)) {
          if (s.mode === 'all') push(currentModifiers(), true);
          return;
        }

        const mods = currentModifiers();
        const show =
          s.mode === 'all' ||
          mods.some((m) => modifierGroup(m.id) !== 'shift') ||
          (s.showSpecialKeys && isSpecial(ev.id));
        if (show) push([...mods, token], false);
        return;
      }

      if (!s.showMouse) return;

      if (ev.type === 'mouse') {
        if (!ev.down) return;
        if (ev.x != null && ev.y != null) {
          const ripple = { key: ++seq.current, x: ev.x, y: ev.y, button: ev.button };
          setRipples((r) => [...r, ripple]);
          window.setTimeout(() => setRipples((r) => r.filter((x) => x !== ripple)), RIPPLE_MS);
        }
        const mods = currentModifiers();
        if (mods.length) push([...mods, { id: `Mouse:${ev.button}` }], false);
        return;
      }

      const mods = currentModifiers();
      if (!mods.length) return;
      const dir =
        ev.deltaY !== 0 ? (ev.deltaY > 0 ? 'up' : 'down') : ev.deltaX > 0 ? 'right' : 'left';
      push([...mods, { id: `Wheel:${dir}` }], false);
    },
    [push],
  );

  useEffect(() => onInput(handle), [handle]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const s = cfg.current;
      if (!s) return;
      const now = performance.now();
      let changed = false;

      for (const [id, p] of pressed.current) {
        if (now - p.at > STALE_KEY_MS) pressed.current.delete(id);
      }
      for (const c of list.current) {
        const held = c.tokens.every((t) => pressed.current.has(t.id));
        if (!c.leaving && !held && now - c.updatedAt > s.lingerMs) {
          c.leaving = true;
          c.leftAt = now;
          changed = true;
        }
      }
      const before = list.current.length;
      list.current = list.current.filter((c) => !c.leaving || now - c.leftAt < EXIT_MS);
      if (changed || before !== list.current.length) render();
    }, 100);
    return () => window.clearInterval(timer);
  }, []);

  const clear = useCallback(() => {
    pressed.current.clear();
    list.current = [];
    setCombos([]);
    setRipples([]);
  }, []);

  return { combos, ripples, clear };
}
