import { LANG_CODES, type LanguageSetting } from './i18n/languages';
import type { MessageKey } from './i18n/messages/en';

export type DisplayMode = 'shortcuts' | 'all';
export type KeyStyle = 'raised' | 'flat';
export type KeyboardLayout = 'auto' | 'abnt2' | 'us';
export type Animation = 'pop' | 'slide' | 'fade' | 'none';
export type TextCase = 'upper' | 'title' | 'lower';
/** Como mostrar teclas que têm símbolo (Shift, Enter, Win...) */
export type KeyLabel = 'symbol' | 'name' | 'both';
/** Cor do mouse pequeno que indica o botão clicado */
export type GlyphTheme = 'dark' | 'light';
export type AlignX = 'left' | 'center' | 'right';
export type AlignY = 'top' | 'middle' | 'bottom';

/**
 * Ponto de ancoragem na tela, em frações (0 a 1) da largura/altura.
 * O alinhamento diz qual canto do bloco de teclas fica preso nesse ponto,
 * para que o bloco cresça para longe da borda mais próxima.
 */
export interface Position {
  x: number;
  y: number;
  alignX: AlignX;
  alignY: AlignY;
}

export interface Settings {
  // Teclas
  mode: DisplayMode;
  soloKeys: string[];
  layout: KeyboardLayout;
  historyMax: number;
  lingerMs: number;
  // Aparência
  keyStyle: KeyStyle;
  keyColor: string;
  keyOpacity: number;
  /** null = automático (contraste com a cor da tecla) */
  textColor: string | null;
  textCase: TextCase;
  keyLabel: KeyLabel;
  size: number;
  radius: number;
  animation: Animation;
  /** Duração da animação de entrada/saída, em ms */
  animationMs: number;
  // Mouse
  showClicks: boolean;
  showClickButton: boolean;
  clickGlyph: GlyphTheme;
  clickColor: string;
  clickSize: number;
  /** Deslocamento do círculo em relação ao ponto do clique, em px */
  clickOffsetX: number;
  clickOffsetY: number;
  mouseCombos: boolean;
  // Posição
  position: Position;
  snap: boolean;
  /** Id do monitor; null = monitor principal */
  monitor: string | null;
  language: LanguageSetting;
}

/** Teclas que podem aparecer sozinhas, sem Ctrl/Alt/Win */
export const SOLO_GROUPS: { id: string; label: string | MessageKey; keys: string[] }[] = [
  { id: 'escape', label: 'Esc', keys: ['Escape'] },
  { id: 'tab', label: 'Tab', keys: ['Tab'] },
  { id: 'enter', label: 'Enter', keys: ['Enter', 'NumpadEnter'] },
  { id: 'backspace', label: 'Backspace', keys: ['Backspace'] },
  { id: 'space', label: 'keyname.space', keys: ['Space'] },
  { id: 'delete', label: 'solo.delete', keys: ['Delete', 'Insert'] },
  { id: 'arrows', label: 'solo.arrows', keys: ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'] },
  { id: 'navigation', label: 'Home, End, PgUp, PgDn', keys: ['Home', 'End', 'PageUp', 'PageDown'] },
  { id: 'function', label: 'solo.function', keys: Array.from({ length: 24 }, (_, i) => `F${i + 1}`) },
  { id: 'print', label: 'Print Screen', keys: ['PrintScreen'] },
];

export const KEY_COLORS = ['#55585F', '#F3F4F6', '#1C1E23', '#3A4458'];
export const TEXT_COLORS = ['#FFFFFF', '#1C1E23', '#F5C518', '#8FB0FF'];
export const CLICK_COLORS = ['#F5C518', '#3D6BF2', '#E5484D', '#12A594', '#FFFFFF', '#1C1E23'];

export const DEFAULT_SETTINGS: Settings = {
  mode: 'shortcuts',
  soloKeys: ['escape', 'tab', 'function', 'print'],
  layout: 'auto',
  historyMax: 3,
  lingerMs: 1800,
  keyStyle: 'raised',
  keyColor: '#55585F',
  keyOpacity: 1,
  textColor: null,
  textCase: 'title',
  keyLabel: 'both',
  size: 22,
  radius: 12,
  animation: 'pop',
  animationMs: 200,
  showClicks: true,
  showClickButton: true,
  clickGlyph: 'dark',
  clickColor: '#F5C518',
  clickSize: 40,
  clickOffsetX: 0,
  clickOffsetY: 0,
  mouseCombos: true,
  position: { x: 0.5, y: 1 - 56 / 1080, alignX: 'center', alignY: 'bottom' },
  snap: true,
  monitor: null,
  language: 'auto',
};

const pick = <T,>(value: unknown, allowed: readonly T[], fallback: T): T =>
  allowed.includes(value as T) ? (value as T) : fallback;

const num = (value: unknown, min: number, max: number, fallback: number) =>
  typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;

const bool = (value: unknown, fallback: boolean) => (typeof value === 'boolean' ? value : fallback);

const color = (value: unknown, fallback: string) =>
  typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value) ? value.toUpperCase() : fallback;

