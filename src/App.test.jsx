import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders identity and action controls', () => {
  render(<App />);
  expect(screen.getByText(/middle/i)).toBeDefined();
  expect(screen.getByRole('button', { name: /idle/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /clash/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /skill 3/i })).toBeDefined();
});
