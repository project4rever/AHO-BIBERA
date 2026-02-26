import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AfricanButton from '../components/AfricanButton';
import '../i18n';

test('renders and handles click', () => {
  const click = jest.fn();
  render(<AfricanButton onClick={click} />);
  fireEvent.click(screen.getByRole('button'));
  expect(click).toHaveBeenCalled();
});
