import { useId } from 'react';
import type { MonitorInfo } from '../../shared/api';
import type { Settings } from '../../shared/settings';
import { Field, Toggle } from '../components/controls';
import { useAutostart } from '../useAutostart';

interface Props {
  settings: Settings;
  monitors: MonitorInfo[];
  onChange: (patch: Partial<Settings>) => void;
  onReset: () => void;
}

const monitorLabel = (m: MonitorInfo, i: number) =>
  `Monitor ${i + 1}${m.primary ? ' (principal)' : ''}  ${m.width} × ${m.height}`;

export function GeneralSection({ settings, monitors, onChange, onReset }: Props) {
  const selectId = useId();
  const autostart = useAutostart();

  return (
    <section className="section">
      <h2>Geral</h2>
      {monitors.length > 1 && (
        <Field label="Monitor" htmlFor={selectId}>
          <select
            id={selectId}
            className="select"
            value={settings.monitor ?? ''}
            onChange={(e) => onChange({ monitor: e.target.value || null })}
          >
            <option value="">Principal</option>
            {monitors.map((m, i) => (
              <option key={m.id} value={m.id}>
                {monitorLabel(m, i)}
              </option>
            ))}
          </select>
        </Field>
      )}
      <Toggle
        label="Ímãs ao arrastar"
        hint="Encaixa nas bordas e no centro. Segure Alt para soltar livre."
        checked={settings.snap}
        onChange={(snap) => onChange({ snap })}
      />
      {autostart.available && (
        <Toggle
          label="Abrir junto com o Windows"
          hint="Começa minimizado na bandeja, ao lado do relógio."
          checked={autostart.enabled}
          onChange={autostart.set}
        />
      )}
      <div className="section-footer">
        <button type="button" className="btn btn-quiet" onClick={onReset}>
          Restaurar padrões
        </button>
        <p className="field-hint">
          Fechar esta janela não encerra o app. Ele continua na bandeja do sistema, onde também dá para pausar ou sair.
        </p>
      </div>
    </section>
  );
}
