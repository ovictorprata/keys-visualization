import { useRef, useState, type PointerEvent, type RefObject } from 'react';
import type { Position } from './settings';

export type Corner = 'nw' | 'ne' | 'sw' | 'se';
export const CORNERS: Corner[] = ['nw', 'ne', 'sw', 'se'];

interface Options {
  boxRef: RefObject<HTMLElement | null>;
  size: number;
  position: Position;
  min: number;
  max: number;
  onCommit: (size: number) => void;
}

/**
 * Alças nos cantos do bloco: arrastar para fora aumenta as teclas, para dentro diminui.
 * O canto preso na tela (ancoragem) continua no lugar.
 */
export function useResizeHandles({ boxRef, size, position, min, max, onCommit }: Options) {
  const [draft, setDraft] = useState<number | null>(null);
  const draftRef = useRef<number | null>(null);
  const start = useRef<{ x: number; y: number; w: number; h: number; size: number; sx: number; sy: number } | null>(
    null,
  );

  // Bloco centralizado cresce para os dois lados: o mesmo arraste vale o dobro
  const kx = position.alignX === 'center' ? 2 : 1;
  const ky = position.alignY === 'middle' ? 2 : 1;

  const handleProps = (corner: Corner) => ({
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      if (e.button !== 0 || !boxRef.current) return;
      e.stopPropagation();
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      const r = boxRef.current.getBoundingClientRect();
      start.current = {
        x: e.clientX,
        y: e.clientY,
        w: r.width,
        h: r.height,
        size,
        sx: corner.includes('e') ? 1 : -1,
        sy: corner.includes('s') ? 1 : -1,
      };
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      const s = start.current;
      if (!s) return;
      e.stopPropagation();
      const fx = (s.w + (e.clientX - s.x) * s.sx * kx) / s.w;
      const fy = (s.h + (e.clientY - s.y) * s.sy * ky) / s.h;
      const f = Math.abs(fx - 1) > Math.abs(fy - 1) ? fx : fy;
      const next = Math.round(Math.min(max, Math.max(min, s.size * f)));
      draftRef.current = next;
      setDraft(next);
    },
    onPointerUp: (e: PointerEvent<HTMLElement>) => {
      if (!start.current) return;
      e.stopPropagation();
      start.current = null;
      if (draftRef.current !== null) onCommit(draftRef.current);
      draftRef.current = null;
      setDraft(null);
    },
  });

  return { size: draft ?? size, resizing: draft !== null, handleProps };
}
