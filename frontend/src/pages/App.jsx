import React, { useState } from 'react';
import '../i18n';
import { useTranslation } from 'react-i18next';
import AfricanButton from '../components/AfricanButton';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { adminBypass } from '../services/api';

export default function App() {
  const { t } = useTranslation();
  const [token, setToken] = useState('');
  return (
    <div>
      <h1>AHO BIBERA</h1>
      <LanguageSwitcher />
      <h2>{t('dashboard')}</h2>
      <AfricanButton onClick={async () => { const res = await adminBypass(); setToken(res.data.accessToken); }} />
      <p data-testid='token-preview'>{token ? token.slice(0, 8) : 'not logged in'}</p>
    </div>
  );
}
