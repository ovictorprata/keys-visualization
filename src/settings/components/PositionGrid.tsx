import { presetPosition, samePreset, type Area } from '../../shared/position';
import type { AlignX, AlignY, Position } from '../../shared/settings';

const ROWS: AlignY[] = ['top', 'middle', 'bottom'];
const COLS: AlignX[] = ['left', 'center', 'right'];
const NAME_Y = { top: 'Em cima', middle: 'No meio', bottom: 'Embaixo' };
const NAME_X = { left: 'à esquerda', center: 'ao centro', right: 'à direita' };

interface Props {
  position: Position;
  area: Area;
  onPick: (p: Position) => void;
}

/** Atalho para os cantos, bordas e centro, sem precisar arrastar. */
export function PositionGrid({ position, area, onPick }: Props) {
  return (
    <div className="pgrid" role="group" aria-label="Posições prontas">
      {ROWS.map((y) =>
        COLS.map((x) => {
          const active = samePreset(position, x, y, area);
          return (
            <button
              key={`${y}-${x}`}
              type="button"
              className="pgrid-dot"
              aria-pressed={active}
              title={`${NAME_Y[y]}, ${NAME_X[x]}`}
              aria-label={`${NAME_Y[y]}, ${NAME_X[x]}`}
              onClick={() => onPick(presetPosition(x, y, area))}
            />
          );
        }),
      )}
    </div>
  );
}
