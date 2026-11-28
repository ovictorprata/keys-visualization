import { SOLO_GROUPS } from '../../shared/settings';
import { Group, Page, Row } from '../components/Page';
import { Chips, Segmented, Slider } from '../components/controls';
import type { PageProps } from './types';

const seconds = (ms: number) => `${(ms / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} s`;

export function KeysPage({ settings, onChange }: PageProps) {
  const all = settings.mode === 'all';
  return (
    <Page title="Teclas" description="O que aparece na tela enquanto você usa o computador.">
      <Group>
        <Row
          title="Mostrar"
          hint={all ? 'Cada tecla aparece, inclusive letras e números.' : 'Só combinações com Ctrl, Alt ou Win.'}
        >
          <Segmented
            label="Mostrar"
            value={settings.mode}
            onChange={(mode) => onChange({ mode })}
            options={[
              { value: 'shortcuts', label: 'Só atalhos' },
              { value: 'all', label: 'Tudo que digito' },
            ]}
          />
        </Row>
        <Row
          title="Teclas que aparecem sozinhas"
          hint={all ? 'No modo "Tudo que digito", todas já aparecem.' : 'Mesmo sem Ctrl, Alt ou Win junto.'}
          stacked
          disabled={all}
        >
          <Chips
            label="Teclas que aparecem sozinhas"
            options={SOLO_GROUPS}
            value={settings.soloKeys}
            disabled={all}
            onChange={(soloKeys) => onChange({ soloKeys })}
          />
        </Row>
        <Row title="Layout do teclado" hint="Define o que aparece em teclas como Ç, ~ e ´.">
          <Segmented
            label="Layout do teclado"
            value={settings.layout}
            onChange={(layout) => onChange({ layout })}
            options={[
              { value: 'auto', label: 'Automático', title: 'Segue o layout ativo no Windows' },
              { value: 'abnt2', label: 'ABNT2' },
              { value: 'us', label: 'Americano' },
            ]}
          />
        </Row>
      </Group>

      <Group title="Na tela">
        <Row title="Combinações ao mesmo tempo">
          <Segmented
            label="Combinações ao mesmo tempo"
            value={settings.historyMax}
            onChange={(historyMax) => onChange({ historyMax })}
            options={[1, 2, 3, 4, 5].map((n) => ({ value: n, label: String(n) }))}
          />
        </Row>
        <Row title="Tempo na tela" hint="Depois de soltar as teclas.">
          <Slider
            label="Tempo na tela"
            value={settings.lingerMs}
            min={500}
            max={6000}
            step={100}
            format={seconds}
            onChange={(lingerMs) => onChange({ lingerMs })}
          />
        </Row>
      </Group>
    </Page>
  );
}
