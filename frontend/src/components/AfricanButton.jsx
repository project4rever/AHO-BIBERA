import React from 'react';
import { useTranslation } from 'react-i18next';

export default function AfricanButton({ onClick }) {
  const { t } = useTranslation();
  return (
    <button onClick={onClick} style={{ background: '#008751', color: '#FCD116', borderRadius: 30, padding: 12, fontWeight: 'bold' }}>
      {t('africanButton')}
    </button>
  );
}
