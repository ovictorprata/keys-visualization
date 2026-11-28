import { useEffect, useState } from 'react';
import { getPaused, onOverlayEdit, onPausedChanged } from '../shared/api';
import { KeyStack, keyVars } from '../shared/components/KeyStack';
import { anchorStyle } from '../shared/position';
import { useKeyHistory } from '../shared/useKeyHistory';
import { useSettings } from '../shared/useSettings';
import { EditMode } from './EditMode';
import { Ripples } from './Ripples';

/** Janela transparente, sempre no topo e que deixa os cliques passarem. */
export function Overlay() {
  const [settings, update] = useSettings();
  const { combos, ripples, clear } = useKeyHistory(settings);
  const [editing, setEditing] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => onOverlayEdit(setEditing), []);
  useEffect(() => {
    getPaused().then(setPaused);
    return onPausedChanged((p) => {
      setPaused(p);
      if (p) clear();
    });
  }, [clear]);

  if (!settings) return null;

  if (editing) {
    return <EditMode settings={settings} combos={combos} onChange={update} />;
  }

  if (paused) return null;

  return (
    <div className="overlay-root" style={keyVars(settings)}>
      <KeyStack combos={combos} settings={settings} style={anchorStyle(settings.position)} />
      <Ripples ripples={ripples} showButton={settings.showClickButton} />
    </div>
  );
}
