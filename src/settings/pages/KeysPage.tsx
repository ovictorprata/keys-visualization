import { useI18n } from '../../shared/i18n';
import type { MessageKey } from '../../shared/i18n/messages/en';
import { SOLO_GROUPS } from '../../shared/settings';
import { Group, Page, Row } from '../components/Page';
import { Chips, Segmented, Slider } from '../components/controls';
import type { PageProps } from './types';

export function KeysPage({ settings, onChange }: PageProps) {
  const { t, num } = useI18n();
  const all = settings.mode === 'all';
  const soloOptions = SOLO_GROUPS.map((g) => ({
    id: g.id,
    label: g.label.includes('.') ? t(g.label as MessageKey) : g.label,
  }));

  return (
    <Page title={t('keys.title')} description={t('keys.desc')}>
      <Group>
        <Row title={t('keys.show')} hint={t(all ? 'keys.showAllHint' : 'keys.showShortcutsHint')}>
          <Segmented
            label={t('keys.show')}
            value={settings.mode}
            onChange={(mode) => onChange({ mode })}
            options={[
              { value: 'shortcuts', label: t('keys.showShortcuts') },
              { value: 'all', label: t('keys.showAll') },
            ]}
          />
        </Row>
        <Row title={t('keys.solo')} hint={t(all ? 'keys.soloAllHint' : 'keys.soloHint')} stacked disabled={all}>
          <Chips
            label={t('keys.solo')}
            options={soloOptions}
            value={settings.soloKeys}
            disabled={all}
            onChange={(soloKeys) => onChange({ soloKeys })}
          />
        </Row>
        <Row title={t('keys.layout')} hint={t('keys.layoutHint')}>
          <Segmented
            label={t('keys.layout')}
            value={settings.layout}
            onChange={(layout) => onChange({ layout })}
            options={[
              { value: 'auto', label: t('keys.layoutAuto'), title: t('keys.layoutAutoTitle') },
              { value: 'abnt2', label: t('keys.layoutAbnt2') },
              { value: 'us', label: t('keys.layoutUs') },
            ]}
          />
        </Row>
      </Group>

      <Group title={t('keys.onScreen')}>
        <Row title={t('keys.history')}>
          <Segmented
            label={t('keys.history')}
            value={settings.historyMax}
            onChange={(historyMax) => onChange({ historyMax })}
            options={[1, 2, 3, 4, 5].map((n) => ({ value: n, label: String(n) }))}
          />
        </Row>
        <Row title={t('keys.linger')} hint={t('keys.lingerHint')}>
          <Slider
            label={t('keys.linger')}
            value={settings.lingerMs}
            min={500}
            max={6000}
            step={100}
            format={(ms) => `${num(ms / 1000)} s`}
            onChange={(lingerMs) => onChange({ lingerMs })}
          />
        </Row>
      </Group>
    </Page>
  );
}
