import { useI18n, type Translate } from '../../shared/i18n';
import { presetPosition, samePreset, type Area } from '../../shared/position';
import type { AlignX, AlignY, Position } from '../../shared/settings';

const ROWS: AlignY[] = ['top', 'middle', 'bottom'];
const COLS: AlignX[] = ['left', 'center', 'right'];

/** "Embaixo, ao centro" no idioma escolhido */
export function placeName(t: Translate, x: AlignX, y: AlignY) {
  return t('place.format', { y: t(`place.${y}`), x: t(`place.${x}`) });
}

interface Props {
  position: Position;
  area: Area;
  onPick: (p: Position) => void;
}

/** Atalho para os cantos, bordas e centro, sem precisar arrastar. */
export function PositionGrid({ position, area, onPick }: Props) {
  const { t } = useI18n();
  return (
    <div className="pgrid" role="group" aria-label={t('stage.presets')}>
      {ROWS.map((y) =>
        COLS.map((x) => {
          const name = placeName(t, x, y);
          return (
            <button
              key={`${y}-${x}`}
              type="button"
              className="pgrid-dot"
              aria-pressed={samePreset(position, x, y, area)}
              title={name}
              aria-label={name}
              onClick={() => onPick(presetPosition(x, y, area))}
            />
          );
        }),
      )}
    </div>
  );
}
