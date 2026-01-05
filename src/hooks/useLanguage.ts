/**
 * @file useLanguage.ts
 * @description Hook to access translations and change language
 */

import { useSettingsStore } from '../store/useSettingsStore';
import { translations, Language } from '../constants/translations';

export const useLanguage = () => {
  const { language, setLanguage } = useSettingsStore();

  const t = (key: string, params?: Record<string, string>) => {
    const keys = key.split('.');
    let value: any = translations[language];

    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        return key; // Key not found
      }
    }

    if (typeof value === 'string' && params) {
      Object.keys(params).forEach((paramKey) => {
        value = value.replace(`{{${paramKey}}}`, params[paramKey]);
      });
    }

    return value || key;
  };

  return { language, setLanguage, t };
};


