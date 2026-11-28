import { useRef, type CSSProperties } from 'react';
import { setOverlayEdit, type DeepPartial, type MonitorInfo } from '../../shared/api';
import { KeyStack } from '../../shared/components/KeyStack';
import { ResizeHandles } from '../../shared/components/ResizeHandles';
import { anchorStyle, EDGE_MARGIN, type Area } from '../../shared/position';
import { SAMPLE_TOKENS } from '../../shared/sample';
import type { Settings } from '../../shared/settings';
import { useDragPosition } from '../../shared/useDragPosition';
import type { Combo } from '../../shared/useKeyHistory';
import { useResizeHandles } from '../../shared/useResizeHandles';
import { useElementSize } from '../useElementSize';
import { FauxDesktop } from './FauxDesktop';
import { PositionGrid } from './PositionGrid';
import './stage.css';

interface Props {
  settings: Settings;
  combos: Combo[];
  monitor: MonitorInfo;
  onChange: (patch: DeepPartial<Settings>) => void;
}

const PLACE_Y = { top: 'Em cima', middle: 'No meio', bottom: 'Embaixo' };
const PLACE_X = { left: 'à esquerda', center: 'ao centro', right: 'à direita' };

/**
 * Miniatura do monitor escolhido, na proporção real.
 * As teclas aparecem na mesma escala que terão na tela: arrastar move,
 * puxar os cantos muda o tamanho.
 */
export function Stage({ settings, combos, monitor, onChange }: Props) {
  const screenRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const size = useElementSize(screenRef);

  const logicalWidth = monitor.width / monitor.scale;
  const scale = size ? size.width / logicalWidth : 0;
  const area: Area | null = size ? { ...size, margin: EDGE_MARGIN * scale } : null;

  const drag = useDragPosition({
    areaRef: screenRef,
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
    onCommit: (value) => onChange({ size: value }),
  });

  const p = drag.position;
  const live: Settings = { ...settings, position: p, size: resize.size };

  return (
    <section className="stage" aria-label="Posição das teclas na tela">
      <div className="stage-fit" style={{ '--ar': monitor.width / monitor.height } as CSSProperties}>
        <div className="monitor">
          <div
            className="screen"
            ref={screenRef}
            data-dragging={drag.dragging || undefined}
            data-resizing={resize.resizing || undefined}
          >
            <FauxDesktop />
            {area && <div className="screen-margin" style={{ inset: area.margin }} aria-hidden />}
            {drag.guides.x !== null && (
              <div className="screen-guide" data-axis="x" style={{ left: `${drag.guides.x * 100}%` }} />
            )}
            {drag.guides.y !== null && (
              <div className="screen-guide" data-axis="y" style={{ top: `${drag.guides.y * 100}%` }} />
            )}
            {scale > 0 && (
              <div
                ref={boxRef}
                className="stage-box"
                style={anchorStyle(p)}
                tabIndex={0}
                role="application"
                aria-label="Teclas na tela. Arraste ou use as setas para mover."
                {...drag.handlers}
              >
                <div style={{ zoom: scale }}>
                  <KeyStack combos={combos} settings={live} fallback={SAMPLE_TOKENS} />
                </div>
                <ResizeHandles handleProps={resize.handleProps} />
              </div>
            )}
          </div>
        </div>
        <div className="monitor-stand" aria-hidden />
      </div>

      <div className="stage-bar">
        {area && <PositionGrid position={p} area={area} onPick={(position) => onChange({ position })} />}
        <div className="stage-place">
          <strong>
            {PLACE_Y[p.alignY]}, {PLACE_X[p.alignX]}
          </strong>
          <span>
            X {Math.round(p.x * monitor.width)} px  Y {Math.round(p.y * monitor.height)} px  Tamanho {resize.size} px
          </span>
        </div>
        <button type="button" className="btn" onClick={() => setOverlayEdit(true)}>
          Ajustar na tela real
        </button>
      </div>
    </section>
  );
}
