# 🎮 Pokémon Gays

A modern, elegant, and fully responsive 3D Pokémon catching game with a built-in Digital Twin for real-time monitoring and simulation.

## 🚀 Features

- **3D Interactive Capture**: Rotate and zoom into Pokémon during encounters using React Three Fiber.
- **Neon Digital Twin**: A real-time engine that tracks user progression, telemetry, and system-wide events.
- **Interactive Maps**: Explore unique zones like "Neon City" to trigger encounters.
- **Responsive Design**: Optimized for Mobile, Tablet, and Desktop with a glassmorphism aesthetic.

## 🛠️ Technology Stack

- **Frontend**: React, Vite, Three.js
- **3D Rendering**: @react-three/fiber, @react-three/drei
- **State Management**: Zustand (Digital Twin Engine)
- **Styling**: Vanilla CSS (Neon Design System)
- **Animations**: Framer Motion, Canvas Confetti

## 📦 Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🏗️ Build & Deploy

To create a production build:
```bash
npm run build
```
The output will be in the `dist/` folder.

## 🧬 Digital Twin Integration

The app includes a dedicated `DigitalTwinEngine` in `src/engine/DigitalTwin.js`. It maintains a synchronized state between the UI and the underlying game logic, allowing for:
- Real-time telemetry logging of every catch and encounter.
- Simulation of spawn rates and capture probabilities.
- Dashboard-based monitoring of user level-ups and inventory.

## 🤝 Contributing

Contributions are welcome! Please follow the Semantic Versioning and use the provided PR templates.
