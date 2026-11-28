import { useEffect, useState } from 'react';
import { getPaused, onOverlayEdit, onPausedChanged } from '../shared/api';
import { KeyStack, keyVars } from '../shared/components/KeyStack';
import { I18nProvider } from '../shared/i18n';
import { anchorStyle } from '../shared/position';
import { useKeyHistory } from '../shared/useKeyHistory';
import { useSettings } from '../shared/useSettings';
import { EditMode } from './EditMode';
import { Ripples } from './Ripples';
import { useUiLanguageSync } from './useUiLanguageSync';

/** Janela transparente, sempre no topo e que deixa os cliques passarem. */
export function Overlay() {
  const [settings, update] = useSettings();
  const { combos, ripples, clear } = useKeyHistory(settings);
  const [editing, setEditing] = useState(false);
  const [paused, setPaused] = useState(false);
  useUiLanguageSync(settings?.language);

  useEffect(() => onOverlayEdit(setEditing), []);
  useEffect(() => {
    getPaused().then(setPaused);
    return onPausedChanged((p) => {
      setPaused(p);
      if (p) clear();
    });
  }, [clear]);

  if (!settings) return null;

  let content = null;
  if (editing) {
    content = <EditMode settings={settings} combos={combos} onChange={update} />;
  } else if (!paused) {
    content = (
      <div className="overlay-root" style={keyVars(settings)}>
        <KeyStack combos={combos} settings={settings} style={anchorStyle(settings.position)} />
        <Ripples ripples={ripples} showButton={settings.showClickButton} glyph={settings.clickGlyph} />
      </div>
    );
  }

  return <I18nProvider setting={settings.language}>{content}</I18nProvider>;
}
