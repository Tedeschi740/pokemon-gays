import React from 'react';
import { useDigitalTwin } from './engine/DigitalTwin';
import CaptureScene from './components/CaptureScene';
import Dashboard from './components/Dashboard';
import CollectionView from './components/CollectionView';
import './styles/index.css';

// Components (Future placeholders)
const Lobby = () => {
  const { setActiveMap, setView, user } = useDigitalTwin();
  return (
    <div className="lobby-container" style={{ padding: '2rem' }}>
      <div className="lobby glass-panel floating" style={{ maxWidth: '600px', margin: '40px auto', textAlign: 'center' }}>
        <h1 className="neon-text" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Pokémon Gays</h1>
        <p style={{ color: 'var(--text-dim)', marginBottom: '2rem' }}>Experience the ultimate 3D neon catching adventure.</p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn-primary" onClick={() => setActiveMap('Neon City')}>Gioca ora</button>
          <button className="btn-primary" style={{ filter: 'hue-rotate(90deg)' }} onClick={() => setView('Collection')}>Collezione</button>
        </div>

        <div style={{ marginTop: '2rem', fontSize: '0.8rem', opacity: 0.6 }}>
          Level {user.level} | XP {user.xp}/{user.nextLevelXP}
        </div>
      </div>
    </div>
  );
};

const MapView = () => {
  const { activeMap, setActiveMap, spawnPokemon, activeEncounter } = useDigitalTwin();

  if (activeEncounter) {
    return <CaptureScene key={activeEncounter.id} />;
  }

  return (
    <div className="map-view" style={{ padding: '2rem' }}>
      <button className="btn-primary" onClick={() => setActiveMap(null)}>Torna alla Lobby</button>
      <div className="glass-panel" style={{ marginTop: '2rem' }}>
        <h2 className="neon-text">Mappa: {activeMap}</h2>
        <p>Benvenuto in {activeMap}. Esplora per incontrare Pokémon!</p>

        <button
          className="btn-primary"
          style={{ marginTop: '1rem', background: 'var(--accent)', color: 'black' }}
          onClick={() => spawnPokemon(activeMap)}
        >
          Esplora Zona
        </button>
      </div>
    </div>
  );
};

function App() {
  const { currentView } = useDigitalTwin();

  const renderView = () => {
    switch (currentView) {
      case 'Collection':
        return <CollectionView />;
      case 'Map':
        return <MapView />;
      case 'Lobby':
      default:
        return <Lobby />;
    }
  };

  return (
    <div className="App" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {renderView()}
      <Dashboard />
    </div>
  );
}

export default App;
