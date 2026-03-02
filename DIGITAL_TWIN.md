# Pokémon Gays - Digital Twin Documentation

## Overview
The Digital Twin of the "Pokémon Gays" system is a real-time digital representation of the game state, users, and environment. It allows for monitoring, simulation, and analysis of game dynamics.

## Entity Mapping

### User Twin
- **ID**: `user_01` (unique identifier)
- **Stats**: Level, XP, Progression curve.
- **InventoryTwin**: Real-time count of Pokéballs (Basic, Great, Ultra) and items.
- **Collection**: Digital record of all captured Pokémon instances.

### Pokémon Twin
- **Species**: The genetic base of the Pokémon.
- **Rarity**: Common vs Rare (influences catch rates).
- **History**: Log of when and where the Pokémon was encountered/caught.

### Map Twin
- **ActiveMap**: The current environment being explored.
- **Spawn Tables**: Dynamic probabilities for Pokémon encounters based on location.

## Real-Time Sync & Telemetry
Every action in the Physical Layer (UI/UX) triggers an event in the Digital Twin Layer:
1. `pokemon_incontrato`: Logged when a spawn occurs.
2. `pokemon_catturato`: Logged on success.
3. `cattura_fallita`: Logged on escape.
4. `livello_aumentato`: Logged when XP threshold is met.

## Monitoring Dashboard
The built-in Dashboard component in `src/components/Dashboard.jsx` provides:
- **Live Telemetry**: A scrolling log of the last 100 system events.
- **Aggregate Stats**: Total captures, current level, and items.
- **Simulation**: Allows testing spawn rates and encounter outcomes.
