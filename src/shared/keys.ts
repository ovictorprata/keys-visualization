import type { Translate } from './i18n';
import type { MessageKey } from './i18n/messages/en';
import { SOLO_GROUPS, type KeyboardLayout } from './settings';

/**
 * Os ids das teclas seguem o padrão do KeyboardEvent.code (KeyA, Digit1, ControlLeft...).
 * Pontuação chega como "VkXX" (código do Windows) e, no modo automático,
 * com o caractere já resolvido pelo layout ativo no sistema.
 */

export type ModifierGroup = 'ctrl' | 'alt' | 'shift' | 'meta';

const MODIFIERS: Record<string, ModifierGroup> = {
  ControlLeft: 'ctrl',
  ControlRight: 'ctrl',
  AltLeft: 'alt',
  AltRight: 'alt',
  ShiftLeft: 'shift',
  ShiftRight: 'shift',
  MetaLeft: 'meta',
  MetaRight: 'meta',
};

const MODIFIER_ORDER: ModifierGroup[] = ['ctrl', 'meta', 'alt', 'shift'];

export const modifierGroup = (id: string): ModifierGroup | undefined => MODIFIERS[id];
export const isModifier = (id: string) => id in MODIFIERS;

export const compareModifiers = (a: string, b: string) =>
  MODIFIER_ORDER.indexOf(MODIFIERS[a]) - MODIFIER_ORDER.indexOf(MODIFIERS[b]);

/** A tecla está num dos grupos que o usuário quer ver mesmo sem Ctrl/Alt/Win? */
export function isSoloKey(id: string, enabledGroups: string[]) {
  return SOLO_GROUPS.some((g) => enabledGroups.includes(g.id) && g.keys.includes(id));
}

/* ---------- Layouts ---------- */

/** Mesma tecla física vinda de origens diferentes (Windows, navegador, macOS/Linux) */
const PHYSICAL: Record<string, string> = {
  Semicolon: 'VkBA', SemiColon: 'VkBA',
  Equal: 'VkBB',
  Comma: 'VkBC',
  Minus: 'VkBD',
  Period: 'VkBE', Dot: 'VkBE',
  Slash: 'VkBF',
  Backquote: 'VkC0', BackQuote: 'VkC0',
  IntlRo: 'VkC1',
  NumpadComma: 'VkC2',
  BracketLeft: 'VkDB', LeftBracket: 'VkDB',
  Backslash: 'VkDC', BackSlash: 'VkDC',
  BracketRight: 'VkDD', RightBracket: 'VkDD',
  Quote: 'VkDE',
  IntlBackslash: 'VkE2',
};

const LAYOUT_CHARS: Record<Exclude<KeyboardLayout, 'auto'>, Record<string, string>> = {
  abnt2: {
    VkBA: 'Ç', VkBB: '=', VkBC: ',', VkBD: '-', VkBE: '.', VkBF: ';', VkC0: "'",
    VkC1: '/', VkC2: '.', VkDB: '´', VkDC: ']', VkDD: '[', VkDE: '~', VkE2: '\\',
  },
  us: {
    VkBA: ';', VkBB: '=', VkBC: ',', VkBD: '-', VkBE: '.', VkBF: '/', VkC0: '`',
    VkC1: '/', VkC2: '.', VkDB: '[', VkDC: '\\', VkDD: ']', VkDE: "'", VkE2: '\\',
  },
};

/* ---------- Rótulos ---------- */

export interface KeyFace {
  /** Nome ou caractere */
  text: string;
  /** Ícone da tecla (Shift, Enter, setas...) */
  icon?: KeyIconName;
  /** Mostrar só o ícone também no modo "Ambos" (mouse: o desenho já diz tudo) */
  iconFirst?: boolean;
  /** Tecla com nome (Shift, Enter) ou de um caractere só (A, 7, ←) */
  kind: 'named' | 'char';
  wide?: boolean;
}

export type MouseIconName =
  | 'mouse-left' | 'mouse-right' | 'mouse-middle' | 'mouse-back' | 'mouse-forward'
  | 'wheel-up' | 'wheel-down' | 'wheel-left' | 'wheel-right';

export type KeyIconName =
  | 'shift' | 'win' | 'enter' | 'backspace' | 'tab' | 'caps' | 'delete'
  | 'up' | 'down' | 'left' | 'right'
  | MouseIconName;

/** text: nome fixo; msg: nome traduzido conforme o idioma */
const NAMED: Record<
  string,
  { text?: string; msg?: MessageKey; icon?: KeyIconName; wide?: boolean; iconFirst?: boolean }
