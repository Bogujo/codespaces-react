import './App.css';
import { useState } from 'react';

const characters = [
  {
    id: 'outis',
    name: 'Outis',
    title: 'The Middle',
    faction: 'The Middle',
    portrait: '/outis/idle.gif',
    heading: 'MIDDLE',
    categories: [
      {
        id: 'idle',
        label: 'Idle',
        actions: [
          { id: 'idle-normal', label: 'Normal', src: '/outis/idle.gif', type: 'image' },
          { id: 'idle-first-seal', label: '1st Seal', src: '/outis/idle-first-seal.gif', type: 'image' },
          { id: 'idle-second-seal', label: '2nd Seal', src: '/outis/idle-second-seal.gif', type: 'image' },
          { id: 'idle-lavateinn', label: 'Laevateinn', src: '/outis/idle-lavateinn.gif', type: 'image' },
        ],
      },
      {
        id: 'skills',
        label: 'Skills',
        actions: [
          { id: 'skill-1', label: 'Skill 1', number: '1', src: '/outis/skill1.gif', type: 'image' },
          { id: 'skill-2', label: 'Skill 2', number: '2', src: '/outis/skill2.gif', type: 'image' },
          { id: 'skill-3', label: 'Skill 3', number: '3', src: '/outis/skill3.gif', type: 'image' },
        ],
      },
      { id: 'acquisition', label: 'Acquisition', actions: [{ id: 'acquisition', label: 'Acquisition', src: '/outis/acquisition.mp4', type: 'video' }] },
      { id: 'uptie', label: 'Uptie III', actions: [{ id: 'uptie', label: 'Uptie III', src: '/outis/uptie.mp4', type: 'video' }] },
      {
        id: 'combat',
        label: 'Combat',
        actions: [
          { id: 'hurt', label: 'Hurt', src: '/outis/hurt.png', type: 'image' },
          { id: 'evade', label: 'Evade', src: '/outis/evade.png', type: 'image' },
          { id: 'guard', label: 'Guard', src: '/outis/guard.png', type: 'image' },
          { id: 'moving', label: 'Moving', src: '/outis/moving.png', type: 'image' },
          { id: 'defense-a', label: 'Defense A', src: '/outis/defense-a.mp4', type: 'video' },
          { id: 'defense-b', label: 'Defense B', src: '/outis/defense-b.mp4', type: 'video' },
        ],
      },
    ],
  },
  {
    id: 'meursault',
    name: 'Meursault',
    title: 'Blade Lineage',
    faction: 'Blade Lineage',
    portrait: '/outis/meursault/idle.gif',
    fallback: '/outis/meursault/idle.gif',
    heading: 'BLADE LINEAGE',
    categories: [
      {
        id: 'idle',
        label: 'Idle',
        actions: [
          { id: 'idle-animation', label: 'Idle Animation', src: '/outis/meursault/idle.gif', type: 'image' },
          { id: 'idle-sprite', label: 'Idle Sprite', src: '/outis/meursault/idle-sprite.png', type: 'image' },
        ],
      },
      {
        id: 'skills',
        label: 'Skills',
        actions: [
          { id: 'skill-1', label: 'Draw of the Sword', number: '1', src: '/outis/meursault/skill1.mp4', type: 'video' },
          { id: 'skill-2', label: 'Acupuncture', number: '2', src: '/outis/meursault/skill2.mp4', type: 'video' },
          { id: 'skill-3', label: 'Yield My Flesh', number: '3', src: '/outis/meursault/skill3.mp4', type: 'video' },
        ],
      },
      {
        id: 'acquisition',
        label: 'Acquisition',
        actions: [
          { id: 'acquisition', label: 'Acquisition Video', src: '/outis/meursault/acquisition.mp4', type: 'video' },
          { id: 'acquisition-still', label: 'Acquisition Still', src: '/outis/meursault/acquisition-still.jpg', type: 'image' },
          { id: 'teaser', label: 'Teaser', src: '/outis/meursault/teaser.jpg', type: 'image' },
        ],
      },
      {
        id: 'uptie',
        label: 'Uptie III',
        actions: [{ id: 'uptie', label: 'Uptie III', src: '/outis/meursault/uptie.mp4', type: 'video' }],
      },
      {
        id: 'combat',
        label: 'Combat',
        actions: [
          { id: 'hurt', label: 'Hurt', src: '/outis/meursault/hurt.png', type: 'image' },
          { id: 'evade', label: 'Evade', src: '/outis/meursault/evade.png', type: 'image' },
          { id: 'guard', label: 'Guard', src: '/outis/meursault/guard.png', type: 'image' },
          { id: 'moving', label: 'Moving', src: '/outis/meursault/moving.png', type: 'image' },
          { id: 'defense-1', label: 'Defense', src: '/outis/meursault/defense1.mp4', type: 'video' },
          { id: 'defense-2', label: 'Defense 2', src: '/outis/meursault/defense2.mp4', type: 'video' },
        ],
      },
    ],
  },
  {
    id: 'sinclair',
    name: 'Sinclair',
    title: 'Dawn Office',
    faction: 'Dawn Office',
    portrait: '/outis/sinclair/idle.gif',
    fallback: '/outis/sinclair/idle.gif',
    heading: 'DAWN OFFICE',
    categories: [
      {
        id: 'idle',
        label: 'Idle',
        actions: [
          { id: 'idle-normal', label: 'Idle Animation', src: '/outis/sinclair/idle.gif', type: 'image' },
          { id: 'idle-ego', label: 'E.G.O Idle Animation', src: '/outis/sinclair/ego-idle.gif', type: 'image' },
          { id: 'idle-sprite', label: 'Idle Sprite', src: '/outis/sinclair/idle-sprite.png', type: 'image' },
          { id: 'idle-ego-sprite', label: 'E.G.O Idle Sprite', src: '/outis/sinclair/ego-idle-sprite.png', type: 'image' },
          { id: 'idle-ego-sprite-2', label: 'E.G.O Idle Sprite 2', src: '/outis/sinclair/ego-idle-sprite-2.png', type: 'image' },
        ],
      },
      {
        id: 'skills',
        label: 'Skills',
        actions: [
          { id: 'skill-1', label: 'Fierce Charge', number: '1', src: '/outis/sinclair/skill1.mp4', type: 'video' },
          { id: 'skill-2', label: 'Sunset Blade', number: '2', src: '/outis/sinclair/skill2.mp4', type: 'video' },
          { id: 'skill-3', label: 'Stigmatize', number: '3', src: '/outis/sinclair/skill3.mp4', type: 'video' },
        ],
      },
      {
        id: 'ego-skills',
        label: 'E.G.O Skills',
        actions: [
          { id: 'skill-1-ego', label: 'Fierce Charge (E.G.O)', number: '1', src: '/outis/sinclair/skill1-ego.mp4', type: 'video' },
          { id: 'skill-2-ego', label: 'Sunset Blade (E.G.O)', number: '2', src: '/outis/sinclair/skill2-ego.mp4', type: 'video' },
          { id: 'skill-3-ego', label: 'Blazing Strike', number: '3', src: '/outis/sinclair/skill3-ego.mp4', type: 'video' },
          { id: 'skill-3-high-noon', label: 'Blazing Strike (High Noon)', number: '3', src: '/outis/sinclair/skill3-high-noon.mp4', type: 'video' },
          { id: 'skill-3-sunset', label: 'Blazing Strike (Sunset)', number: '3', src: '/outis/sinclair/skill3-blazing-sunset.mp4', type: 'video' },
          { id: 'skill-3-rekindled', label: 'Rekindled Strike', number: '3', src: '/outis/sinclair/skill3-rekindled.gif', type: 'image' },
        ],
      },
      {
        id: 'acquisition',
        label: 'Acquisition',
        actions: [
          { id: 'acquisition', label: 'Acquisition Video', src: '/outis/sinclair/acquisition.mp4', type: 'video' },
          { id: 'acquisition-still', label: 'Acquisition Still', src: '/outis/sinclair/acquisition-still.png', type: 'image' },
          { id: 'teaser', label: 'Teaser', src: '/outis/sinclair/teaser.png', type: 'image' },
        ],
      },
      {
        id: 'uptie',
        label: 'Uptie III',
        actions: [{ id: 'uptie', label: 'Uptie III', src: '/outis/sinclair/uptie.mp4', type: 'video' }],
      },
      {
        id: 'combat',
        label: 'Combat',
        actions: [
          { id: 'hurt', label: 'Hurt', src: '/outis/sinclair/hurt.png', type: 'image' },
          { id: 'evade', label: 'Evade', src: '/outis/sinclair/evade.png', type: 'image' },
          { id: 'guard', label: 'Guard', src: '/outis/sinclair/guard.png', type: 'image' },
          { id: 'moving', label: 'Moving', src: '/outis/sinclair/moving.png', type: 'image' },
          { id: 'ego-hurt', label: 'Hurt (E.G.O)', src: '/outis/sinclair/ego-hurt.png', type: 'image' },
          { id: 'ego-evade', label: 'Evade (E.G.O)', src: '/outis/sinclair/ego-evade.png', type: 'image' },
          { id: 'ego-guard', label: 'Guard (E.G.O)', src: '/outis/sinclair/ego-guard.png', type: 'image' },
          { id: 'ego-moving', label: 'Moving (E.G.O)', src: '/outis/sinclair/ego-moving.png', type: 'image' },
          { id: 'defense', label: 'Defense', src: '/outis/sinclair/defense-a.mp4', type: 'video' },
          { id: 'defense-ego', label: 'Defense (E.G.O)', src: '/outis/sinclair/defense-b.mp4', type: 'video' },
        ],
      },
    ],
  },
];

