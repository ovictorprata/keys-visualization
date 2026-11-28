import { useId } from 'react';
import { KeyStack } from '../../shared/components/KeyStack';
import { ACCENTS, type Settings, type Theme } from '../../shared/settings';
import type { Combo } from '../../shared/useKeyHistory';
import './pickers.css';

const THEMES: { value: Theme; label: string }[] = [
  { value: 'keycap', label: 'Tecla' },
  { value: 'dark', label: 'Escuro' },
  { value: 'outline', label: 'Contorno' },
  { value: 'text', label: 'Só texto' },
];

const DEMO: Combo[] = [
  {
    key: 1,
    tokens: [{ id: 'ControlLeft' }, { id: 'KeyC' }],
    count: 1,
    updatedAt: 0,
    pending: false,
    leaving: false,
    leftAt: 0,
  },
];

interface Props {
  settings: Settings;
  onChange: (patch: Partial<Settings>) => void;
}

export function ThemePicker({ settings, onChange }: Props) {
  const name = useId();
  return (
    <fieldset className="field">
      <legend className="field-label">Estilo das teclas</legend>
      <div className="themes">
        {THEMES.map((t) => {
          const demo: Settings = {
            ...settings,
            theme: t.value,
            size: 15,
            animation: 'none',
            position: { ...settings.position, alignX: 'center' },
          };
          return (
            <label key={t.value} className="theme">
              <input
                type="radio"
                name={name}
                checked={settings.theme === t.value}
                onChange={() => onChange({ theme: t.value })}
              />
              <span className="theme-preview" aria-hidden>
                <KeyStack combos={DEMO} settings={demo} />
              </span>
              <span className="theme-name">{t.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function AccentPicker({ settings, onChange }: Props) {
  const name = useId();
  const custom = !ACCENTS.includes(settings.accent.toUpperCase());
  return (
    <fieldset className="field">
      <legend className="field-label">Cor dos modificadores</legend>
      <div className="swatches">
        {ACCENTS.map((c) => (
          <label key={c} className="swatch" style={{ background: c }} title={c}>
            <input
              type="radio"
              name={name}
              aria-label={c}
              checked={settings.accent.toUpperCase() === c}
              onChange={() => onChange({ accent: c })}
            />
          </label>
        ))}
        <label className="swatch swatch-custom" data-active={custom || undefined} title="Outra cor">
          <input
            type="color"
            aria-label="Escolher outra cor"
            value={settings.accent}
            onChange={(e) => onChange({ accent: e.target.value.toUpperCase() })}
          />
          <span style={{ background: custom ? settings.accent : undefined }} />
        </label>
      </div>
      <p className="field-hint">Usada em Ctrl, Alt, Shift e Win.</p>
    </fieldset>
  );
}
