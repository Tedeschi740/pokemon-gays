import { create } from 'zustand';

/**
 * Pokémon Gays Digital Twin Engine
 * Handles real-time state, telemetry, and simulation.
 */
export const useDigitalTwin = create((set, get) => ({
    // --- STATE ---
    user: {
        id: 'user_01',
        name: 'Player One',
        level: 1,
        xp: 0,
        nextLevelXP: 100,
    },
    inventory: {
        pokeballs: 20,
        greatballs: 5,
        ultraballs: 2,
        specialItems: [],
    },
    collection: [], // Array of captured Pokémon instances
    activeMap: null,
    activeEncounter: null,
    currentView: 'Lobby', // Lobby, Map, Collection
    telemetry: [], // History of events

    // --- ACTIONS ---
    setView: (view) => set({ currentView: view }),

    /**
     * Logs an event to the Digital Twin for monitoring and analysis.
     */
    logEvent: (type, data) => {
        const event = {
            id: crypto.randomUUID(),
            timestamp: Date.now(),
            type,
            data,
        };
        set((state) => ({ telemetry: [event, ...state.telemetry].slice(0, 100) }));
        console.log(`[DigitalTwin] Event: ${type}`, data);
    },

    /**
     * Simulates a Pokémon spawn encounter.
     */
    spawnPokemon: (map) => {
        const speciesData = [
            { name: 'Neon Pikachu', image: '/assets/pokemon/neon_pikachu.png' },
            { name: 'Cyber Squirtle', image: '/assets/pokemon/cyber_squirtle.png' },
            { name: 'Synth Charizard', image: '/assets/pokemon/synth_charizard.png' }
        ];
        const target = speciesData[Math.floor(Math.random() * speciesData.length)];
        const rarity = Math.random() > 0.8 ? 'Rare' : 'Common';

        const encounter = {
            id: crypto.randomUUID(),
            species: target.name,
            image: target.image,
            rarity,
            level: Math.floor(Math.random() * 10) + 1,
            catchRate: rarity === 'Rare' ? 0.3 : 0.7,
        };

        set({ activeEncounter: encounter });
        get().logEvent('pokemon_incontrato', encounter);
    },

    /**
     * Handles the capture attempt logic.
     */
    attemptCapture: (ballType) => {
        const { activeEncounter, logEvent, inventory } = get();
        if (!activeEncounter) return;

        // Decrement Pokéballs
        let newPokeballs = inventory.pokeballs - 1;
        let recharged = false;

        // Auto-recharge logic
        if (newPokeballs <= 0) {
            newPokeballs = 20; // Recharge to 20
            recharged = true;
        }

        set((state) => ({
            inventory: {
                ...state.inventory,
                pokeballs: newPokeballs
            }
        }));

        if (recharged) {
            logEvent('inventario_ricaricato', { amount: 20 });
        }

        const success = Math.random() < activeEncounter.catchRate;

        if (success) {
            const newPokemon = { ...activeEncounter, caughtAt: Date.now() };
            set((state) => ({
                collection: [...state.collection, newPokemon],
                // We DON'T clear activeEncounter here anymore to let CaptureScene show results
                user: { ...state.user, xp: state.user.xp + 50 }
            }));
            logEvent('pokemon_catturato', newPokemon);

            // Check level up
            const { user } = get();
            if (user.xp >= user.nextLevelXP) {
                set((state) => ({
                    user: {
                        ...state.user,
                        level: state.user.level + 1,
                        xp: state.user.xp - state.user.nextLevelXP,
                        nextLevelXP: state.user.nextLevelXP + 50
                    }
                }));
                logEvent('livello_aumentato', { newLevel: get().user.level });
            }
        } else {
            logEvent('cattura_fallita', activeEncounter);
        }

        return success;
    },

    nextEncounter: () => {
        const { activeMap, spawnPokemon } = get();
        if (activeMap) {
            spawnPokemon(activeMap);
        }
    },

    clearEncounter: () => {
        set({ activeEncounter: null });
    },

    setActiveMap: (map) => {
        // When changing map or going to lobby, we MUST clear current encounter
        set({ activeMap: map, currentView: map ? 'Map' : 'Lobby', activeEncounter: null });
        get().logEvent('mappa_selezionata', map);
    },
}));
