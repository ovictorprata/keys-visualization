import { useCallback, useEffect, useRef, useState } from 'react';
import { onInput, type InputEvent, type MouseButton } from './api';
import { compareModifiers, isModifier, isSoloKey, modifierGroup } from './keys';
import type { Settings } from './settings';

export interface Token {
  id: string;
  label?: string | null;
  /** Quantas vezes a tecla foi repetida seguida (vira a bolinha no canto) */
  count: number;
}

export interface Combo {
  key: number;
  tokens: Token[];
  updatedAt: number;
  /** Só modificadores pressionados, esperando a próxima tecla */
  pending: boolean;
  /** Os modificadores seguem pressionados desde que a combinação começou */
  open: boolean;
  leaving: boolean;
  leftAt: number;
}

export interface Ripple {
  key: number;
  x: number;
  y: number;
  button: MouseButton;
}

const EXIT_MS = 400;
const RIPPLE_MS = 700;
const MAX_CHORD_KEYS = 6;
const MAX_TYPED_KEYS = 10;
/** Se a tecla "solta" se perder (ex.: Win+L), o modificador não fica preso para sempre */
const STALE_KEY_MS = 8000;

const modifierIds = (c: Combo) => c.tokens.filter((t) => isModifier(t.id)).map((t) => t.id);
const regularTokens = (c: Combo) => c.tokens.filter((t) => !isModifier(t.id));
const sameIds = (a: string[], b: string[]) => a.length === b.length && a.every((id, i) => id === b[i]);
/** Letras e números digitados em sequência formam palavras: não viram contador */
const isTypedChar = (id: string) => /^(Key|Digit|Numpad\d|Vk)/.test(id);

/**
 * Transforma os eventos brutos de teclado/mouse no histórico que aparece na tela.
 * Com Ctrl pressionado, K e depois E viram uma combinação só (Ctrl K E);
 * repetir a mesma tecla aumenta o contador dela.
 */
export function useKeyHistory(settings: Settings | null) {
  const [combos, setCombos] = useState<Combo[]>([]);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const cfg = useRef(settings);
  cfg.current = settings;
  const pressed = useRef(new Map<string, { token: Token; at: number }>());
  const list = useRef<Combo[]>([]);
  const seq = useRef(0);

  const render = () => setCombos(list.current.map((c) => ({ ...c, tokens: c.tokens.map((t) => ({ ...t })) })));
  const lastActive = () => [...list.current].reverse().find((c) => !c.leaving);
  const currentModifiers = () =>
    [...pressed.current.values()]
      .map((p) => ({ ...p.token, count: 1 }))
      .filter((t) => isModifier(t.id))
      .sort((a, b) => compareModifiers(a.id, b.id));

  const add = useCallback((tokens: Token[], pending: boolean, now: number) => {
    const s = cfg.current!;
    list.current.push({
      key: ++seq.current,
      tokens,
      updatedAt: now,
      pending,
      open: tokens.some((t) => isModifier(t.id)),
      leaving: false,
      leftAt: 0,
    });
    const active = list.current.filter((c) => !c.leaving);
    active.slice(0, Math.max(0, active.length - s.historyMax)).forEach((c) => {
      c.leaving = true;
      c.leftAt = now;
    });
  }, []);

  /** Uma tecla comum (ou clique/rolagem) pressionada junto com os modificadores atuais */
  const press = useCallback(
    (token: Token, mods: Token[]) => {
      const s = cfg.current!;
      const now = performance.now();
      const last = lastActive();
      const modIds = mods.map((m) => m.id);

      if (last?.pending) {
        Object.assign(last, { tokens: [...mods, token], pending: false, open: mods.length > 0, updatedAt: now });
      } else if (last && sameIds(modifierIds(last), modIds)) {
        const keys = regularTokens(last);
        const tail = keys[keys.length - 1];
        const recent = now - last.updatedAt < s.lingerMs;
        const chord = mods.length > 0 && last.open;
        const typing = mods.length === 0 && s.mode === 'all' && recent;

        // Mesma tecla de novo: dentro do mesmo Ctrl segurado, ou repetindo a combinação inteira
        const repeatsCombo = recent && keys.length === 1 && (mods.length > 0 || !isTypedChar(token.id));
        if (tail?.id === token.id && (chord || repeatsCombo)) {
          tail.count += 1;
          last.updatedAt = now;
        } else if ((chord && keys.length < MAX_CHORD_KEYS) || (typing && keys.length < MAX_TYPED_KEYS)) {
          last.tokens.push(token);
          last.updatedAt = now;
        } else {
          add([...mods, token], false, now);
        }
      } else {
        add([...mods, token], false, now);
      }
      render();
    },
    [add],
  );

  const handle = useCallback(
    (ev: InputEvent) => {
      const s = cfg.current;
      if (!s) return;
      const now = performance.now();

      if (ev.type === 'key') {
        const token: Token = { id: ev.id, label: ev.label, count: 1 };

        if (!ev.down) {
          pressed.current.delete(ev.id);
          if (isModifier(ev.id)) {
            const last = lastActive();
            if (last?.pending) {
              last.pending = false;
              last.updatedAt = now;
            }
            list.current.forEach((c) => (c.open = false));
          }
          return;
        }

        const repeat = pressed.current.has(ev.id);
        pressed.current.set(ev.id, { token, at: now });
        if (repeat) {
          // Tecla segurada: mantém a combinação na tela
          const last = lastActive();
          if (last?.tokens.some((t) => t.id === ev.id)) last.updatedAt = now;
          return;
        }

        if (isModifier(ev.id)) {
          if (s.mode !== 'all') return;
          const last = lastActive();
          if (last?.pending) {
            last.tokens = currentModifiers();
            last.updatedAt = now;
          } else {
            add(currentModifiers(), true, now);
          }
          render();
          return;
        }

        const mods = currentModifiers();
        const show =
          s.mode === 'all' ||
          mods.some((m) => modifierGroup(m.id) !== 'shift') ||
          isSoloKey(ev.id, s.soloKeys);
        if (show) press(token, mods);
        return;
      }

      if (ev.type === 'mouse') {
        if (!ev.down) return;
        if (s.showClicks && ev.x != null && ev.y != null) {
          // O backend manda px físicos; a página trabalha em px da escala da tela
          const dpr = window.devicePixelRatio || 1;
          const ripple = { key: ++seq.current, x: ev.x / dpr, y: ev.y / dpr, button: ev.button };
          setRipples((r) => [...r, ripple]);
          window.setTimeout(() => setRipples((r) => r.filter((x) => x !== ripple)), RIPPLE_MS);
        }
        const mods = currentModifiers();
        if (s.mouseCombos && mods.length) press({ id: `Mouse:${ev.button}`, count: 1 }, mods);
        return;
      }

      const mods = currentModifiers();
      if (!s.mouseCombos || !mods.length) return;
      const dir = ev.deltaY !== 0 ? (ev.deltaY > 0 ? 'up' : 'down') : ev.deltaX > 0 ? 'right' : 'left';
      press({ id: `Wheel:${dir}`, count: 1 }, mods);
    },
    [add, press],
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
        // Enquanto os modificadores da combinação seguem pressionados, ela fica
        const held = (c.open || c.pending) && modifierIds(c).every((id) => pressed.current.has(id));
        if (!c.leaving && !held && now - c.updatedAt > s.lingerMs) {
          c.leaving = true;
          c.leftAt = now;
          changed = true;
        }
      }
      const exitMs = Math.max(EXIT_MS, s.animationMs + 60);
      const before = list.current.length;
      list.current = list.current.filter((c) => !c.leaving || now - c.leftAt < exitMs);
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
