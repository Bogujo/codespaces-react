import { expect, test, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const renderApp = () => {
  const result = render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Понятно, продолжить' }));
  return result;
};

test('shows the fan-project disclaimer on startup and closes after acknowledgement', () => {
  const { unmount } = render(<App />);
  const dialog = screen.getByRole('dialog', { name: 'Неофициальный фан-проект' });

  expect(dialog.textContent).toMatch(/GitHub Copilot в GitHub Codespaces/);
  expect(dialog.textContent).toMatch(/Project Moon/i);
  expect(dialog.textContent).toMatch(/не связан.+не одобрен.+не спонсируется/i);
  fireEvent.click(screen.getByRole('button', { name: 'Понятно, продолжить' }));
  expect(screen.queryByRole('dialog')).toBeNull();

  unmount();
  render(<App />);
  expect(screen.getByRole('dialog', { name: 'Неофициальный фан-проект' })).toBeDefined();
});

test('renders identity and action controls', () => {
  renderApp();
  expect(screen.getByRole('tab', { name: 'IDENTITY', selected: true })).toBeDefined();
  expect(screen.getByRole('tab', { name: 'EGO', selected: false })).toBeDefined();
  expect(screen.getByRole('heading', { name: /middle outis/i })).toBeDefined();
  expect(screen.getByRole('button', { name: 'Meursault, Blade Lineage' })).toBeDefined();
  expect(screen.getByRole('button', { name: 'Meursault, Thumb Capo IIII' })).toBeDefined();
  expect(screen.getByRole('button', { name: /sinclair/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /rodion/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /^idle$/i })).toBeDefined();
  expect(screen.queryByRole('button', { name: /clash/i })).toBeNull();
  expect(screen.getByRole('button', { name: /acquisition/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /skills/i })).toBeDefined();
  expect(screen.getByRole('button', { name: /^combat$/i })).toBeDefined();
});

test('switches between Identity and the EGO catalog while preserving Identity selection', () => {
  renderApp();

  fireEvent.click(screen.getByRole('tab', { name: 'EGO' }));
  expect(screen.getByRole('tab', { name: 'EGO', selected: true })).toBeDefined();
  expect(screen.getByRole('navigation', { name: 'Select a Sinner' })).toBeDefined();
  expect(screen.getByRole('heading', { name: 'Sunshower', level: 1 })).toBeDefined();
  expect(screen.queryByRole('navigation', { name: 'Identity selection' })).toBeNull();

  fireEvent.click(screen.getByRole('button', { name: 'Gregor' }));
  expect(screen.getByRole('heading', { name: 'Legerdemain', level: 2 })).toBeDefined();
  expect(screen.getByRole('article').textContent).toMatch(/ZAYIN/);
  expect(screen.getByRole('article').textContent).toMatch(/Gluttony/);

  fireEvent.click(screen.getByRole('tab', { name: 'IDENTITY' }));
  expect(screen.getByRole('tab', { name: 'IDENTITY', selected: true })).toBeDefined();
  expect(screen.getByRole('navigation', { name: 'Identity selection' })).toBeDefined();
  expect(screen.getByRole('heading', { name: /middle outis/i })).toBeDefined();
});

test('lists all Faust E.G.O by current danger level and links entries to the wiki', () => {
  const { container } = renderApp();
  fireEvent.click(screen.getByRole('tab', { name: 'EGO' }));
  fireEvent.click(screen.getByRole('button', { name: 'Faust' }));

  const riskTabs = screen.getByRole('tablist', { name: 'Faust E.G.O danger levels' });
  expect(Array.from(riskTabs.querySelectorAll('button'), (button) => button.textContent)).toEqual([
    'ZAYIN1',
    'TETH3',
    'HE5',
    'WAW2',
  ]);

  const egoSelector = () => container.querySelector('.ego-option-select');
  expect(egoSelector().textContent).toContain('Fluid Sac');
  expect(egoSelector().textContent).toContain('Ardor Blossom Star');
  expect(egoSelector().textContent).toContain('Command: Meltdown');
  expect(egoSelector().textContent).toContain('Telepole');
  expect(egoSelector().textContent).toContain('Thoracalgia');

  fireEvent.click(riskTabs.querySelector('.risk-teth'));
  expect(egoSelector().textContent).toBe('9:2Hex NailLasso');
  fireEvent.click(riskTabs.querySelector('.risk-zayin'));
  expect(egoSelector().textContent).toBe('Representation Emitter');
  expect(screen.getByRole('heading', { name: 'Representation Emitter', level: 2 })).toBeDefined();
  expect(screen.getByRole('link', { name: 'Страница на Limbus Wiki' }).getAttribute('href')).toBe(
    'https://limbuscompany.wiki.gg/wiki/Representation%20Emitter%20Faust',
  );
  expect(container.querySelector('.ego-stage video').getAttribute('src')).toBe(
    'https://limbuscompany.wiki.gg/images/Representation_Emitter_Faust_Skill.mp4',
  );
  fireEvent.click(riskTabs.querySelector('.risk-waw'));
  expect(egoSelector().textContent).toBe('EverlastingHollow');
});

test('links every Faust E.G.O animation video to its Wiki file page', () => {
  const { container } = renderApp();
  fireEvent.click(screen.getByRole('tab', { name: 'EGO' }));
  fireEvent.click(screen.getByRole('button', { name: 'Faust' }));

  const videosByEgo = {
    'Fluid Sac': [
      'Fluid Sac Faust_Skill_Awakening.mp4',
      'Fluid Sac Faust_Skill_Corrosion.mp4',
    ],
    'Representation Emitter': ['Representation Emitter Faust_Skill.mp4'],
    '9:2': ['9-2 Faust_Skill_Awakening.mp4', '9-2 Faust_Skill_Corrosion.mp4'],
    'Hex Nail': ['Hex Nail Faust_Skill_Awakening.mp4', 'Hex Nail Faust_Skill_Corrosion.mp4'],
    Lasso: ['Lasso Faust_Skill_Awakening.mp4', 'Lasso Faust_Skill_Corrosion.mp4'],
    'Ardor Blossom Star': [
      'Ardor Blossom Star Faust_Skill_Awakening.mp4',
      'Ardor Blossom Star Faust_Skill_Corrosion.mp4',
    ],
    'Command: Meltdown': [
      'Command_Meltdown_Faust_Skill_Awakening.mp4',
      'Command_Meltdown_Faust_Skill_Corrosion.mp4',
    ],
    Telepole: ['Telepole Faust_Skill_Awakening.mp4', 'Telepole Faust_Skill_Corrosion.mp4'],
    Thoracalgia: [
      'Thoracalgia Faust_Skill_Awakening.mp4',
      'Thoracalgia Faust_Skill_Corrosion.mp4',
    ],
    Everlasting: [
      'Everlasting Faust_Skill_Awakening.mp4',
      'Everlasting Faust_Skill_Corrosion.mp4',
    ],
    Hollow: [
      'Hollow Faust_Skill_Awakening 1.mp4',
      'Hollow Faust_Skill_Awakening 2.mp4',
      'Hollow Faust_Skill_Corrosion.mp4',
    ],
  };
  const riskByEgo = {
    'Fluid Sac': 'he',
    'Representation Emitter': 'zayin',
    '9:2': 'teth',
    'Hex Nail': 'teth',
    Lasso: 'teth',
    'Ardor Blossom Star': 'he',
    'Command: Meltdown': 'he',
    Telepole: 'he',
    Thoracalgia: 'he',
    Everlasting: 'waw',
    Hollow: 'waw',
  };
  const acquisitionByEgo = {
    'Fluid Sac': 'Fluid Sac Faust Acquisition Video.mp4',
    '9:2': '9-2 Faust Acquisition Video.mp4',
    'Hex Nail': 'Hex Nail Faust Acquisition Video.mp4',
    Lasso: 'Lasso Faust Acquisition Video.mp4',
    'Ardor Blossom Star': 'Ardor Blossom Star Faust Acquisition Video.mp4',
    'Command: Meltdown': 'Command - Meltdown Faust Acquisition Video.mp4',
    Telepole: 'Telepole Faust Acquisition Video.mp4',
    Thoracalgia: 'Thoracalgia Faust Acquisition Video.mp4',
    Everlasting: 'Everlasting Faust Acquisition Video.mp4',
    Hollow: 'Hollow Faust Acquisition Video.mp4',
  };
  const riskTabs = screen.getByRole('tablist', { name: 'Faust E.G.O danger levels' });

  for (const [egoName, filenames] of Object.entries(videosByEgo)) {
    fireEvent.click(riskTabs.querySelector(`.risk-${riskByEgo[egoName]}`));
    fireEvent.click(screen.getByRole('button', { name: egoName, exact: true }));

    const links = Array.from(container.querySelectorAll('.ego-wiki-animation-links a'));
    const allFilenames = [...filenames, ...(acquisitionByEgo[egoName] ? [acquisitionByEgo[egoName]] : [])];
    expect(links).toHaveLength(allFilenames.length);
    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      allFilenames.map((filename) => `https://limbuscompany.wiki.gg/wiki/File:${encodeURIComponent(filename)}`),
    );
    expect(links.every((link) => link.getAttribute('target') === '_blank')).toBe(true);
  }
});

