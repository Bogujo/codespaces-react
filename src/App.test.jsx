import { expect, test } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders identity and action controls', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /middle outis/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /meursault/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /sinclair/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /^idle$/i })).toBeDefined();
  expect(screen.queryByRole('button', { name: /clash/i })).toBeNull();
  expect(screen.getByRole('button', { name: /acquisition/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /skills/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /^combat$/i })).toBeDefined();
});

test('switches identities and plays their character-specific skill animations', () => {
  const { container } = render(<App />);
  const videoSource = () => container.querySelector('.character video').getAttribute('src');

  fireEvent.click(screen.getByRole('button', { name: /meursault/i }));
  expect(screen.getByRole('button', { name: /^acquisition$/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /^uptie iii$/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /^combat$/i })).toBeDefined();
  fireEvent.click(screen.getByRole('button', { name: /^skills$/i }));
  expect(videoSource()).toBe('/outis/meursault/skill1.mp4');
  fireEvent.click(screen.getByRole('button', { name: /acupuncture/i }));
  expect(videoSource()).toBe('/outis/meursault/skill2.mp4');

  fireEvent.click(screen.getByRole('button', { name: /sinclair/i }));
  expect(screen.getByRole('button', { name: /^acquisition$/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /^e\.g\.o skills$/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /^combat$/i })).toBeDefined();
  fireEvent.click(screen.getByRole('button', { name: /^skills$/i }));
  expect(videoSource()).toBe('/outis/sinclair/skill1.mp4');
  fireEvent.click(screen.getByRole('button', { name: /sunset blade/i }));
  expect(videoSource()).toBe('/outis/sinclair/skill2.mp4');

  fireEvent.click(screen.getByRole('button', { name: /^e\.g\.o skills$/i }));
  fireEvent.click(screen.getByRole('button', { name: /high noon/i }));
  expect(videoSource()).toBe('/outis/sinclair/skill3-high-noon.mp4');
  fireEvent.click(screen.getByRole('button', { name: /rekindled strike/i }));
  expect(container.querySelector('.character img').getAttribute('src')).toBe('/outis/sinclair/skill3-rekindled.gif');
});

test('plays local acquisition and uptie animations without native player controls', () => {
  const { container } = render(<App />);
  const video = () => container.querySelector('.character video');

  for (const [identity, prefix, still, teaser] of [
    ['meursault', '/outis/meursault', '/outis/meursault/acquisition-still.jpg', '/outis/meursault/teaser.jpg'],
    ['sinclair', '/outis/sinclair', '/outis/sinclair/acquisition-still.png', '/outis/sinclair/teaser.png'],
  ]) {
    fireEvent.click(screen.getByRole('button', { name: new RegExp(identity, 'i') }));

    fireEvent.click(screen.getByRole('button', { name: /^acquisition$/i }));
    expect(video().getAttribute('src')).toBe(`${prefix}/acquisition.mp4`);
    expect(video().controls).toBe(false);
    expect(video().hasAttribute('controls')).toBe(false);
    expect(video().loop).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: /acquisition still/i }));
    expect(container.querySelector('.character img').getAttribute('src')).toBe(still);
    fireEvent.click(screen.getByRole('button', { name: /^teaser$/i }));
    expect(container.querySelector('.character img').getAttribute('src')).toBe(teaser);

    fireEvent.click(screen.getByRole('button', { name: /^uptie iii$/i }));
    expect(video().getAttribute('src')).toBe(`${prefix}/uptie.mp4`);
    expect(video().controls).toBe(false);
  }
});

test('shows only each identity’s own combat sprites and defense animations', () => {
  const { container } = render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /meursault/i }));
  fireEvent.click(screen.getByRole('button', { name: /^combat$/i }));
  expect(screen.getByRole('button', { name: /^defense$/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /^guard$/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /^moving$/i })).toBeDefined();
  fireEvent.click(screen.getByRole('button', { name: /^defense$/i }));
  expect(container.querySelector('.character video').getAttribute('src')).toBe('/outis/meursault/defense1.mp4');
  fireEvent.click(screen.getByRole('button', { name: /^defense 2$/i }));
  expect(container.querySelector('.character video').getAttribute('src')).toBe('/outis/meursault/defense2.mp4');

  fireEvent.click(screen.getByRole('button', { name: /sinclair/i }));
  fireEvent.click(screen.getByRole('button', { name: /^combat$/i }));
  expect(screen.getByRole('button', { name: /^defense$/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /defense \(e\.g\.o\)/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /^guard$/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /^moving$/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /guard \(e\.g\.o\)/i })).toBeDefined();
  fireEvent.click(screen.getByRole('button', { name: /defense \(e\.g\.o\)/i }));
  expect(container.querySelector('.character video').getAttribute('src')).toBe('/outis/sinclair/defense-b.mp4');
});

test('shows a visible error instead of silently substituting idle when media fails', () => {
  const { container } = render(<App />);
  fireEvent.error(container.querySelector('.character img'));
  expect(screen.getByRole('alert').textContent).toMatch(/animation failed to load/i);
});
