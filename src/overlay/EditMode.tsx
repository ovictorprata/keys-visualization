import { useEffect, useRef, useState } from 'react';
import { setOverlayEdit } from '../shared/api';
import { KeyStack } from '../shared/components/KeyStack';
import { ResizeHandles } from '../shared/components/ResizeHandles';
import { anchorStyle, EDGE_MARGIN, type Area } from '../shared/position';
import { SAMPLE_TOKENS } from '../shared/sample';
import type { Settings } from '../shared/settings';
import { useDragPosition } from '../shared/useDragPosition';
import type { DeepPartial } from '../shared/api';
import { useResizeHandles } from '../shared/useResizeHandles';
import type { Combo } from '../shared/useKeyHistory';

interface Props {
  settings: Settings;
  combos: Combo[];
  onChange: (patch: DeepPartial<Settings>) => void;
}

const readArea = (): Area => ({ width: window.innerWidth, height: window.innerHeight, margin: EDGE_MARGIN });

/** Modo "ajustar na tela": a sobreposição passa a aceitar o mouse e o bloco é arrastado no lugar real. */
export function EditMode({ settings, combos, onChange }: Props) {
  const areaRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [area, setArea] = useState(readArea);

  const drag = useDragPosition({
    areaRef,
    boxRef,
    area,
    position: settings.position,
    snap: settings.snap,
    onCommit: (position) => onChange({ position }),
  });

  const resize = useResizeHandles({
    boxRef,
    size: settings.size,
    position: drag.position,
    min: 12,
    max: 60,
    onCommit: (size) => onChange({ size }),
  });

  useEffect(() => {
    const onResize = () => setArea(readArea());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') setOverlayEdit(false);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKey);
    boxRef.current?.focus();
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const live = { ...settings, position: drag.position, size: resize.size };
  // A barra fica do lado oposto ao bloco, para não ficar por cima dele
  const barAtBottom = drag.position.y < 0.5;

  return (
    <div
      className="edit"
      ref={areaRef}
      data-dragging={drag.dragging || undefined}
      data-resizing={resize.resizing || undefined}
    >
      <div
        className="edit-margin"
        style={{ inset: EDGE_MARGIN }}
        aria-hidden
      />
      {drag.guides.x !== null && <div className="edit-guide" data-axis="x" style={{ left: `${drag.guides.x * 100}%` }} />}
      {drag.guides.y !== null && <div className="edit-guide" data-axis="y" style={{ top: `${drag.guides.y * 100}%` }} />}

      <div
        ref={boxRef}
        className="edit-box"
        style={anchorStyle(drag.position)}
        tabIndex={0}
        role="application"
        aria-label="Bloco de teclas. Arraste ou use as setas para mover."
        {...drag.handlers}
      >
        <KeyStack combos={combos} settings={live} fallback={SAMPLE_TOKENS} />
        <ResizeHandles handleProps={resize.handleProps} />
      </div>

      <div className="edit-bar" data-bottom={barAtBottom || undefined}>
        <div className="edit-bar-text">
          <strong>Arraste as teclas para onde quiser</strong>
          <span>Puxe os cantos para mudar o tamanho. Segure Alt para desligar os ímãs.</span>
        </div>
        <button type="button" className="edit-done" onClick={() => setOverlayEdit(false)}>
          Concluir
        </button>
      </div>
    </div>
  );
}