test('plays Wiki-hosted attack videos inline for every Faust E.G.O', () => {
  const { container } = renderApp();
  fireEvent.click(screen.getByRole('tab', { name: 'EGO' }));
  fireEvent.click(screen.getByRole('button', { name: 'Faust' }));

  const videosByEgo = {
    'Fluid Sac': ['/ego/faust/awakening.mp4', '/ego/faust/corrosion.mp4'],
    'Representation Emitter': ['Representation Emitter Faust_Skill.mp4'],
    '9:2': ['9-2 Faust_Skill_Awakening.mp4', '9-2 Faust_Skill_Corrosion.mp4'],
    'Hex Nail': ['Hex Nail Faust_Skill_Awakening.mp4', 'Hex Nail Faust_Skill_Corrosion.mp4'],
    Lasso: ['Lasso Faust_Skill_Awakening.mp4', 'Lasso Faust_Skill_Corrosion.mp4'],
    'Ardor Blossom Star': [
      'Ardor Blossom Star Faust_Skill_Awakening.mp4',
      'Ardor Blossom Star Faust_Skill_Corrosion.mp4',
    ],
    'Command: Meltdown': [
      'Command_Meltdown_Faust_Skill_Awakening.mp4',
      'Command_Meltdown_Faust_Skill_Corrosion.mp4',
    ],
    Telepole: ['Telepole Faust_Skill_Awakening.mp4', 'Telepole Faust_Skill_Corrosion.mp4'],
    Thoracalgia: [
      'Thoracalgia Faust_Skill_Awakening.mp4',
      'Thoracalgia Faust_Skill_Corrosion.mp4',
    ],
    Everlasting: [
      'Everlasting Faust_Skill_Awakening.mp4',
      'Everlasting Faust_Skill_Corrosion.mp4',
    ],
    Hollow: [
      'Hollow Faust_Skill_Awakening 1.mp4',
      'Hollow Faust_Skill_Awakening 2.mp4',
      'Hollow Faust_Skill_Corrosion.mp4',
    ],
  };
  const riskByEgo = {
    'Fluid Sac': 'he',
    'Representation Emitter': 'zayin',
    '9:2': 'teth',
    'Hex Nail': 'teth',
    Lasso: 'teth',
    'Ardor Blossom Star': 'he',
    'Command: Meltdown': 'he',
    Telepole: 'he',
    Thoracalgia: 'he',
    Everlasting: 'waw',
    Hollow: 'waw',
  };
  const acquisitionByEgo = {
    'Fluid Sac': 'Fluid Sac Faust Acquisition Video.mp4',
    '9:2': '9-2 Faust Acquisition Video.mp4',
    'Hex Nail': 'Hex Nail Faust Acquisition Video.mp4',
    Lasso: 'Lasso Faust Acquisition Video.mp4',
    'Ardor Blossom Star': 'Ardor Blossom Star Faust Acquisition Video.mp4',
    'Command: Meltdown': 'Command - Meltdown Faust Acquisition Video.mp4',
    Telepole: 'Telepole Faust Acquisition Video.mp4',
    Thoracalgia: 'Thoracalgia Faust Acquisition Video.mp4',
    Everlasting: 'Everlasting Faust Acquisition Video.mp4',
    Hollow: 'Hollow Faust Acquisition Video.mp4',
  };
  const riskTabs = screen.getByRole('tablist', { name: 'Faust E.G.O danger levels' });

  for (const [egoName, videos] of Object.entries(videosByEgo)) {
    fireEvent.click(riskTabs.querySelector(`.risk-${riskByEgo[egoName]}`));
    fireEvent.click(screen.getByRole('button', { name: egoName, exact: true }));
    expect(container.querySelector('.ego-card-art img')).not.toBeNull();
    const video = container.querySelector('.ego-stage video');
    expect(video).not.toBeNull();
    expect(video.autoplay).toBe(true);
    expect(video.loop).toBe(true);
    if (egoName === 'Fluid Sac') {
      expect(video.getAttribute('src')).toBe(videos[0]);
      expect(container.querySelector('.ego-sprite-grid')).not.toBeNull();
      fireEvent.click(screen.getByRole('button', { name: 'Получение' }));
      expect(container.querySelector('.ego-stage video').getAttribute('src')).toBe('/ego/faust/acquisition.mp4');
      continue;
    }

    const animationButtons = Array.from(container.querySelectorAll('.ego-attack-menu button'));
    expect(animationButtons).toHaveLength(videos.length + (acquisitionByEgo[egoName] ? 1 : 0));
    for (const [index, filename] of videos.entries()) {
      fireEvent.click(animationButtons[index]);
      expect(container.querySelector('.ego-stage video').getAttribute('src')).toBe(
        `https://limbuscompany.wiki.gg/images/${encodeURIComponent(filename.replace(/ /g, '_'))}`,
      );
    }
    if (acquisitionByEgo[egoName]) {
      fireEvent.click(screen.getByRole('button', { name: 'Получение' }));
      expect(container.querySelector('.ego-stage video').getAttribute('src')).toBe(
        `https://limbuscompany.wiki.gg/images/${encodeURIComponent(acquisitionByEgo[egoName].replace(/ /g, '_'))}`,
      );
    }
    expect(container.querySelector('.ego-sprite-gallery')).toBeNull();
  }
});

