import type {Language, TranslationData} from '../../type/Interface.ts';
import en from './en.json';
import pt from './pt.json';
import es from './es.json';

const translations: Record<Language, TranslationData> = {en, pt, es};

export const isLanguage = (value: string | null): value is Language =>
    value !== null && Object.keys(translations).includes(value);

export default translations;
