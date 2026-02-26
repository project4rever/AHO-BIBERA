import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { resources } from './translations';

const saved = localStorage.getItem('lang') || 'en';

i18n.use(initReactI18next).init({ resources, lng: saved, interpolation: { escapeValue: true } });

export default i18n;
