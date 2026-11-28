import type { Lang } from '../languages';
import { de } from './de';
import { en, type Messages } from './en';
import { es } from './es';
import { fr } from './fr';
import { id } from './id';
import { it } from './it';
import { ja } from './ja';
import { ko } from './ko';
import { nl } from './nl';
import { pl } from './pl';
import { ptBR } from './pt-BR';
import { ru } from './ru';
import { tr } from './tr';
import { uk } from './uk';
import { zhCN } from './zh-CN';

export const MESSAGES: Record<Lang, Messages> = {
  en,
  'pt-BR': ptBR,
  es,
  fr,
  de,
  it,
  nl,
  pl,
  ru,
  uk,
  tr,
  ja,
  ko,
  'zh-CN': zhCN,
  id,
};