test('provides a wiki EGO with awakening and corrosion animation for every Sinner', () => {
  const { container } = renderApp();
  fireEvent.click(screen.getByRole('tab', { name: 'EGO' }));
  const videoSource = () => container.querySelector('.ego-stage video').getAttribute('src').split('?')[0];

  const sinnerEgos = [
    ['Yi Sang', 'Sunshower', 'yi-sang'],
    ['Faust', 'Fluid Sac', 'faust'],
    ['Don Quixote', 'Telepole', 'don-quixote'],
    ['Ryōshū', '4th Match Flame', 'ryoshu'],
    ['Meursault', 'Regret', 'meursault'],
    ['Hong Lu', 'Cavernous Wailing', 'hong-lu'],
    ['Heathcliff', 'Telepole', 'heathcliff'],
    ['Ishmael', 'Ardor Blossom Star', 'ishmael'],
    ['Rodion', 'Rime Shank', 'rodion'],
    ['Sinclair', 'Impending Day', 'sinclair'],
    ['Outis', 'Ebony Stem', 'outis'],
    ['Gregor', 'Legerdemain', 'gregor'],
  ];

  expect(container.querySelectorAll('.ego-sinner-button')).toHaveLength(sinnerEgos.length);
  for (const [sinner, ego, slug] of sinnerEgos) {
    fireEvent.click(screen.getByRole('button', { name: sinner }));
    expect(screen.getByRole('heading', { name: ego, level: 2 })).toBeDefined();
    expect(videoSource()).toMatch(/\/ego\/[^/]+\/awakening\.mp4$/);
    expect(container.querySelector('.ego-sprite-grid').textContent).toMatch(/Обычная форма/);
    expect(container.querySelector('.ego-sprite-grid img').getAttribute('src').split('?')[0]).toMatch(new RegExp(`/${slug}/idle-sprite\\.png$`));
    fireEvent.click(screen.getByRole('button', { name: 'Коррозия' }));
    expect(videoSource()).toMatch(/\/ego\/[^/]+\/corrosion\.mp4$/);
    expect(container.querySelector('.ego-sprite-grid figure:nth-child(2) img').getAttribute('src').split('?')[0]).toMatch(new RegExp(`/${slug}/corrosion-idle-sprite\\.png$`));
    fireEvent.click(screen.getByRole('button', { name: 'Получение' }));
    expect(videoSource()).toMatch(new RegExp(`/${slug}/acquisition\\.mp4$`));
    fireEvent.click(screen.getByRole('button', { name: 'Idle коррозии' }));
    expect(container.querySelector('.ego-stage-image').getAttribute('src').split('?')[0]).toMatch(new RegExp(`/${slug}/corrosion-idle\\.gif$`));
    const sinnerPortraitSrc = container.querySelector('.ego-sinner-button.active img').getAttribute('src');
    expect(sinnerPortraitSrc).toMatch(new RegExp(`/${slug}/sinner\\.png$`));
  }

  fireEvent.click(screen.getByRole('button', { name: 'Обычная атака' }));
  const failedVideo = container.querySelector('.ego-stage video');
  const failedVideoSrc = failedVideo.getAttribute('src');
  Object.defineProperty(failedVideo, 'error', { configurable: true, value: { code: 4 } });
  fireEvent.error(failedVideo);
  expect(screen.getByRole('alert').textContent).toMatch(/не удалось загрузить/i);
  expect(screen.getByRole('alert').textContent).toMatch(/ошибка 4/i);
  fireEvent.click(screen.getByRole('button', { name: 'Повторить загрузку' }));
  expect(container.querySelector('.ego-stage video')).not.toBe(failedVideo);
  expect(container.querySelector('.ego-stage video').getAttribute('src')).toBe(failedVideoSrc);
  fireEvent.click(screen.getByRole('button', { name: 'Yi Sang' }));
  expect(container.querySelector('.ego-stage video').getAttribute('src')).toBe('/ego/yi-sang/awakening.mp4');

  expect(container.querySelector('.ego-sinner-button.active img').getAttribute('src')).toBe('/ego/yi-sang/sinner.png');
  expect(container.querySelector('.ego-card-art img').getAttribute('src')).toBe('/ego/yi-sang/ego.png');
  expect(screen.getByRole('link', { name: 'Страница на Limbus Wiki' }).getAttribute('href')).toBe(
    'https://limbuscompany.wiki.gg/wiki/Sunshower%20Yi%20Sang',
  );
});