> = {
  ControlLeft: { msg: 'keyname.ctrl' },
  ControlRight: { msg: 'keyname.ctrl' },
  AltLeft: { text: 'Alt' },
  AltRight: { text: 'AltGr' },
  ShiftLeft: { text: 'Shift', icon: 'shift' },
  ShiftRight: { text: 'Shift', icon: 'shift' },
  MetaLeft: { text: 'Win', icon: 'win' },
  MetaRight: { text: 'Win', icon: 'win' },
  Enter: { text: 'Enter', icon: 'enter' },
  NumpadEnter: { text: 'Enter', icon: 'enter' },
  Escape: { text: 'Esc' },
  Backspace: { text: 'Backspace', icon: 'backspace' },
  Tab: { text: 'Tab', icon: 'tab' },
  Space: { msg: 'keyname.space', wide: true },
  Delete: { msg: 'keyname.delete', icon: 'delete' },
  Insert: { msg: 'keyname.insert' },
  Home: { text: 'Home' },
  End: { text: 'End' },
  PageUp: { text: 'PgUp' },
  PageDown: { text: 'PgDn' },
  CapsLock: { text: 'Caps Lock', icon: 'caps' },
  NumLock: { text: 'Num Lock' },
  ScrollLock: { text: 'Scroll Lock' },
  PrintScreen: { text: 'Print Screen' },
  Pause: { text: 'Pause' },
  ContextMenu: { msg: 'keyname.menu' },
  AudioVolumeMute: { msg: 'keyname.mute' },
  AudioVolumeDown: { msg: 'keyname.volumeDown' },
  AudioVolumeUp: { msg: 'keyname.volumeUp' },
  MediaPlayPause: { msg: 'keyname.playPause' },
  MediaTrackNext: { msg: 'keyname.next' },
  MediaTrackPrevious: { msg: 'keyname.previous' },
  MediaStop: { msg: 'keyname.stop' },
  'Mouse:left': { msg: 'keyname.click', icon: 'mouse-left', iconFirst: true },
  'Mouse:right': { msg: 'keyname.rightClick', icon: 'mouse-right', iconFirst: true },
  'Mouse:middle': { msg: 'keyname.middleClick', icon: 'mouse-middle', iconFirst: true },
  'Mouse:back': { msg: 'keyname.back', icon: 'mouse-back', iconFirst: true },
  'Mouse:forward': { msg: 'keyname.forward', icon: 'mouse-forward', iconFirst: true },
  'Wheel:up': { msg: 'keyname.scroll', icon: 'wheel-up', iconFirst: true },
  'Wheel:down': { msg: 'keyname.scroll', icon: 'wheel-down', iconFirst: true },
  'Wheel:left': { msg: 'keyname.scroll', icon: 'wheel-left', iconFirst: true },
  'Wheel:right': { msg: 'keyname.scroll', icon: 'wheel-right', iconFirst: true },
};

const ARROWS: Record<string, KeyIconName> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
};

const CHARS: Record<string, string> = {
  NumpadAdd: '+',
  NumpadSubtract: '−',
  NumpadMultiply: '×',
  NumpadDivide: '÷',
  NumpadDecimal: ',',
};

export function keyFace(
  id: string,
  label: string | null | undefined,
  layout: KeyboardLayout,
  t: Translate,
): KeyFace {
  if (id === 'AltRight' && layout === 'us') return { text: 'Alt', kind: 'named' };
  const named = NAMED[id];
  if (named) {
    const text = named.msg ? t(named.msg) : (named.text ?? id);
    return { text, icon: named.icon, wide: named.wide, iconFirst: named.iconFirst, kind: 'named' };
  }
  if (ARROWS[id]) return { text: '', icon: ARROWS[id], kind: 'char' };
  if (CHARS[id]) return { text: CHARS[id], kind: 'char' };
  if (id.startsWith('Key')) return { text: id.slice(3), kind: 'char' };
  if (id.startsWith('Digit')) return { text: id.slice(5), kind: 'char' };
  if (/^F\d+$/.test(id)) return { text: id, kind: 'char' };
  if (id.startsWith('Numpad')) return { text: id.slice(6), kind: 'char' };

  const physical = PHYSICAL[id] ?? id;
  const fromLayout = layout === 'auto' ? undefined : LAYOUT_CHARS[layout][physical];
  const text = fromLayout ?? label?.toUpperCase() ?? LAYOUT_CHARS.abnt2[physical] ?? id;
  return { text, kind: 'char' };
}
