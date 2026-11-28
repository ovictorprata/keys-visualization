import { KeyStack } from '../../shared/components/KeyStack';
import { useI18n } from '../../shared/i18n';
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
  { ids: ['ControlLeft', 'Mouse:left', 'Mouse:right', 'Wheel:down'], counts: [1, 1, 1, 1] },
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

export function AppearancePage({ settings, onChange, combos }: PageProps & { combos: Combo[] }) {
  const { t, num } = useI18n();
  const preview = {
    ...settings,
    animation: 'none' as const,
    position: { ...settings.position, alignX: 'center' as const, alignY: 'bottom' as const },
  };
  return (
    <Page title={t('look.title')} description={t('look.desc')}>
      <Preview caption={combos.length ? undefined : t('look.previewHint')}>
        <KeyStack combos={combos.length ? combos : DEMO} settings={preview} />
      </Preview>

      <Group title={t('look.key')}>
        <Row title={t('look.style')}>
          <Segmented
            label={t('look.style')}
            value={settings.keyStyle}
            onChange={(keyStyle) => onChange({ keyStyle })}
            options={[
              { value: 'raised', label: t('look.raised') },
              { value: 'flat', label: t('look.flat') },
            ]}
          />
        </Row>
        <Row title={t('look.color')} stacked>
          <Swatches
            label={t('look.keyColor')}
            value={settings.keyColor}
            colors={KEY_COLORS}
            onChange={(keyColor) => keyColor && onChange({ keyColor })}
          />
        </Row>
        <Row title={t('look.opacity')}>
          <Slider
            label={t('look.opacity')}
            value={settings.keyOpacity}
            min={0.3}
            max={1}
            step={0.05}
            format={percent}
            onChange={(keyOpacity) => onChange({ keyOpacity })}
          />
        </Row>
        <Row title={t('look.size')} hint={t('look.sizeHint')}>
          <Slider label={t('look.size')} value={settings.size} min={12} max={60} format={(v) => `${v} px`} onChange={(size) => onChange({ size })} />
        </Row>
        <Row title={t('look.radius')}>
          <Slider
            label={t('look.radius')}
            value={settings.radius}
            min={0}
            max={24}
            format={(v) => (v === 0 ? t('look.square') : String(v))}
            onChange={(radius) => onChange({ radius })}
          />
        </Row>
      </Group>

      <Group title={t('look.text')}>
        <Row title={t('look.color')} stacked>
          <Swatches
            label={t('look.textColor')}
            value={settings.textColor}
            colors={TEXT_COLORS}
            allowAuto
            onChange={(textColor) => onChange({ textColor })}
          />
        </Row>
        <Row title={t('look.case')}>
          <Segmented
            label={t('look.case')}
            value={settings.textCase}
            onChange={(textCase) => onChange({ textCase })}
            options={[
              { value: 'upper', label: 'AA', title: t('look.caseUpper') },
              { value: 'title', label: 'Aa', title: t('look.caseTitle') },
              { value: 'lower', label: 'aa', title: t('look.caseLower') },
            ]}
          />
        </Row>
        <Row title={t('look.label')} hint={t('look.labelHint')}>
          <Segmented
            label={t('look.label')}
            value={settings.keyLabel}
            onChange={(keyLabel) => onChange({ keyLabel })}
            options={[
              { value: 'symbol', label: t('look.labelSymbol') },
              { value: 'name', label: t('look.labelName') },
              { value: 'both', label: t('look.labelBoth') },
            ]}
          />
        </Row>
      </Group>

      <Group title={t('look.animation')}>
        <Row title={t('look.animInOut')}>
          <Segmented
            label={t('look.animInOut')}
            value={settings.animation}
            onChange={(animation) => onChange({ animation })}
            options={[
              { value: 'pop', label: t('look.animPop') },
              { value: 'slide', label: t('look.animSlide') },
              { value: 'fade', label: t('look.animFade') },
              { value: 'none', label: t('look.animNone') },
            ]}
          />
        </Row>
        <Row title={t('look.animDuration')} hint={t('look.animDurationHint')}>
          <Slider
            label={t('look.animDuration')}
            value={settings.animationMs}
            min={80}
            max={1000}
            step={20}
            format={(ms) => `${num(ms / 1000, 2)} s`}
            onChange={(animationMs) => onChange({ animationMs })}
          />
        </Row>
      </Group>
    </Page>
  );
}