test('offers custom playback controls when browser autoplay is blocked', () => {
  const play = vi.spyOn(window.HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
  const { container } = renderApp();

  fireEvent.click(screen.getByRole('tab', { name: 'EGO' }));
  fireEvent.click(screen.getByRole('button', { name: 'Запустить анимацию' }));
  expect(play).toHaveBeenCalledTimes(1);
  expect(container.querySelector('.ego-stage video').hasAttribute('controls')).toBe(false);

  play.mockRestore();
});

test('switches identities and plays their character-specific skill animations', () => {
  const { container } = renderApp();
  const videoSource = () => container.querySelector('.character video').getAttribute('src');

  fireEvent.click(screen.getByRole('button', { name: 'Meursault, Blade Lineage' }));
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
  const { container } = renderApp();
  const video = () => container.querySelector('.character video');

  for (const [identity, prefix, still, teaser] of [
    ['blade lineage', '/outis/meursault', '/outis/meursault/acquisition-still.jpg', '/outis/meursault/teaser.jpg'],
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
  const { container } = renderApp();

  fireEvent.click(screen.getByRole('button', { name: 'Meursault, Blade Lineage' }));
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
  const { container } = renderApp();
  fireEvent.error(container.querySelector('.character img'));
  expect(screen.getByRole('alert').textContent).toMatch(/animation failed to load/i);
});

test('plays Rodion’s House of Spiders animations and identity-specific actions', () => {
  const { container } = renderApp();
  const videoSource = () => container.querySelector('.character video').getAttribute('src');

  fireEvent.click(screen.getByRole('button', { name: /rodion/i }));
  expect(screen.getByRole('heading', { name: /house of spiders rodion/i })).toBeDefined();
  expect(container.querySelector('.character img').getAttribute('src')).toBe('/outis/rodion/idle.gif');
  fireEvent.click(screen.getByRole('button', { name: /^idle sprite$/i }));
  expect(container.querySelector('.character img').getAttribute('src')).toBe('/outis/rodion/idle-sprite.png');

  fireEvent.click(screen.getByRole('button', { name: /^skills$/i }));
  expect(container.querySelector('.character img').getAttribute('src')).toBe('/outis/rodion/skill1.gif');
  fireEvent.click(screen.getByRole('button', { name: /sezionatura di coniglio/i }));
  expect(videoSource()).toBe('/outis/rodion/skill1-2.mp4');
  fireEvent.click(screen.getByRole('button', { name: /gladly blast/i }));
  expect(container.querySelector('.character img').getAttribute('src')).toBe('/outis/rodion/skill2.gif');
  fireEvent.click(screen.getByRole('button', { name: /3-2 disposal$/i }));
  expect(container.querySelector('.character img').getAttribute('src')).toBe('/outis/rodion/skill3.gif');
  fireEvent.click(screen.getByRole('button', { name: /disposal \(reload\)/i }));
  expect(videoSource()).toBe('/outis/rodion/disposal-reload.mp4');

  fireEvent.click(screen.getByRole('button', { name: /^acquisition$/i }));
  expect(videoSource()).toBe('/outis/rodion/acquisition.mp4');
  expect(screen.queryByRole('button', { name: /teaser|acquisition still|identity story/i })).toBeNull();

  fireEvent.click(screen.getByRole('button', { name: /^uptie iii$/i }));
  expect(videoSource()).toBe('/outis/rodion/uptie.mp4');
  fireEvent.click(screen.getByRole('button', { name: /uptied identity art/i }));
  expect(container.querySelector('.character img').getAttribute('src')).toBe('/outis/rodion/full-uptied.png');

  fireEvent.click(screen.getByRole('button', { name: /^combat$/i }));
  fireEvent.click(screen.getByRole('button', { name: /defense \(reload\)/i }));
  expect(videoSource()).toBe('/outis/rodion/defense1-reload.mp4');
});

test('keeps Rodion’s preview usable if a skill video cannot play', () => {
  const { container } = renderApp();

  fireEvent.click(screen.getByRole('button', { name: /rodion/i }));
  fireEvent.click(screen.getByRole('button', { name: /^skills$/i }));
  fireEvent.click(screen.getByRole('button', { name: /sezionatura di elefante/i }));
  fireEvent.error(container.querySelector('.character video'));
  expect(screen.getByRole('alert').textContent).toMatch(/animation failed to load/i);

  fireEvent.click(screen.getByRole('button', { name: /^combat$/i }));
  expect(container.querySelector('.character img').getAttribute('src')).toBe('/outis/rodion/hurt.png');
  expect(screen.queryByRole('alert')).toBeNull();
});

test('shows Thumb Capo Meursault’s own animations, variants, and combat sprites', () => {
  const { container } = renderApp();
  const videoSource = () => container.querySelector('.character video').getAttribute('src');

  fireEvent.click(screen.getByRole('button', { name: 'Meursault, Thumb Capo IIII' }));
  expect(screen.getByRole('heading', { name: /the thumb meursault/i })).toBeDefined();
  expect(container.querySelector('.character img').getAttribute('src')).toBe('/outis/thumb-capo-meursault/idle.gif');

  fireEvent.click(screen.getByRole('button', { name: /^skills$/i }));
  expect(videoSource()).toBe('/outis/thumb-capo-meursault/skill1a.mp4');
  fireEvent.error(container.querySelector('.character video'));
  expect(container.querySelector('.character img').getAttribute('src')).toBe('/outis/thumb-capo-meursault/skill1.gif');

  fireEvent.click(screen.getByRole('button', { name: /^savage rounds$/i }));
  expect(container.querySelector('.character img').getAttribute('src')).toBe('/outis/thumb-capo-meursault/hatless-reload.gif');
  fireEvent.click(screen.getByRole('button', { name: /^2 skill 2$/i }));
  expect(videoSource()).toBe('/outis/thumb-capo-meursault/skill2b.mp4');

  fireEvent.click(screen.getByRole('button', { name: /overheat/i }));
  expect(videoSource()).toBe('/outis/thumb-capo-meursault/skill1c.mp4');

  fireEvent.click(screen.getByRole('button', { name: /^combat$/i }));
  expect(container.querySelector('.character img').getAttribute('src')).toBe('/outis/thumb-capo-meursault/hurt.png');
  fireEvent.click(screen.getByRole('button', { name: /guard \(hatless\)/i }));
  expect(container.querySelector('.character img').getAttribute('src')).toBe('/outis/thumb-capo-meursault/hatless-guard.png');
  fireEvent.click(screen.getByRole('button', { name: /counter \(savage rounds\)/i }));
  expect(videoSource()).toBe('/outis/thumb-capo-meursault/defense-b.mp4');

  fireEvent.click(screen.getByRole('button', { name: /^acquisition$/i }));
  expect(videoSource()).toBe('/outis/thumb-capo-meursault/acquisition.mp4');
  fireEvent.click(screen.getByRole('button', { name: /identity art/i }));
  expect(container.querySelector('.character img').getAttribute('src')).toBe('/outis/thumb-capo-meursault/full.png');
  fireEvent.click(screen.getByRole('button', { name: /^uptie iii$/i }));
  expect(videoSource()).toBe('/outis/thumb-capo-meursault/uptie.mp4');
});
