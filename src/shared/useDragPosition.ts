import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent, type RefObject } from 'react';
import type { Position } from './settings';
import { anchorFromRect, clampRect, snapRect, type Area, type Guides, type Rect } from './position';

interface Options {
  areaRef: RefObject<HTMLElement | null>;
  boxRef: RefObject<HTMLElement | null>;
  area: Area | null;
  position: Position;
  snap: boolean;
  onCommit: (p: Position) => void;
}

const NO_GUIDES: Guides = { x: null, y: null };

function relativeRect(box: HTMLElement, area: HTMLElement): Rect {
  const b = box.getBoundingClientRect();
  const a = area.getBoundingClientRect();
  return { left: b.left - a.left, top: b.top - a.top, width: b.width, height: b.height };
}

/**
 * Arrastar (mouse/toque) e mover pelo teclado o bloco de teclas dentro de uma área.
 * Segurar Alt durante o arraste desliga os ímãs.
 */
export function useDragPosition({ areaRef, boxRef, area, position, snap, onCommit }: Options) {
  const [draft, setDraft] = useState<Position | null>(null);
  const [guides, setGuides] = useState<Guides>(NO_GUIDES);
  const start = useRef<{ x: number; y: number; rect: Rect } | null>(null);
  const draftRef = useRef<Position | null>(null);

  const place = useCallback(
    (rect: Rect, useSnap: boolean) => {
      if (!area) return null;
      let next = clampRect(rect, area);
      let g = NO_GUIDES;
      if (useSnap) ({ rect: next, guides: g } = snapRect(next, area));
      setGuides(g);
      const p = anchorFromRect(next, area);
      draftRef.current = p;
      setDraft(p);
      return p;
    },
    [area],
  );

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0 || !boxRef.current || !areaRef.current) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.focus({ preventScroll: true });
    start.current = { x: e.clientX, y: e.clientY, rect: relativeRect(boxRef.current, areaRef.current) };
  };

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const s = start.current;
    if (!s) return;
    place({ ...s.rect, left: s.rect.left + e.clientX - s.x, top: s.rect.top + e.clientY - s.y }, snap && !e.altKey);
  };

  const finish = () => {
    if (!start.current) return;
    start.current = null;
    setGuides(NO_GUIDES);
    if (draftRef.current) onCommit(draftRef.current);
    draftRef.current = null;
    setDraft(null);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const step = e.shiftKey ? 10 : 1;
    const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!delta || !boxRef.current || !areaRef.current) return;
    e.preventDefault();
    const rect = relativeRect(boxRef.current, areaRef.current);
    const p = place({ ...rect, left: rect.left + delta[0], top: rect.top + delta[1] }, false);
    setDraft(null);
    if (p) onCommit(p);
  };

  return {
    position: draft ?? position,
    dragging: draft !== null,
    guides,
    handlers: { onPointerDown, onPointerMove, onPointerUp: finish, onPointerCancel: finish, onKeyDown },
  };
}
