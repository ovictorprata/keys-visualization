import type { LabelStyle } from './settings';

/**
 * Os ids das teclas seguem o padrão do KeyboardEvent.code (KeyA, Digit1, ControlLeft...).
 * O backend envia esses mesmos ids; teclas que mudam conforme o layout
 * (ex.: Ç no ABNT2) chegam com o rótulo já resolvido pelo Windows.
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

/** Teclas que fazem sentido aparecer sozinhas mesmo no modo "só atalhos". */
const SPECIAL = new Set([
  'Escape', 'Enter', 'NumpadEnter', 'Tab', 'Backspace', 'Delete', 'Insert', 'Home', 'End',
  'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PrintScreen',
  ...Array.from({ length: 24 }, (_, i) => `F${i + 1}`),
]);
export const isSpecial = (id: string) => SPECIAL.has(id);

/** [texto, símbolo] */
const NAMED: Record<string, [string, string]> = {
  ControlLeft: ['Ctrl', 'Ctrl'],
  ControlRight: ['Ctrl', 'Ctrl'],
  AltLeft: ['Alt', 'Alt'],
  AltRight: ['AltGr', 'AltGr'],
  ShiftLeft: ['Shift', '⇧'],
  ShiftRight: ['Shift', '⇧'],
  MetaLeft: ['Win', '⊞'],
  MetaRight: ['Win', '⊞'],
  Enter: ['Enter', '↵'],
  NumpadEnter: ['Enter', '↵'],
  Escape: ['Esc', 'Esc'],
  Backspace: ['Backspace', '⌫'],
  Tab: ['Tab', '⇥'],
  Space: ['Espaço', '␣'],
  Delete: ['Delete', '⌦'],
  Insert: ['Insert', 'Ins'],
  Home: ['Home', '⇱'],
  End: ['End', '⇲'],
  PageUp: ['PgUp', '⇞'],
  PageDown: ['PgDn', '⇟'],
  ArrowUp: ['↑', '↑'],
  ArrowDown: ['↓', '↓'],
  ArrowLeft: ['←', '←'],
  ArrowRight: ['→', '→'],
  CapsLock: ['Caps Lock', '⇪'],
  NumLock: ['Num Lock', 'Num'],
  ScrollLock: ['Scroll Lock', 'ScrLk'],
  PrintScreen: ['Print Screen', 'PrtSc'],
  Pause: ['Pause', 'Pause'],
  ContextMenu: ['Menu', 'Menu'],
  NumpadAdd: ['+', '+'],
  NumpadSubtract: ['−', '−'],
  NumpadMultiply: ['×', '×'],
  NumpadDivide: ['÷', '÷'],
  NumpadDecimal: [',', ','],
  AudioVolumeMute: ['Mudo', 'Mudo'],
  AudioVolumeDown: ['Volume −', 'Vol −'],
  AudioVolumeUp: ['Volume +', 'Vol +'],
  MediaPlayPause: ['Play/Pause', 'Play'],
  MediaTrackNext: ['Próxima', 'Próx.'],
  MediaTrackPrevious: ['Anterior', 'Ant.'],
  MediaStop: ['Parar', 'Parar'],
  // Mouse
  'Mouse:left': ['Clique', 'Clique'],
  'Mouse:right': ['Clique direito', 'Clique dir.'],
  'Mouse:middle': ['Clique do meio', 'Meio'],
  'Mouse:back': ['Voltar', 'Voltar'],
  'Mouse:forward': ['Avançar', 'Avançar'],
  'Wheel:up': ['Rolar ↑', 'Rolar ↑'],
  'Wheel:down': ['Rolar ↓', 'Rolar ↓'],
  'Wheel:left': ['Rolar ←', 'Rolar ←'],
  'Wheel:right': ['Rolar →', 'Rolar →'],
};

export function keyLabel(id: string, label: string | null | undefined, style: LabelStyle): string {
  const named = NAMED[id];
  if (named) return style === 'symbols' ? named[1] : named[0];
  if (id.startsWith('Key')) return id.slice(3);
  if (id.startsWith('Digit')) return id.slice(5);
  if (id.startsWith('Numpad')) return id.slice(6);
  if (label) return label.toUpperCase();
  return id;
}
