# Gray Square 4 🔲

A physics-based platformer game where the antagonist from Red Ball 4 becomes the hero! Play as the Gray Square seeking revenge and redemption through challenging platformer levels.

## 🎮 Game Overview

**Gray Square 4** flips the script - you play as the former villain (the Gray Square from Red Ball 4) who must navigate through dangerous levels while avoiding the Red Balls (now the enemies). Jump, roll, and collect stars as you make your way to the exit!

### Features
- **Physics-based gameplay** with realistic gravity and momentum
- **Rolling mechanics** - the square rotates as you move
- **3 challenging levels** with increasing difficulty
- **Enemy AI** - Red Balls patrol platforms
- **Collectibles** - Gather golden stars for points
- **Smooth controls** - Arrow keys + Space for jumping

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

3. **Open your browser:**
The game will automatically open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder.

## 🎯 Controls

- **Arrow Left/Right** - Move left or right (with rolling animation)
- **Space** - Jump
- **ESC** - Return to main menu

## 🛠️ Technology Stack

- **Phaser 3** - HTML5 game framework
- **Vite** - Fast build tool and dev server
- **JavaScript (ES6+)** - Game logic
- **Arcade Physics** - Built-in Phaser physics engine for gravity, collisions, and movement
- **HTML5 Canvas/WebGL** - Rendering engine

### Why Phaser 3?

Phaser 3 is perfect for this type of game because:
- ✅ Built-in physics engines (Arcade Physics for simple platformers)
- ✅ Excellent performance for 2D games
- ✅ No compilation required - runs in any modern browser
- ✅ Rich API for sprites, animations, and game objects
- ✅ Active community and extensive documentation

## 📁 Project Structure

```
MilkywayGraySquare/
├── index.html              # Entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── src/
│   ├── main.js            # Game initialization
│   ├── scenes/
│   │   ├── BootScene.js   # Loading screen
│   │   ├── MenuScene.js   # Main menu
│   │   └── GameScene.js   # Main gameplay
│   └── entities/
│       ├── Player.js      # Gray Square (protagonist)
│       └── Enemy.js       # Red Ball (antagonist)
└── README.md
```

## 🎨 Game Design

### The Gray Square (Player)
- Gray colored square with evil eyes and smirk
- Rotates while moving for a "rolling" effect
- Physics-based movement with momentum
- Can jump and navigate platforms

### Red Balls (Enemies)
- Red circular enemies (the original protagonists!)
- Patrol platforms automatically
- Angry facial expressions
- Cause game over on contact

### Levels
1. **Level 1** - Tutorial level with basic platforming
2. **Level 2** - Increased challenge with more enemies
3. **Level 3** - Victory level!

## 🎮 Gameplay Mechanics

- **Gravity**: 800 pixels/second² (similar to Red Ball 4)
- **Jump Force**: -400 pixels/second
- **Movement Speed**: 200 pixels/second
- **Rolling Animation**: Square rotates 5° per frame while moving
- **Collision Detection**: Arcade Physics handles all collisions
- **Scoring**: 
  - Collectibles: +10 points
  - Level completion: +50 points

## 🚧 Future Enhancements

- [ ] Add sound effects and background music
- [ ] More levels with increasing complexity
- [ ] Power-ups and special abilities
- [ ] Mobile touch controls
- [ ] High score system with local storage
- [ ] Particle effects for collectibles
- [ ] Moving platforms and hazards
- [ ] Boss battles with giant Red Ball

## 📝 Development Notes

The game uses **procedurally generated graphics** (no image assets required) - all game objects are created using Phaser's graphics primitives (rectangles, circles, stars). This keeps the bundle size small and makes it easy to modify visual styles.

## 🤝 Contributing

Feel free to fork this project and add your own levels, mechanics, or visual improvements!

## 📄 License

MIT License - feel free to use this project for learning or as a base for your own games.

---

**Enjoy playing Gray Square 4! The antagonist's revenge is sweet! 🔲⚡**