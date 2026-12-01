import { en } from './en';
import type { TranslationKey } from './en';
import { tr } from './tr';

export type { TranslationKey };

export type Language = 'en' | 'tr';

export const translations: Record<Language, Record<TranslationKey, string>> = { en, tr };
