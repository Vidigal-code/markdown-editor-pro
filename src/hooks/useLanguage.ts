import {useState} from 'react';
import {isLanguage} from '../assets/lang/index.ts';
import {getDefaultLanguage} from '../assets/layouts/index.ts';
import {storageKeys} from '../config/storageKeys.ts';
import type {Language} from '../type/Interface.ts';

export const useLanguage = () => {
    const [language, setLanguage] = useState<Language>(() => {
        const savedLanguage = localStorage.getItem(storageKeys.language);
        return isLanguage(savedLanguage) ? savedLanguage : getDefaultLanguage();
    });

    const selectLanguage = (nextLanguage: Language): void => {
        setLanguage(nextLanguage);
        localStorage.setItem(storageKeys.language, nextLanguage);
    };

    return {language, selectLanguage};
};