function App() {
  const [characterId, setCharacterId] = useState('outis');
  const [categoryId, setCategoryId] = useState('idle');
  const [actionId, setActionId] = useState('idle-normal');
  const [motionKey, setMotionKey] = useState(0);
  const [mediaFailed, setMediaFailed] = useState(false);

  const character = characters.find((item) => item.id === characterId);
  const category = character.categories.find((item) => item.id === categoryId);
  const action = category.actions.find((item) => item.id === actionId) || category.actions[0];

  const selectCharacter = (nextCharacter) => {
    setCharacterId(nextCharacter.id);
    setCategoryId(nextCharacter.categories[0].id);
    setActionId(nextCharacter.categories[0].actions[0].id);
    setMotionKey((key) => key + 1);
    setMediaFailed(false);
  };

  const selectCategory = (nextCategory) => {
    setCategoryId(nextCategory.id);
    setActionId(nextCategory.actions[0].id);
    setMotionKey((key) => key + 1);
    setMediaFailed(false);
  };

  const playAction = (nextAction) => {
    setActionId(nextAction.id);
    setMotionKey((key) => key + 1);
    setMediaFailed(false);
  };

  return (
    <div className="limbus-page">
      <nav className="character-select" aria-label="Identity selection">
        {characters.map((item) => (
          <button
            type="button"
            key={item.id}
            className={`character-card ${characterId === item.id ? 'active' : ''}`}
            onClick={() => selectCharacter(item)}
            aria-label={`${item.name}, ${item.faction}`}
          >
            <img
              src={item.portrait}
              alt=""
              draggable="false"
              onError={(event) => {
                event.currentTarget.src = item.fallback || '/outis/idle.gif';
              }}
            />
            <span className="character-info">
              <strong>{item.name}</strong>
              <small>{item.faction}</small>
            </span>
          </button>
        ))}
      </nav>

      <main className="showcase">
        <div className="title-block">
          <p className="eyebrow">Identity Showcase</p>
          <h1>{character.heading} <span>{character.name}</span></h1>
        </div>

        <section className="stage" aria-label={`${character.name} animation preview`}>
          <div className="moon" />
          <div className="stage-line" />
          <div className="speed-lines" />

          <div
            key={motionKey}
            className={`character action-${action.id}`}
            aria-label={`${character.name} ${action.label} animation`}
          >
            {mediaFailed ? (
              <div className="media-error" role="alert">Animation failed to load</div>
            ) : action.type === 'video' ? (
              <video
                key={motionKey}
                src={action.src}
                autoPlay
                loop
                muted
                preload="auto"
                playsInline
                onError={() => setMediaFailed(true)}
              />
            ) : (
              <img
                src={action.src}
                alt=""
                draggable="false"
                onError={() => setMediaFailed(true)}
              />
            )}
          </div>

          <div className="floor-shadow" />
        </section>

        <nav className="category-menu" aria-label="Animation categories">
          {character.categories.map((item) => (
            <button
              type="button"
              key={item.id}
              className={categoryId === item.id ? 'active' : ''}
              onClick={() => selectCategory(item)}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {category.actions.length > 1 && (
          <nav className="action-menu" aria-label="Character actions">
            {category.actions.map((item) => (
              <button
                type="button"
                key={item.id}
                className={action.id === item.id ? 'active' : ''}
                onClick={() => playAction(item)}
              >
                {item.number && <strong>{item.number}</strong>}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        )}
      </main>
    </div>
  );
}

export default App;
