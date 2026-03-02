import React from 'react';
import { useDigitalTwin } from '../engine/DigitalTwin';

const CollectionView = () => {
    const { collection, setView } = useDigitalTwin();

    return (
        <div className="collection-view" style={{ padding: '2rem', flex: 1 }}>
            <button className="btn-primary" onClick={() => setView('Lobby')}>Torna alla Lobby</button>
            <h2 className="neon-text" style={{ margin: '2rem 0' }}>La tua Collezione</h2>

            {collection.length === 0 ? (
                <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem' }}>
                    <p style={{ opacity: 0.6 }}>Non hai ancora catturato nessun Pokémon.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    {collection.map((pkmn, index) => (
                        <div key={index} className="glass-panel floating" style={{
                            textAlign: 'center',
                            border: pkmn.rarity === 'Rare' ? '1px solid var(--accent)' : '1px solid var(--glass-border)'
                        }}>
                            <img src={pkmn.image} alt={pkmn.species} style={{ width: '100%', borderRadius: '8px', marginBottom: '1rem' }} />
                            <h3 className="neon-text" style={{ fontSize: '1rem' }}>{pkmn.species}</h3>
                            <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>Livello {pkmn.level}</p>
                            <span style={{
                                fontSize: '0.7rem',
                                background: pkmn.rarity === 'Rare' ? 'var(--accent)' : 'var(--primary)',
                                color: 'black',
                                padding: '2px 8px',
                                borderRadius: '10px',
                                fontWeight: 'bold'
                            }}>
                                {pkmn.rarity}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CollectionView;
