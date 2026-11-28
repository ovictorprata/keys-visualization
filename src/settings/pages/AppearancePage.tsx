import { KeyStack } from '../../shared/components/KeyStack';
import { KEY_COLORS, TEXT_COLORS } from '../../shared/settings';
import type { Combo } from '../../shared/useKeyHistory';
import { Group, Page, Preview, Row } from '../components/Page';
import { Segmented, Slider, Swatches } from '../components/controls';
import type { PageProps } from './types';

/** Exemplos com tecla de símbolo, combinação longa e contador de repetição */
const DEMO: Combo[] = [
  { ids: ['MetaLeft', 'ShiftLeft', 'KeyS'], counts: [1, 1, 1] },
  { ids: ['ControlLeft', 'KeyZ'], counts: [1, 3] },
  { ids: ['Enter', 'Backspace', 'ArrowLeft'], counts: [1, 1, 1] },
].map((d, i) => ({
  key: -1 - i,
  tokens: d.ids.map((id, j) => ({ id, count: d.counts[j] })),
  updatedAt: 0,
  pending: false,
  open: false,
  leaving: false,
  leftAt: 0,
}));

const percent = (v: number) => `${Math.round(v * 100)}%`;
const secs = (ms: number) => `${(ms / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} s`;

export function AppearancePage({ settings, onChange, combos }: PageProps & { combos: Combo[] }) {
  const preview = {
    ...settings,
    animation: 'none' as const,
    position: { ...settings.position, alignX: 'center' as const, alignY: 'bottom' as const },
  };
  return (
    <Page title="Aparência" description="Como as teclas aparecem na tela.">
      <Preview caption={combos.length ? undefined : 'Digite um atalho para ver ao vivo.'}>
        <KeyStack combos={combos.length ? combos : DEMO} settings={preview} />
      </Preview>

      <Group title="Tecla">
        <Row title="Estilo">
          <Segmented
            label="Estilo"
            value={settings.keyStyle}
            onChange={(keyStyle) => onChange({ keyStyle })}
            options={[
              { value: 'raised', label: 'Em relevo' },
              { value: 'flat', label: 'Plana' },
            ]}
          />
        </Row>
        <Row title="Cor" stacked>
          <Swatches
            label="Cor da tecla"
            value={settings.keyColor}
            colors={KEY_COLORS}
            onChange={(keyColor) => keyColor && onChange({ keyColor })}
          />
        </Row>
        <Row title="Opacidade">
          <Slider
            label="Opacidade"
            value={settings.keyOpacity}
            min={0.3}
            max={1}
            step={0.05}
            format={percent}
            onChange={(keyOpacity) => onChange({ keyOpacity })}
          />
        </Row>
        <Row title="Tamanho" hint="Também dá para puxar os cantos na aba Posição.">
          <Slider label="Tamanho" value={settings.size} min={12} max={60} format={(v) => `${v} px`} onChange={(size) => onChange({ size })} />
        </Row>
        <Row title="Cantos">
          <Slider
            label="Cantos arredondados"
            value={settings.radius}
            min={0}
            max={24}
            format={(v) => (v === 0 ? 'Retos' : String(v))}
            onChange={(radius) => onChange({ radius })}
          />
        </Row>
      </Group>

      <Group title="Texto">
        <Row title="Cor" stacked>
          <Swatches
            label="Cor do texto"
            value={settings.textColor}
            colors={TEXT_COLORS}
            allowAuto
            onChange={(textColor) => onChange({ textColor })}
          />
        </Row>
        <Row title="Maiúsculas e minúsculas">
          <Segmented
            label="Maiúsculas e minúsculas"
            value={settings.textCase}
            onChange={(textCase) => onChange({ textCase })}
            options={[
              { value: 'upper', label: 'AA', title: 'Tudo maiúsculo' },
              { value: 'title', label: 'Aa', title: 'Como na tecla' },
              { value: 'lower', label: 'aa', title: 'Tudo minúsculo' },
            ]}
          />
        </Row>
        <Row title="Shift, Enter, Win e afins" hint="Mostrar o símbolo da tecla, o nome dela ou os dois.">
          <Segmented
            label="Shift, Enter, Win e afins"
            value={settings.keyLabel}
            onChange={(keyLabel) => onChange({ keyLabel })}
            options={[
              { value: 'symbol', label: 'Símbolo' },
              { value: 'name', label: 'Nome' },
              { value: 'both', label: 'Ambos' },
            ]}
          />
        </Row>
      </Group>

      <Group title="Animação">
        <Row title="Entrada e saída">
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
        </Row>
        <Row title="Duração da animação" hint="Quanto maior, mais lenta.">
          <Slider
            label="Duração da animação"
            value={settings.animationMs}
            min={80}
            max={1000}
            step={20}
            format={secs}
            onChange={(animationMs) => onChange({ animationMs })}
          />
        </Row>
      </Group>
    </Page>
  );
}
