import type { Settings } from '../../shared/settings';
import { Segmented, Slider, Toggle } from '../components/controls';
import { AccentPicker, ThemePicker } from '../components/StylePickers';

interface Props {
  settings: Settings;
  onChange: (patch: Partial<Settings>) => void;
}

export function StyleSection({ settings, onChange }: Props) {
  return (
    <section className="section">
      <h2>Aparência</h2>
      <ThemePicker settings={settings} onChange={onChange} />
      <AccentPicker settings={settings} onChange={onChange} />
      <Slider
        label="Tamanho"
        value={settings.size}
        min={14}
        max={72}
        format={(v) => `${v} px`}
        onChange={(size) => onChange({ size })}
      />
      <Slider
        label="Cantos arredondados"
        value={settings.radius}
        min={0}
        max={24}
        format={(v) => (v === 0 ? 'Retos' : `${v}`)}
        onChange={(radius) => onChange({ radius })}
      />
      <Segmented
        label="Nomes das teclas"
        value={settings.labels}
        onChange={(labels) => onChange({ labels })}
        options={[
          { value: 'text', label: 'Shift  Enter' },
          { value: 'symbols', label: '⇧  ↵' },
        ]}
      />
      <Toggle
        label="Sinal de + entre as teclas"
        checked={settings.showPlus}
        onChange={(showPlus) => onChange({ showPlus })}
      />
      <Segmented
        label="Animação"
        value={settings.animation}
        onChange={(animation) => onChange({ animation })}
        options={[
          { value: 'pop', label: 'Surgir' },
          { value: 'slide', label: 'Deslizar' },
          { value: 'fade', label: 'Suave' },
          { value: 'none', label: 'Nenhuma' },
        ]}
      />
    </section>
  );
}