const SOLO_IDS = SOLO_GROUPS.map((g) => g.id);

/** Garante que o JSON salvo (talvez de uma versão antiga) vire um Settings válido. */
export function normalizeSettings(raw: unknown): Settings {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const p = (r.position && typeof r.position === 'object' ? r.position : {}) as Record<string, unknown>;
  const d = DEFAULT_SETTINGS;

  return {
    mode: pick(r.mode, ['shortcuts', 'all'] as const, d.mode),
    soloKeys: Array.isArray(r.soloKeys)
      ? r.soloKeys.filter((k): k is string => typeof k === 'string' && SOLO_IDS.includes(k))
      : d.soloKeys,
    layout: pick(r.layout, ['auto', 'abnt2', 'us'] as const, d.layout),
    historyMax: Math.round(num(r.historyMax, 1, 5, d.historyMax)),
    lingerMs: num(r.lingerMs, 500, 6000, d.lingerMs),
    keyStyle: pick(r.keyStyle, ['raised', 'flat'] as const, d.keyStyle),
    keyColor: color(r.keyColor, d.keyColor),
    keyOpacity: num(r.keyOpacity, 0.3, 1, d.keyOpacity),
    textColor: r.textColor === null ? null : color(r.textColor, '') || null,
    textCase: pick(r.textCase, ['upper', 'title', 'lower'] as const, d.textCase),
    keyLabel: pick(r.keyLabel, ['symbol', 'name', 'both'] as const, r.symbols === false ? 'name' : d.keyLabel),
    size: num(r.size, 12, 60, d.size),
    radius: num(r.radius, 0, 24, d.radius),
    animation: pick(r.animation, ['pop', 'slide', 'fade', 'none'] as const, d.animation),
    animationMs: num(r.animationMs, 80, 1000, d.animationMs),
    showClicks: bool(r.showClicks, d.showClicks),
    showClickButton: bool(r.showClickButton, d.showClickButton),
    clickGlyph: pick(r.clickGlyph, ['dark', 'light'] as const, d.clickGlyph),
    clickColor: color(r.clickColor, d.clickColor),
    clickSize: num(r.clickSize, 20, 90, d.clickSize),
    clickOffsetX: num(r.clickOffsetX, -80, 80, d.clickOffsetX),
    clickOffsetY: num(r.clickOffsetY, -80, 80, d.clickOffsetY),
    mouseCombos: bool(r.mouseCombos, d.mouseCombos),
    position: {
      x: num(p.x, 0, 1, d.position.x),
      y: num(p.y, 0, 1, d.position.y),
      alignX: pick(p.alignX, ['left', 'center', 'right'] as const, d.position.alignX),
      alignY: pick(p.alignY, ['top', 'middle', 'bottom'] as const, d.position.alignY),
    },
    snap: bool(r.snap, d.snap),
    monitor: typeof r.monitor === 'string' ? r.monitor : null,
    language: pick(r.language, ['auto', ...LANG_CODES] as const, d.language),
  };
}
