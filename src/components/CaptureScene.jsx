import React, { useRef, Suspense, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars, Float, Sphere, useTexture, Center } from '@react-three/drei';
import { useDigitalTwin } from '../engine/DigitalTwin';
import * as THREE from 'three';

/**
 * 3D Pokéball Component using primitives.
 */
const Pokeball = ({ isLaunching, onComplete }) => {
    const ballRef = useRef();
    const [phase, setPhase] = useState('idle'); // idle, flying, hitting

    useFrame((state, delta) => {
        if (!ballRef.current) return;

        if (isLaunching && phase === 'idle') {
            setPhase('flying');
        }

        if (phase === 'flying') {
            // Simple parabolic trajectory
            ballRef.current.position.z -= 0.15;
            ballRef.current.position.y = Math.sin(ballRef.current.position.z * -1) * 2;
            ballRef.current.rotation.x += 0.2;

            if (ballRef.current.position.z < -4) {
                setPhase('hitting');
                setTimeout(onComplete, 500);
            }
        }
    });

    return (
        <group ref={ballRef} position={[0, -1, 4]}>
            {/* Top Red Half */}
            <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[0.3, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.5} />
            </mesh>
            {/* Bottom White Half */}
            <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[0.3, 32, 32, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
                <meshStandardMaterial color="#ffffff" />
            </mesh>
            {/* Middle Button */}
            <mesh position={[0, 0, 0.28]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.08, 0.08, 0.05, 32]} />
                <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
            </mesh>
        </group>
    );
};

const PokemonModel = ({ species, rarity, image }) => {
    const texture = useTexture(image);

    return (
        <group>
            <mesh position={[0, 0, 0]}>
                <planeGeometry args={[2.5, 2.5]} />
                <meshBasicMaterial map={texture} transparent={true} />
            </mesh>
        </group>
    );
};

const Background = () => {
    const texture = useTexture('/assets/neon_park.png');
    // We use a large sphere to surround the scene
    return (
        <mesh scale={[-100, -100, -100]}>
            <sphereGeometry args={[1, 64, 64]} />
            <meshBasicMaterial map={texture} side={THREE.DoubleSide} />
        </mesh>
    );
};

const CaptureScene = () => {
    const { activeEncounter, activeMap, attemptCapture, clearEncounter, nextEncounter, inventory } = useDigitalTwin();
    const [launchState, setLaunchState] = useState('idle'); // idle, launching, result
    const [isCaught, setIsCaught] = useState(null);

    if (!activeEncounter) return null;

    const handleLaunch = () => {
        if (launchState !== 'idle') return;
        setLaunchState('launching');
    };

    const onLaunchComplete = () => {
        const success = attemptCapture('Pokéball');
        setIsCaught(success);
        setLaunchState('result');
    };

    const handleContinue = () => {
        nextEncounter();
    };

    const handleExit = () => {
        clearEncounter();
    };

    return (
        <div style={{ width: '100%', height: 'calc(100vh - 120px)', minHeight: '500px', background: '#000', position: 'relative', overflow: 'hidden' }}>
            <Canvas shadowMap>
                <PerspectiveCamera makeDefault position={[0, 2, 10]} fov={50} />
                <ambientLight intensity={0.7} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                <Suspense fallback={null}>
                    <Background />
                    {launchState !== 'result' && (
                        <PokemonModel
                            species={activeEncounter.species}
                            rarity={activeEncounter.rarity}
                            image={activeEncounter.image}
                        />
                    )}
                    <Pokeball isLaunching={launchState === 'launching'} onComplete={onLaunchComplete} />
                </Suspense>

                <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 3} />
            </Canvas>

            <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', textAlign: 'center', width: '100%', pointerEvents: 'none' }}>
                <div style={{ pointerEvents: 'auto', display: 'inline-block' }}>
                    {launchState === 'idle' && (
                        <div className="glass-panel" style={{ padding: '1rem 2rem' }}>
                            <h2 className="neon-text" style={{ marginBottom: '0.5rem' }}>{activeEncounter.species} selvatico!</h2>
                            <p style={{ fontSize: '0.9rem', marginBottom: '1rem', opacity: 0.8 }}>Pokéball rimaste: <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>{inventory.pokeballs}</span></p>
                            <button className="btn-primary" onClick={handleLaunch}>Lancia Pokéball</button>
                            <button className="btn-primary" style={{ background: 'transparent', border: '1px solid white', marginLeft: '1rem' }} onClick={handleExit}>Fuggi</button>
                        </div>
                    )}

                    {launchState === 'result' && (
                        <div className="glass-panel floating" style={{ padding: '2rem', border: isCaught ? '2px solid var(--accent)' : '2px solid red' }}>
                            <h2 className="neon-text" style={{ color: isCaught ? 'var(--accent)' : '#ff4d4d' }}>
                                {isCaught ? 'CATTURATO!' : 'FUGGITO!'}
                            </h2>
                            <p style={{ margin: '1rem 0' }}>{isCaught ? `Ottimo lavoro! ${activeEncounter.species} aggiunto alla collezione.` : 'Il Pokémon è riuscito a scappare!'}</p>
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                                <button className="btn-primary" onClick={handleContinue}>Cattura ancora</button>
                                <button className="btn-primary" style={{ background: 'transparent', border: '1px solid white' }} onClick={handleExit}>Esci</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CaptureScene;
