import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import LanguageSwitcher from '../components/LanguageSwitcher';
import '../i18n';

test('changes language', () => {
  render(<LanguageSwitcher />);
  fireEvent.change(screen.getByRole('combobox'), { target: { value: 'fr' } });
  expect(localStorage.getItem('lang')).toBe('fr');
});
