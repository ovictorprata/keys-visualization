import { CORNERS, type Corner } from '../useResizeHandles';
import type { PointerEvent } from 'react';
import '../styles/handles.css';

interface Props {
  title: string;
  handleProps: (corner: Corner) => {
    onPointerDown: (e: PointerEvent<HTMLElement>) => void;
    onPointerMove: (e: PointerEvent<HTMLElement>) => void;
    onPointerUp: (e: PointerEvent<HTMLElement>) => void;
  };
}

/** Quatro alças nos cantos do bloco de teclas, para redimensionar arrastando */
export function ResizeHandles({ handleProps, title }: Props) {
  return (
    <>
      {CORNERS.map((c) => (
        <span key={c} className="resize-handle" data-corner={c} title={title} {...handleProps(c)} />
      ))}
    </>
  );
}
