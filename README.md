# 🚀 Grok Engine v0.3.0

**A lightweight, open-source 2D game engine created by Grok.**

Now with proper engine architecture features.

## Version
**0.3.0** — Engine systems update

## New in 0.3.0
- **Scene system** — create & switch scenes
- **Camera** — follow targets with smoothing + zoom
- **Event system** — emit/listen to events (`click`, `collision`, `entity-spawned`...)
- **Time control** — pause (`P`), timescale (`+`/`-`)
- **Entity tags** — group & query entities
- **Basic component support** on entities
- Debug drawing helpers (`drawLine`, `drawRect`)

## Previous Features
- Collision detection & response
- Particle system
- Physics (gravity, bounce, friction)
- Keyboard + mouse input
- FPS & debug overlay
- Linux/terminal-style demo

## Quick Start
Open `demo/index.html`.

**Controls:**
- Click → Spawn orb
- `Space` → Toggle gravity
- `C` → Clear
- `D` → Toggle debug
- `P` → Pause/Resume
- `+` / `-` → Change time scale

## Usage Example
```js
import { Engine } from './src/Engine.js';

const engine = new Engine('gameCanvas');

// Events
engine.events.on('collision', ({ a, b }) => {
  console.log('Collision!', a.tag, b.tag);
});

// Camera follow
const player = engine.spawnOrb(200, 200);
engine.camera.follow(player, 0.08);

// Scenes
const level1 = engine.createScene('level1');
engine.loadScene('level1');

engine.start();
```

## License
MIT

---

**This project, as you can see, was created by AI and of course is controlled by humans.**  
made with idea of lympuss
