import React from 'react';
import i18n from '../i18n';

export default function LanguageSwitcher() {
  return (
    <select onChange={(e) => { i18n.changeLanguage(e.target.value); localStorage.setItem('lang', e.target.value); }} defaultValue={i18n.language}>
      <option value='en'>English</option><option value='rw'>Kinyarwanda</option><option value='fr'>Français</option><option value='sw'>Kiswahili</option>
    </select>
  );
}
