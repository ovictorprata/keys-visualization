import { useId, type CSSProperties, type ReactNode } from 'react';
import { useI18n } from '../../shared/i18n';
import './controls.css';

interface Option<T> {
  value: T;
  label: ReactNode;
  title?: string;
}

interface SegmentedProps<T> {
  label: string;
  value: T;
  options: Option<T>[];
  onChange: (v: T) => void;
}

export function Segmented<T extends string | number>({ label, value, options, onChange }: SegmentedProps<T>) {
  const name = useId();
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <label key={String(o.value)} className="segmented-item" title={o.title}>
          <input type="radio" name={name} checked={o.value === value} onChange={() => onChange(o.value)} />
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  );
}

interface SwitchProps {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (v: boolean) => void;
}

export function Switch({ label, checked, disabled, onChange }: SwitchProps) {
  return (
    <input
      type="checkbox"
      role="switch"
      className="switch"
      aria-label={label}
      checked={checked}
      disabled={disabled}
      onChange={(e) => onChange(e.target.checked)}
    />
  );
}

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
}

export function Slider({ label, value, min, max, step = 1, format, onChange }: SliderProps) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="slider-wrap">
      <input
        id={id}
        type="range"
        className="slider"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--fill': `${pct}%` } as CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <output htmlFor={id} className="slider-value">
        {format(value)}
      </output>
    </div>
  );
}

interface SwatchesProps {
  label: string;
  value: string | null;
  colors: string[];
  onChange: (v: string | null) => void;
  /** Primeira opção "Automática" (value = null) */
  allowAuto?: boolean;
}

export function Swatches({ label, value, colors, onChange, allowAuto }: SwatchesProps) {
  const { t } = useI18n();
  const name = useId();
  const custom = value !== null && !colors.includes(value);
  return (
    <div className="swatches" role="radiogroup" aria-label={label}>
      {allowAuto && (
        <label className="swatch swatch-auto" title={t('color.autoTitle')}>
          <input type="radio" name={name} aria-label={t('color.autoTitle')} checked={value === null} onChange={() => onChange(null)} />
          <span>{t('color.auto')}</span>
        </label>
      )}
      {colors.map((c) => (
        <label key={c} className="swatch" style={{ background: c }} title={c}>
          <input type="radio" name={name} aria-label={c} checked={value === c} onChange={() => onChange(c)} />
        </label>
      ))}
      <label className="swatch swatch-custom" data-active={custom || undefined} title={t('color.custom')}>
        <input
          type="color"
          aria-label={t('color.custom')}
          value={value ?? '#ffffff'}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
        />
        <span style={{ background: custom ? value : undefined }} />
      </label>
      {value && <code className="swatch-hex">{value}</code>}
    </div>
  );
}

interface ChipsProps {
  label: string;
  options: { id: string; label: string }[];
  value: string[];
  disabled?: boolean;
  onChange: (v: string[]) => void;
}

/** Vários itens liga/desliga, cada um com sua marcação à esquerda */
export function Chips({ label, options, value, disabled, onChange }: ChipsProps) {
  const toggle = (id: string, on: boolean) =>
    onChange(on ? [...value, id] : value.filter((v) => v !== id));
  return (
    <div className="chips" role="group" aria-label={label} data-disabled={disabled || undefined}>
      {options.map((o) => (
        <label key={o.id} className="chip">
          <input
            type="checkbox"
            checked={value.includes(o.id)}
            disabled={disabled}
            onChange={(e) => toggle(o.id, e.target.checked)}
          />
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  );
}
