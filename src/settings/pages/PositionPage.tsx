import type { MonitorInfo } from '../../shared/api';
import { useI18n } from '../../shared/i18n';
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

export function PositionPage({ settings, onChange, combos, monitors, monitor }: Props) {
  const { t } = useI18n();
  return (
    <Page title={t('position.title')} description={t('position.desc')}>
      <Stage settings={settings} combos={combos} monitor={monitor} onChange={onChange} />
      <Group>
        {monitors.length > 1 && (
          <Row title={t('position.monitor')}>
            <select
              className="select"
              aria-label={t('position.monitor')}
              value={settings.monitor ?? ''}
              onChange={(e) => onChange({ monitor: e.target.value || null })}
            >
              <option value="">{t('position.monitorPrimary')}</option>
              {monitors.map((m, i) => (
                <option key={m.id} value={m.id}>
                  {t(m.primary ? 'position.monitorItemPrimary' : 'position.monitorItem', { n: i + 1 })}  {m.width} × {m.height}
                </option>
              ))}
            </select>
          </Row>
        )}
        <Row title={t('position.snap')} hint={t('position.snapHint')}>
          <Switch label={t('position.snap')} checked={settings.snap} onChange={(snap) => onChange({ snap })} />
        </Row>
      </Group>
    </Page>
  );
}
