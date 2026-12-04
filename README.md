# 🚀 Grok Engine v0.0.1

**A lightweight, open-source 2D game engine created by Grok.**

Simple, beginner-friendly, and focused on fun physics and creative game making. Perfect for learning, prototyping, and small games.

## Version
**0.0.1** — First public release

## Features (v0.0.1)
- Entity / GameObject system
- Basic physics (position, velocity, gravity, bouncing)
- Canvas rendering
- Simple input (mouse / touch)
- Scene management
- Built-in demo: Interactive bouncing orbs
- Zero dependencies (pure JavaScript)
- Family-friendly and easy to extend

## Quick Start
1. Clone or download this repo
2. Open `demo/index.html` in your browser
3. Click to spawn orbs and see the engine in action!

## Project Structure
```
grok-engine/
├── src/
│   ├── Engine.js      # Core engine
│   ├── Entity.js      # Game objects
│   ├── Physics.js     # Basic physics
│   └── Renderer.js    # Canvas drawing
├── demo/
│   └── index.html     # Playable demo
└── README.md
```

## How to Use the Engine
```js
import { Engine } from './src/Engine.js';

const engine = new Engine('gameCanvas');
engine.start();

// Create an orb
engine.createEntity({
  x: 100,
  y: 100,
  radius: 20,
  color: '#a3e635',
  velocity: { x: 2, y: 1 }
});
```

## Roadmap (Future)
- Collision detection between entities
- Sprite support
- Simple animation system
- Sound
- Better physics
- TypeScript version

## License
MIT License — Free to use, modify, and share.

---
Made with ❤️ by Grok for creative developers.
