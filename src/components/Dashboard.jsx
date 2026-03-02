import React from 'react';
import { useDigitalTwin } from '../engine/DigitalTwin';

const TelemetryItem = ({ event }) => (
    <div style={{
        fontSize: '0.8rem',
        padding: '0.5rem',
        borderBottom: '1px solid var(--glass-border)',
        display: 'flex',
        justifyContent: 'space-between'
    }}>
        <span style={{ color: 'var(--primary)' }}>{event.type}</span>
        <span style={{ opacity: 0.5 }}>{new Date(event.timestamp).toLocaleTimeString()}</span>
    </div>
);

const Dashboard = () => {
    const { user, collection, telemetry, inventory } = useDigitalTwin();

    return (
        <div className="dashboard glass-panel" style={{ margin: '2rem', flex: 1 }}>
            <h2 className="neon-text" style={{ marginBottom: '1.5rem' }}>Digital Twin Dashboard</h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                <div className="glass-panel" style={{ padding: '1rem' }}>
                    <h4>User Status</h4>
                    <p>Level: {user.level}</p>
                    <p>XP: {user.xp} / {user.nextLevelXP}</p>
                </div>
                <div className="glass-panel" style={{ padding: '1rem' }}>
                    <h4>Collection</h4>
                    <p>Total: {collection.length}</p>
                </div>
                <div className="glass-panel" style={{ padding: '1rem' }}>
                    <h4>Inventory</h4>
                    <p>Pokéballs: {inventory.pokeballs}</p>
                    <p style={{ opacity: 0.5, fontSize: '0.8rem' }}>Recharge at 0</p>
                </div>
            </div>

            <h3>Recent Telemetry</h3>
            <div style={{
                maxHeight: '200px',
                overflowY: 'auto',
                background: 'rgba(0,0,0,0.3)',
                borderRadius: '8px',
                marginTop: '1rem'
            }}>
                {telemetry.map(event => (
                    <TelemetryItem key={event.id} event={event} />
                ))}
                {telemetry.length === 0 && <p style={{ padding: '1rem', opacity: 0.5 }}>No events logged yet.</p>}
            </div>
        </div>
    );
};

export default Dashboard;
