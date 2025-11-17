import Phaser from 'phaser';
import Player from '../entities/Player.js';
import Enemy from '../entities/Enemy.js';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
        this.currentLevel = 1;
        this.score = 0;
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        // Set world bounds for scrolling (4x wider for expansive levels)
        this.levelWidth = 3200;
        this.physics.world.setBounds(0, 0, this.levelWidth, height);
        
        // Dark forest themed background
        this.createForestBackground();
        
        // Parallax forest layers
        this.createParallaxForest();
        
        // Create groups for game objects
        this.platforms = this.physics.add.staticGroup();
        this.enemies = this.physics.add.group();
        this.collectibles = this.physics.add.group();
        
        // Create level
        this.createLevel(this.currentLevel);
        
        // Create player
        this.player = new Player(this, 100, 400);
        
        // Setup camera to follow player
        this.cameras.main.setBounds(0, 0, this.levelWidth, height);
        this.cameras.main.startFollow(this.player.getSprite(), true, 0.1, 0.1);
        this.cameras.main.setDeadzone(200, 100);
        
        // Setup collisions
        this.physics.add.collider(this.player.getSprite(), this.platforms);
        this.physics.add.collider(this.enemies, this.platforms);
        
        // Enemy collision - Game Over
        this.physics.add.overlap(
            this.player.getSprite(),
            this.enemies,
            this.hitEnemy,
            null,
            this
        );
        
        // Collectible collision
        this.physics.add.overlap(
            this.player.getSprite(),
            this.collectibles,
            this.collectItem,
            null,
            this
        );
        
        // Goal collision (if goal exists from level creation)
        if (this.goal) {
            this.physics.add.overlap(
                this.player.getSprite(),
                this.goal,
                this.reachGoal,
                null,
                this
            );
        }
        
        // UI - Fixed to camera
        this.scoreText = this.add.text(16, 16, 'Score: 0', {
            fontSize: '24px',
            fontFamily: 'Arial',
            color: '#ffffff',
            stroke: '#000',
            strokeThickness: 3
        }).setScrollFactor(0);
        
        this.levelText = this.add.text(16, 48, 'Level: 1', {
            fontSize: '20px',
            fontFamily: 'Arial',
            color: '#ffffff',
            stroke: '#000',
            strokeThickness: 3
        }).setScrollFactor(0);
        
        // ESC to return to menu
        this.escKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);
    }

    createForestBackground() {
        // Dark forest sky gradient
        this.bgGraphics = this.add.graphics();
        this.bgGraphics.fillGradientStyle(0x1a1a2e, 0x1a1a2e, 0x0f1419, 0x0f1419, 1);
        this.bgGraphics.fillRect(0, 0, this.levelWidth, 600);
        this.bgGraphics.setScrollFactor(0);
        
        // Moon
        const moon = this.add.circle(700, 100, 50, 0xf0e68c, 0.8);
        moon.setScrollFactor(0.1);
        
        // Stars
        for (let i = 0; i < 50; i++) {
            const star = this.add.circle(
                Phaser.Math.Between(0, this.levelWidth),
                Phaser.Math.Between(0, 300),
                Phaser.Math.Between(1, 2),
                0xffffff,
                Phaser.Math.FloatBetween(0.3, 0.8)
            );
            star.setScrollFactor(0.1);
            
            // Twinkling
            this.tweens.add({
                targets: star,
                alpha: Phaser.Math.FloatBetween(0.2, 0.9),
                duration: Phaser.Math.Between(1000, 3000),
                yoyo: true,
                repeat: -1
            });
        }
    }

    createParallaxForest() {
        // Background trees (far)
        for (let i = 0; i < 20; i++) {
            const x = i * 200 + Phaser.Math.Between(-50, 50);
            this.createTree(x, 400, 0.4, 0x1a3d1a, 0.6);
        }
        
        // Midground trees
        for (let i = 0; i < 25; i++) {
            const x = i * 150 + Phaser.Math.Between(-30, 30);
            this.createTree(x, 450, 0.7, 0x2d5016, 0.8);
        }
        
        // Foreground undergrowth
        for (let i = 0; i < 40; i++) {
            const x = i * 100;
            const bush = this.add.graphics();
            bush.fillStyle(0x1a3d1a, 0.7);
            bush.fillEllipse(x, 550, 40, 30);
            bush.setScrollFactor(1.2);
        }
        
        // Ground fog
        for (let i = 0; i < this.levelWidth / 100; i++) {
            const fog = this.add.ellipse(
                i * 100,
                560,
                150,
                40,
                0xffffff,
                0.05
            );
            fog.setScrollFactor(0.9);
        }
    }

    createTree(x, y, scrollFactor, color, alpha) {
        const tree = this.add.graphics();
        
        // Trunk
        tree.fillStyle(0x3d2817, alpha);
        tree.fillRect(x - 10, y, 20, 150);
        
        // Foliage (multiple circles for depth)
        tree.fillStyle(color, alpha);
        tree.fillCircle(x, y - 20, 60);
        tree.fillCircle(x - 30, y + 10, 50);
        tree.fillCircle(x + 30, y + 10, 50);
        tree.fillCircle(x - 15, y - 40, 45);
        tree.fillCircle(x + 15, y - 40, 45);
        
        tree.setScrollFactor(scrollFactor);
    }

    createLevel(levelNum) {
        // Clear existing level objects
        this.platforms.clear(true, true);
        this.enemies.clear(true, true);
        this.collectibles.clear(true, true);
        
        // Create extended ground for scrolling
        const groundSegments = Math.ceil(this.levelWidth / 400);
        for (let i = 0; i < groundSegments; i++) {
            const ground = this.add.rectangle(i * 400 + 200, 580, 400, 40, 0x2d1f0f);
            ground.setStrokeStyle(2, 0x1a120a);
            this.platforms.add(ground);
        }
        
        if (levelNum === 1) {
            // Level 1: Forest Journey - Extended horizontal platforming
            // Starting area
            this.createPlatform(200, 500, 150, 20);
            this.createPlatform(400, 450, 120, 20);
            this.createPlatform(600, 400, 150, 20);
            
            // Mid section with gaps
            this.createPlatform(850, 480, 100, 20);
            this.createPlatform(1050, 420, 120, 20);
            this.createPlatform(1250, 380, 100, 20);
            this.createPlatform(1450, 450, 140, 20);
            
            // Upper path challenge
            this.createPlatform(1650, 350, 100, 20);
            this.createPlatform(1850, 300, 120, 20);
            this.createPlatform(2050, 350, 100, 20);
            
            // Descent back down
            this.createPlatform(2250, 420, 130, 20);
            this.createPlatform(2450, 480, 120, 20);
            this.createPlatform(2650, 500, 150, 20);
            
            // Final stretch
            this.createPlatform(2850, 450, 140, 20);
            this.createPlatform(3050, 480, 120, 20);
            
            // Enemies throughout the level
            this.createEnemy(400, 410);
            this.createEnemy(1050, 380);
            this.createEnemy(1850, 260);
            this.createEnemy(2450, 440);
            
            // Collectibles scattered across level
            this.createCollectible(200, 450);
            this.createCollectible(600, 350);
            this.createCollectible(1050, 370);
            this.createCollectible(1250, 330);
            this.createCollectible(1850, 250);
            this.createCollectible(2050, 300);
            this.createCollectible(2650, 450);
            this.createCollectible(3050, 430);
            
            // Exit at the end
            this.createGoal(3100, 440);
            
        } else if (levelNum === 2) {
            // Level 2: Deep Forest - More challenging, longer level
            // Multiple paths and more enemies
            this.createPlatform(150, 500, 100, 20);
            this.createPlatform(350, 450, 100, 20);
            this.createPlatform(550, 400, 100, 20);
            this.createPlatform(750, 350, 100, 20);
            this.createPlatform(950, 400, 100, 20);
            this.createPlatform(1150, 480, 100, 20);
            this.createPlatform(1350, 420, 100, 20);
            this.createPlatform(1550, 360, 100, 20);
            this.createPlatform(1750, 320, 100, 20);
            this.createPlatform(1950, 380, 100, 20);
            this.createPlatform(2150, 450, 100, 20);
            this.createPlatform(2350, 500, 100, 20);
            this.createPlatform(2550, 450, 100, 20);
            this.createPlatform(2750, 400, 100, 20);
            this.createPlatform(2950, 480, 120, 20);
            
            // More enemies
            this.createEnemy(350, 410);
            this.createEnemy(750, 310);
            this.createEnemy(1150, 440);
            this.createEnemy(1750, 280);
            this.createEnemy(2150, 410);
            this.createEnemy(2550, 410);
            
            // Collectibles
            this.createCollectible(150, 450);
            this.createCollectible(550, 350);
            this.createCollectible(950, 350);
            this.createCollectible(1350, 370);
            this.createCollectible(1750, 270);
            this.createCollectible(2150, 400);
            this.createCollectible(2750, 350);
            
            this.createGoal(3000, 440);
            
        } else {
            // Level 3+: Victory level
            this.createPlatform(1600, 400, 600, 20);
            
            const victoryText = this.add.text(1600, 300, 'You Win!\nThe Gray Square Prevails!', {
                fontSize: '48px',
                fontFamily: 'Arial',
                color: '#a0a0a0',
                stroke: '#000',
                strokeThickness: 4,
                align: 'center'
            }).setOrigin(0.5);
        }
    }

    createGoal(x, y) {
        // Goal/Exit with enhanced graphics
        const goalGraphics = this.add.graphics();
        
        // Door shadow
        goalGraphics.fillStyle(0x000000, 0.3);
        goalGraphics.fillRect(x + 3, y - 37, 40, 80);
        
        // Door frame (stone)
        goalGraphics.fillStyle(0x505050, 1);
        goalGraphics.fillRect(x - 5, y - 45, 50, 90);
        
        // Door (glowing green)
        goalGraphics.fillStyle(0x00ff00, 1);
        goalGraphics.fillRect(x, y - 40, 40, 80);
        
        // Door highlights
        goalGraphics.fillStyle(0x88ff88, 0.6);
        goalGraphics.fillRect(x + 2, y - 38, 15, 76);
        
        // Door handle
        goalGraphics.fillStyle(0xFFD700, 1);
        goalGraphics.fillCircle(x + 25, y, 4);
        
        // Border
        goalGraphics.lineStyle(3, 0x008800);
        goalGraphics.strokeRect(x, y - 40, 40, 80);
        
        // EXIT sign glow
        const exitGlow = this.add.circle(x + 20, y - 50, 30, 0x00ff00, 0.2);
        this.tweens.add({
            targets: exitGlow,
            alpha: 0.4,
            scale: 1.2,
            duration: 1000,
            yoyo: true,
            repeat: -1
        });
        
        this.goal = goalGraphics;
        this.physics.add.existing(this.goal, true);
        this.goal.body.setSize(40, 80);
        this.goal.body.setOffset(x, y - 40);
        
        this.goalText = this.add.text(x + 20, y - 55, 'EXIT', {
            fontSize: '16px',
            fontFamily: 'Arial Black',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 3
        }).setOrigin(0.5);
        
        // Store goal position for later collision setup (after player is created)
        this.goalPosition = { x, y };
    }

    createPlatform(x, y, width, height) {
        const platform = this.add.graphics();
        
        // Platform shadow
        platform.fillStyle(0x000000, 0.3);
        platform.fillRect(x - width/2 + 3, y - height/2 + 3, width, height);
        
        // Top surface (lighter brown)
        platform.fillStyle(0xa0724a, 1);
        platform.fillRect(x - width/2, y - height/2, width, height * 0.3);
        
        // Main body (medium brown)
        platform.fillStyle(0x8B4513, 1);
        platform.fillRect(x - width/2, y - height/2 + height * 0.3, width, height * 0.5);
        
        // Bottom edge (darker)
        platform.fillStyle(0x654321, 1);
        platform.fillRect(x - width/2, y - height/2 + height * 0.8, width, height * 0.2);
        
        // Border and wood grain effect
        platform.lineStyle(2, 0x4a2f1a);
        platform.strokeRect(x - width/2, y - height/2, width, height);
        
        // Wood grain lines
        platform.lineStyle(1, 0x704020, 0.5);
        for (let i = 0; i < 3; i++) {
            const grainY = y - height/2 + (height / 4) * (i + 1);
            platform.lineBetween(x - width/2 + 5, grainY, x + width/2 - 5, grainY);
        }
        
        // Add to physics group
        this.physics.add.existing(platform, true);
        platform.body.setSize(width, height);
        platform.body.setOffset(x - width/2, y - height/2);
        this.platforms.add(platform);
    }

    createEnemy(x, y) {
        const enemy = new Enemy(this, x, y);
        this.enemies.add(enemy.getSprite());
        enemy.getSprite().enemyObject = enemy; // Store reference for update
    }

    createCollectible(x, y) {
        // Glow effect
        const glow = this.add.circle(x, y, 20, 0xFFD700, 0.2);
        this.tweens.add({
            targets: glow,
            scale: 1.5,
            alpha: 0,
            duration: 1000,
            repeat: -1,
            ease: 'Cubic.easeOut'
        });
        
        // Star with better graphics
        const starGraphics = this.add.graphics();
        starGraphics.fillStyle(0xFFD700, 1);
        starGraphics.lineStyle(2, 0xFFA500, 1);
        
        // Draw 5-pointed star
        const points = [];
        const outerRadius = 15;
        const innerRadius = 7;
        for (let i = 0; i < 10; i++) {
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const angle = (i * Math.PI) / 5 - Math.PI / 2;
            points.push({
                x: x + Math.cos(angle) * radius,
                y: y + Math.sin(angle) * radius
            });
        }
        
        starGraphics.beginPath();
        starGraphics.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
            starGraphics.lineTo(points[i].x, points[i].y);
        }
        starGraphics.closePath();
        starGraphics.fillPath();
        starGraphics.strokePath();
        
        // Add sparkle in center
        const sparkle = this.add.circle(x, y, 3, 0xffffff, 0.8);
        this.tweens.add({
            targets: sparkle,
            alpha: 0.3,
            duration: 500,
            yoyo: true,
            repeat: -1
        });
        
        // Create container for collectible
        const container = this.add.container(x, y, [glow, starGraphics, sparkle]);
        this.physics.add.existing(container);
        container.body.setCircle(15);
        container.body.setAllowGravity(false);
        this.collectibles.add(container);
        
        // Animate collectibles
        this.tweens.add({
            targets: container,
            y: y - 10,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
        
        this.tweens.add({
            targets: container,
            angle: 360,
            duration: 3000,
            repeat: -1,
            ease: 'Linear'
        });
    }

    hitEnemy(playerSprite, enemySprite) {
        // Game Over
        this.physics.pause();
        playerSprite.setTint(0xff0000);
        
        const gameOverText = this.add.text(this.cameras.main.scrollX + 400, 300, 'GAME OVER\nPress SPACE to restart', {
            fontSize: '48px',
            fontFamily: 'Arial',
            color: '#ff0000',
            stroke: '#000',
            strokeThickness: 6,
            align: 'center'
        }).setOrigin(0.5).setScrollFactor(0);
        
        this.input.keyboard.once('keydown-SPACE', () => {
            this.scene.restart();
        });
    }

    collectItem(playerSprite, item) {
        item.destroy();
        this.score += 10;
        this.scoreText.setText('Score: ' + this.score);
        
        // Play sound effect would go here
    }

    reachGoal(playerSprite, goal) {
        this.currentLevel++;
        this.score += 50;
        
        if (this.currentLevel <= 3) {
            this.scene.restart();
        } else {
            // Victory!
            this.physics.pause();
            const victoryText = this.add.text(400, 250, 'VICTORY!\nYou completed all levels!', {
                fontSize: '48px',
                fontFamily: 'Arial',
                color: '#00ff00',
                stroke: '#000',
                strokeThickness: 6,
                align: 'center'
            }).setOrigin(0.5);
            
            const finalScore = this.add.text(400, 350, 'Final Score: ' + this.score, {
                fontSize: '32px',
                fontFamily: 'Arial',
                color: '#fff',
                stroke: '#000',
                strokeThickness: 4
            }).setOrigin(0.5);
        }
    }

    update() {
        if (this.player) {
            this.player.update();
        }
        
        // Update all enemies
        this.enemies.children.entries.forEach(enemySprite => {
            if (enemySprite.enemyObject) {
                enemySprite.enemyObject.update();
            }
        });
        
        // ESC to menu
        if (Phaser.Input.Keyboard.JustDown(this.escKey)) {
            this.scene.start('MenuScene');
        }
    }
}
