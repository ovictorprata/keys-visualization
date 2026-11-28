export type DisplayMode = 'shortcuts' | 'all';
export type Theme = 'keycap' | 'dark' | 'outline' | 'text';
export type LabelStyle = 'text' | 'symbols';
export type Animation = 'pop' | 'slide' | 'fade' | 'none';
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
  mode: DisplayMode;
  showSpecialKeys: boolean;
  showMouse: boolean;
  historyMax: number;
  lingerMs: number;
  theme: Theme;
  accent: string;
  size: number;
  radius: number;
  labels: LabelStyle;
  showPlus: boolean;
  animation: Animation;
  position: Position;
  snap: boolean;
  /** Nome do monitor; null = monitor principal */
  monitor: string | null;
}

export const DEFAULT_SETTINGS: Settings = {
  mode: 'shortcuts',
  showSpecialKeys: true,
  showMouse: true,
  historyMax: 3,
  lingerMs: 1800,
  theme: 'keycap',
  accent: '#3D6BF2',
  size: 28,
  radius: 10,
  labels: 'text',
  showPlus: true,
  animation: 'pop',
  position: { x: 0.5, y: 1 - 56 / 1080, alignX: 'center', alignY: 'bottom' },
  snap: true,
  monitor: null,
};

export const ACCENTS = ['#3D6BF2', '#7A5AF8', '#12A594', '#E5A000', '#E5484D', '#4A5160'];

const pick = <T,>(value: unknown, allowed: readonly T[], fallback: T): T =>
  allowed.includes(value as T) ? (value as T) : fallback;

const num = (value: unknown, min: number, max: number, fallback: number) =>
  typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;

const bool = (value: unknown, fallback: boolean) => (typeof value === 'boolean' ? value : fallback);

/** Garante que o JSON salvo (talvez de uma versão antiga) vire um Settings válido. */
export function normalizeSettings(raw: unknown): Settings {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const p = (r.position && typeof r.position === 'object' ? r.position : {}) as Record<string, unknown>;
  const d = DEFAULT_SETTINGS;

  return {
    mode: pick(r.mode, ['shortcuts', 'all'] as const, d.mode),
    showSpecialKeys: bool(r.showSpecialKeys, d.showSpecialKeys),
    showMouse: bool(r.showMouse, d.showMouse),
    historyMax: Math.round(num(r.historyMax, 1, 5, d.historyMax)),
    lingerMs: num(r.lingerMs, 500, 6000, d.lingerMs),
    theme: pick(r.theme, ['keycap', 'dark', 'outline', 'text'] as const, d.theme),
    accent: typeof r.accent === 'string' && /^#[0-9a-f]{6}$/i.test(r.accent) ? r.accent : d.accent,
    size: num(r.size, 14, 72, d.size),
    radius: num(r.radius, 0, 24, d.radius),
    labels: pick(r.labels, ['text', 'symbols'] as const, d.labels),
    showPlus: bool(r.showPlus, d.showPlus),
    animation: pick(r.animation, ['pop', 'slide', 'fade', 'none'] as const, d.animation),
    position: {
      x: num(p.x, 0, 1, d.position.x),
      y: num(p.y, 0, 1, d.position.y),
      alignX: pick(p.alignX, ['left', 'center', 'right'] as const, d.position.alignX),
      alignY: pick(p.alignY, ['top', 'middle', 'bottom'] as const, d.position.alignY),
    },
    snap: bool(r.snap, d.snap),
    monitor: typeof r.monitor === 'string' ? r.monitor : null,
  };
}
