import type { MonitorInfo } from '../../shared/api';
import type { Combo } from '../../shared/useKeyHistory';
import { Group, Page, Row } from '../components/Page';
import { Stage } from '../components/Stage';
import { Switch } from '../components/controls';
import type { PageProps } from './types';

interface Props extends PageProps {
  combos: Combo[];
  monitors: MonitorInfo[];
  monitor: MonitorInfo;
}

const monitorLabel = (m: MonitorInfo, i: number) =>
  `Monitor ${i + 1}${m.primary ? ' (principal)' : ''}  ${m.width} × ${m.height}`;

export function PositionPage({ settings, onChange, combos, monitors, monitor }: Props) {
  return (
    <Page title="Posição" description="Arraste as teclas na tela abaixo. Puxe os cantos para mudar o tamanho.">
      <Stage settings={settings} combos={combos} monitor={monitor} onChange={onChange} />
      <Group>
        {monitors.length > 1 && (
          <Row title="Monitor">
            <select
              className="select"
              aria-label="Monitor"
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
          </Row>
        )}
        <Row title="Ímãs ao arrastar" hint="Encaixa nas bordas e no centro. Segure Alt para soltar livre.">
          <Switch label="Ímãs ao arrastar" checked={settings.snap} onChange={(snap) => onChange({ snap })} />
        </Row>
      </Group>
    </Page>
  );
}
