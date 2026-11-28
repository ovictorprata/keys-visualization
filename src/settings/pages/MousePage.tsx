import { ClickMark } from '../../shared/components/ClickMark';
import { keyVars } from '../../shared/components/KeyStack';
import { useI18n } from '../../shared/i18n';
import { CLICK_COLORS } from '../../shared/settings';
import { Group, Page, Preview, Row } from '../components/Page';
import { Segmented, Slider, Swatches, Switch } from '../components/controls';
import type { PageProps } from './types';

export function MousePage({ settings, onChange }: PageProps) {
  const { t } = useI18n();
  const off = !settings.showClicks;
  return (
    <Page title={t('mouse.title')} description={t('mouse.desc')}>
      <Preview>
        <div className="click-demo" style={keyVars(settings)} data-off={off || undefined}>
          <ClickMark button="left" showButton={settings.showClickButton} glyph={settings.clickGlyph} still showCursor />
          <ClickMark button="right" showButton={settings.showClickButton} glyph={settings.clickGlyph} still showCursor />
        </div>
      </Preview>

      <Group title={t('mouse.clicks')}>
        <Row title={t('mouse.show')} hint={t('mouse.showHint')}>
          <Switch label={t('mouse.show')} checked={settings.showClicks} onChange={(showClicks) => onChange({ showClicks })} />
        </Row>
        <Row title={t('mouse.button')} hint={t('mouse.buttonHint')} disabled={off}>
          <Switch
            label={t('mouse.button')}
            checked={settings.showClickButton}
            disabled={off}
            onChange={(showClickButton) => onChange({ showClickButton })}
          />
        </Row>
        <Row title={t('mouse.glyphColor')} disabled={off || !settings.showClickButton}>
          <Segmented
            label={t('mouse.glyphColor')}
            value={settings.clickGlyph}
            onChange={(clickGlyph) => onChange({ clickGlyph })}
            options={[
              { value: 'dark', label: t('mouse.glyphDark') },
              { value: 'light', label: t('mouse.glyphLight') },
            ]}
          />
        </Row>
        <Row title={t('mouse.color')} stacked disabled={off}>
          <Swatches
            label={t('mouse.color')}
            value={settings.clickColor}
            colors={CLICK_COLORS}
            onChange={(clickColor) => clickColor && onChange({ clickColor })}
          />
        </Row>
        <Row title={t('mouse.size')} disabled={off}>
          <Slider
            label={t('mouse.size')}
            value={settings.clickSize}
            min={20}
            max={90}
            format={(v) => `${v} px`}
            onChange={(clickSize) => onChange({ clickSize })}
          />
        </Row>
        <Row title={t('mouse.offsetX')} hint={t('mouse.offsetXHint')} disabled={off}>
          <Slider
            label={t('mouse.offsetX')}
            value={settings.clickOffsetX}
            min={-80}
            max={80}
            format={(v) => `${v} px`}
            onChange={(clickOffsetX) => onChange({ clickOffsetX })}
          />
        </Row>
        <Row title={t('mouse.offsetY')} hint={t('mouse.offsetYHint')} disabled={off}>
          <Slider
            label={t('mouse.offsetY')}
            value={settings.clickOffsetY}
            min={-80}
            max={80}
            format={(v) => `${v} px`}
            onChange={(clickOffsetY) => onChange({ clickOffsetY })}
          />
        </Row>
      </Group>

      <Group title={t('mouse.combos')}>
        <Row title={t('mouse.shortcuts')} hint={t('mouse.shortcutsHint')}>
          <Switch label={t('mouse.shortcuts')} checked={settings.mouseCombos} onChange={(mouseCombos) => onChange({ mouseCombos })} />
        </Row>
      </Group>
    </Page>
  );
}
