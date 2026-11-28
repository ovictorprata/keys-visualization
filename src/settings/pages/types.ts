import type { DeepPartial } from '../../shared/api';
import type { Settings } from '../../shared/settings';

export interface PageProps {
  settings: Settings;
  onChange: (patch: DeepPartial<Settings>) => void;
}
