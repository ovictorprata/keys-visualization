import { useI18n } from '../../shared/i18n';
import { LANGUAGES, type LanguageSetting } from '../../shared/i18n/languages';
import { Group, Page, Row } from '../components/Page';
import { Switch } from '../components/controls';
import { useAutostart } from '../useAutostart';
import type { PageProps } from './types';

export function GeneralPage({ settings, onChange, onReset }: PageProps & { onReset: () => void }) {
  const { t } = useI18n();
  const autostart = useAutostart();
  return (
    <Page title={t('general.title')} description={t('general.desc')}>
      <Group>
        <Row title={t('general.language')}>
          <select
            className="select"
            aria-label={t('general.language')}
            value={settings.language}
            onChange={(e) => onChange({ language: e.target.value as LanguageSetting })}
          >
            <option value="auto">{t('general.languageAuto')}</option>
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code} lang={l.code}>
                {l.name}
              </option>
            ))}
          </select>
        </Row>
        {autostart.available && (
          <Row title={t('general.autostart')} hint={t('general.autostartHint')}>
            <Switch label={t('general.autostart')} checked={autostart.enabled} onChange={autostart.set} />
          </Row>
        )}
        <Row title={t('general.reset')} hint={t('general.resetHint')}>
          <button type="button" className="btn btn-quiet" onClick={onReset}>
            {t('general.resetButton')}
          </button>
        </Row>
      </Group>
    </Page>
  );
}
