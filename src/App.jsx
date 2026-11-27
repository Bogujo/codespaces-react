import './App.css';
import { useState } from 'react';

const actions = [
  { id: 'idle', label: 'Idle', number: null },
  { id: 'clash', label: 'Clash', number: null },
  { id: '1', label: 'Skill 1', number: '1' },
  { id: '2', label: 'Skill 2', number: '2' },
  { id: '3', label: 'Skill 3', number: '3' },
];

const sprites = {
  idle: '/outis/idle.gif',
  clash: '/outis/skill1.gif',
  1: '/outis/skill1.gif',
  2: '/outis/skill2.gif',
  3: '/outis/skill3.gif',
};

function App() {
  const [action, setAction] = useState('idle');
  const [motionKey, setMotionKey] = useState(0);

  const playAction = (nextAction) => {
    setAction(nextAction);
    setMotionKey((key) => key + 1);
  };

  return (
    <div className="limbus-page">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <main className="showcase">
        <div className="title-block">
          <p className="eyebrow">Identity Showcase</p>
          <h1>MIDDLE <span>OUTIS</span></h1>
        </div>

        <section className="stage" aria-label="Middle Outis animation preview">
          <div className="moon" />
          <div className="stage-line" />
          <div className="speed-lines" />

          <div
            key={motionKey}
            className={`character action-${action}`}
            aria-label={`Middle Outis ${action} animation`}
          >
            <img
              src={sprites[action]}
              alt=""
              draggable="false"
            />
          </div>

          <div className="floor-shadow" />
        </section>

        <nav className="action-menu" aria-label="Character actions">
          {actions.map((item) => (
            <button
              type="button"
              key={item.id}
              className={action === item.id ? 'active' : ''}
              onClick={() => playAction(item.id)}
            >
              {item.number && <strong>{item.number}</strong>}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
}

export default App;
