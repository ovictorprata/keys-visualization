import type { CSSProperties } from 'react';
import type { AlignX, AlignY, Position } from './settings';

export interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Área onde o bloco é posicionado (a tela real ou a miniatura), em px dessa área. */
export interface Area {
  width: number;
  height: number;
  /** Distância das bordas usada pelos ímãs e atalhos de posição */
  margin: number;
}

export interface Guides {
  x: number | null;
  y: number | null;
}

/** Distância das bordas, em px da tela real (deixa a barra de tarefas livre) */
export const EDGE_MARGIN = 56;
const SNAP_DISTANCE = 10;

export function alignFor(cx: number, cy: number): { alignX: AlignX; alignY: AlignY } {
  const alignX: AlignX = cx < 1 / 3 ? 'left' : cx > 2 / 3 ? 'right' : 'center';
  const alignY: AlignY = cy < 0.4 ? 'top' : cy > 0.6 ? 'bottom' : 'middle';
  return { alignX, alignY };
}

const FRACTION_X: Record<AlignX, number> = { left: 0, center: 0.5, right: 1 };
const FRACTION_Y: Record<AlignY, number> = { top: 0, middle: 0.5, bottom: 1 };

/** Converte o retângulo visível do bloco em ponto de ancoragem + alinhamento. */
export function anchorFromRect(rect: Rect, area: Area): Position {
  const { alignX, alignY } = alignFor(
    (rect.left + rect.width / 2) / area.width,
    (rect.top + rect.height / 2) / area.height,
  );
  return {
    x: (rect.left + rect.width * FRACTION_X[alignX]) / area.width,
    y: (rect.top + rect.height * FRACTION_Y[alignY]) / area.height,
    alignX,
    alignY,
  };
}

/** Estilo absoluto que prende o canto certo do bloco no ponto de ancoragem. */
export function anchorStyle(p: Position): CSSProperties {
  return {
    position: 'absolute',
    left: `${p.x * 100}%`,
    top: `${p.y * 100}%`,
    transform: `translate(${-FRACTION_X[p.alignX] * 100}%, ${-FRACTION_Y[p.alignY] * 100}%)`,
  };
}

export function clampRect(rect: Rect, area: Area): Rect {
  return {
    ...rect,
    left: Math.min(Math.max(0, rect.left), Math.max(0, area.width - rect.width)),
    top: Math.min(Math.max(0, rect.top), Math.max(0, area.height - rect.height)),
  };
}

/**
 * Ímãs: encosta o bloco nas linhas da margem e no centro quando ele passa perto.
 * Devolve o retângulo ajustado e quais guias acenderam.
 */
export function snapRect(rect: Rect, area: Area): { rect: Rect; guides: Guides } {
  const p = anchorFromRect(rect, area);
  const ax = p.x * area.width;
  const ay = p.y * area.height;
  const targetX = { left: area.margin, center: area.width / 2, right: area.width - area.margin }[p.alignX];
  const targetY = { top: area.margin, middle: area.height / 2, bottom: area.height - area.margin }[p.alignY];

  const next = { ...rect };
  const guides: Guides = { x: null, y: null };
  if (Math.abs(ax - targetX) < SNAP_DISTANCE) {
    next.left += targetX - ax;
    guides.x = targetX / area.width;
  }
  if (Math.abs(ay - targetY) < SNAP_DISTANCE) {
    next.top += targetY - ay;
    guides.y = targetY / area.height;
  }
  return { rect: next, guides };
}

/** Uma das 9 posições prontas (cantos, bordas e centro). */
export function presetPosition(alignX: AlignX, alignY: AlignY, area: Area): Position {
  const mx = area.margin / area.width;
  const my = area.margin / area.height;
  return {
    x: { left: mx, center: 0.5, right: 1 - mx }[alignX],
    y: { top: my, middle: 0.5, bottom: 1 - my }[alignY],
    alignX,
    alignY,
  };
}

export function samePreset(p: Position, alignX: AlignX, alignY: AlignY, area: Area) {
  const t = presetPosition(alignX, alignY, area);
  return p.alignX === alignX && p.alignY === alignY && Math.abs(p.x - t.x) < 0.002 && Math.abs(p.y - t.y) < 0.002;
}
