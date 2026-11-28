import type { Settings } from '../../shared/settings';
import { Segmented, Slider, Toggle } from '../components/controls';

interface Props {
  settings: Settings;
  onChange: (patch: Partial<Settings>) => void;
}

const seconds = (ms: number) => `${(ms / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} s`;

export function DisplaySection({ settings, onChange }: Props) {
  return (
    <section className="section">
      <h2>O que aparece</h2>
      <Segmented
        label="Teclas"
        value={settings.mode}
        onChange={(mode) => onChange({ mode })}
        options={[
          { value: 'shortcuts', label: 'Só atalhos' },
          { value: 'all', label: 'Tudo que digito' },
        ]}
        hint={
          settings.mode === 'shortcuts'
            ? 'Aparece quando Ctrl, Alt ou Win fazem parte da combinação.'
            : 'Cada tecla aparece, inclusive letras e números.'
        }
      />
      <Toggle
        label="Teclas especiais sozinhas"
        hint="Enter, Esc, Tab, setas, Delete e F1 a F12, mesmo sem Ctrl."
        checked={settings.showSpecialKeys}
        disabled={settings.mode === 'all'}
        onChange={(showSpecialKeys) => onChange({ showSpecialKeys })}
      />
      <Toggle
        label="Cliques do mouse"
        hint="Um anel onde você clica e combinações como Ctrl + Clique."
        checked={settings.showMouse}
        onChange={(showMouse) => onChange({ showMouse })}
      />
      <Segmented
        label="Combinações visíveis ao mesmo tempo"
        value={settings.historyMax}
        onChange={(historyMax) => onChange({ historyMax })}
        options={[1, 2, 3, 4, 5].map((n) => ({ value: n, label: String(n) }))}
      />
      <Slider
        label="Tempo na tela"
        value={settings.lingerMs}
        min={500}
        max={6000}
        step={100}
        format={seconds}
        onChange={(lingerMs) => onChange({ lingerMs })}
      />
    </section>
  );
}
