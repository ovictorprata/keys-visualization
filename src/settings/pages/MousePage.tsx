import { ClickMark } from '../../shared/components/ClickMark';
import { keyVars } from '../../shared/components/KeyStack';
import { CLICK_COLORS } from '../../shared/settings';
import { Group, Page, Preview, Row } from '../components/Page';
import { Slider, Swatches, Switch } from '../components/controls';
import type { PageProps } from './types';

export function MousePage({ settings, onChange }: PageProps) {
  const off = !settings.showClicks;
  return (
    <Page title="Mouse" description="Destaque dos cliques e combinações com o mouse.">
      <Preview>
        <div className="click-demo" style={keyVars(settings)} data-off={off || undefined}>
          <ClickMark button="left" showButton={settings.showClickButton} still showCursor />
          <ClickMark button="right" showButton={settings.showClickButton} still showCursor />
        </div>
      </Preview>

      <Group title="Cliques">
        <Row title="Mostrar cliques" hint="Um círculo no ponto em que você clica.">
          <Switch label="Mostrar cliques" checked={settings.showClicks} onChange={(showClicks) => onChange({ showClicks })} />
        </Row>
        <Row title="Indicar o botão" hint="Um mouse pequeno ao lado do círculo, com o botão usado em destaque." disabled={off}>
          <Switch
            label="Indicar o botão"
            checked={settings.showClickButton}
            disabled={off}
            onChange={(showClickButton) => onChange({ showClickButton })}
          />
        </Row>
        <Row title="Cor do círculo" stacked disabled={off}>
          <Swatches
            label="Cor do círculo"
            value={settings.clickColor}
            colors={CLICK_COLORS}
            onChange={(clickColor) => clickColor && onChange({ clickColor })}
          />
        </Row>
        <Row title="Tamanho do círculo" disabled={off}>
          <Slider
            label="Tamanho do círculo"
            value={settings.clickSize}
            min={20}
            max={90}
            format={(v) => `${v} px`}
            onChange={(clickSize) => onChange({ clickSize })}
          />
        </Row>
        <Row title="Afastar do clique na horizontal" hint="Negativo para a esquerda, positivo para a direita." disabled={off}>
          <Slider
            label="Afastar do clique na horizontal"
            value={settings.clickOffsetX}
            min={-80}
            max={80}
            format={(v) => `${v} px`}
            onChange={(clickOffsetX) => onChange({ clickOffsetX })}
          />
        </Row>
        <Row title="Afastar do clique na vertical" hint="Negativo para cima, positivo para baixo." disabled={off}>
          <Slider
            label="Afastar do clique na vertical"
            value={settings.clickOffsetY}
            min={-80}
            max={80}
            format={(v) => `${v} px`}
            onChange={(clickOffsetY) => onChange({ clickOffsetY })}
          />
        </Row>
      </Group>

      <Group title="Combinações">
        <Row title="Atalhos com o mouse" hint="Mostra Ctrl + Clique, Ctrl + Rolar e afins.">
          <Switch label="Atalhos com o mouse" checked={settings.mouseCombos} onChange={(mouseCombos) => onChange({ mouseCombos })} />
        </Row>
      </Group>
    </Page>
  );
}
