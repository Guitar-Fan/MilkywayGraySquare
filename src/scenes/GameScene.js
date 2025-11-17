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
        // Background
        this.cameras.main.setBackgroundColor('#87CEEB');
        
        // Create groups for game objects
        this.platforms = this.physics.add.staticGroup();
        this.enemies = this.physics.add.group();
        this.collectibles = this.physics.add.group();
        
        // Create level
        this.createLevel(this.currentLevel);
        
        // Create player
        this.player = new Player(this, 100, 400);
        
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
        
        // UI
        this.scoreText = this.add.text(16, 16, 'Score: 0', {
            fontSize: '24px',
            fontFamily: 'Arial',
            color: '#000',
            stroke: '#fff',
            strokeThickness: 3
        });
        
        this.levelText = this.add.text(16, 48, 'Level: 1', {
            fontSize: '20px',
            fontFamily: 'Arial',
            color: '#000',
            stroke: '#fff',
            strokeThickness: 3
        });
        
        // Goal/Exit
        this.goal = this.add.rectangle(750, 520, 40, 80, 0x00ff00);
        this.goal.setStrokeStyle(3, 0x008800);
        this.physics.add.existing(this.goal, true);
        this.goalText = this.add.text(750, 480, 'EXIT', {
            fontSize: '14px',
            fontFamily: 'Arial',
            color: '#000',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        
        this.physics.add.overlap(
            this.player.getSprite(),
            this.goal,
            this.reachGoal,
            null,
            this
        );
        
        // ESC to return to menu
        this.escKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);
    }

    createLevel(levelNum) {
        // Clear existing level objects
        this.platforms.clear(true, true);
        this.enemies.clear(true, true);
        this.collectibles.clear(true, true);
        
        // Create ground
        const ground = this.add.rectangle(400, 580, 800, 40, 0x654321);
        ground.setStrokeStyle(2, 0x4a2f1a);
        this.platforms.add(ground);
        
        if (levelNum === 1) {
            // Level 1: Basic platforming
            this.createPlatform(200, 500, 150, 20);
            this.createPlatform(400, 420, 150, 20);
            this.createPlatform(600, 350, 150, 20);
            
            // Add enemy (Red Ball - the original protagonist!)
            this.createEnemy(400, 380);
            
            // Add collectibles (stars/coins)
            this.createCollectible(200, 450);
            this.createCollectible(400, 370);
            this.createCollectible(600, 300);
            
        } else if (levelNum === 2) {
            // Level 2: More challenging
            this.createPlatform(150, 500, 100, 20);
            this.createPlatform(300, 450, 100, 20);
            this.createPlatform(450, 400, 100, 20);
            this.createPlatform(600, 350, 100, 20);
            this.createPlatform(650, 480, 100, 20);
            
            // Multiple enemies
            this.createEnemy(300, 410);
            this.createEnemy(600, 310);
            
            // Collectibles
            this.createCollectible(150, 450);
            this.createCollectible(450, 350);
            this.createCollectible(650, 430);
        } else {
            // Level 3+: Victory level
            this.createPlatform(400, 400, 600, 20);
            
            const victoryText = this.add.text(400, 300, 'You Win!\nThe Gray Square Prevails!', {
                fontSize: '48px',
                fontFamily: 'Arial',
                color: '#404040',
                stroke: '#000',
                strokeThickness: 4,
                align: 'center'
            }).setOrigin(0.5);
        }
    }

    createPlatform(x, y, width, height) {
        const platform = this.add.rectangle(x, y, width, height, 0x8B4513);
        platform.setStrokeStyle(2, 0x654321);
        this.platforms.add(platform);
    }

    createEnemy(x, y) {
        const enemy = new Enemy(this, x, y);
        this.enemies.add(enemy.getSprite());
        enemy.getSprite().enemyObject = enemy; // Store reference for update
    }

    createCollectible(x, y) {
        const star = this.add.star(x, y, 5, 8, 15, 0xFFD700);
        star.setStrokeStyle(2, 0xFFA500);
        this.physics.add.existing(star);
        star.body.setAllowGravity(false);
        this.collectibles.add(star);
        
        // Animate collectibles
        this.tweens.add({
            targets: star,
            y: y - 10,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    hitEnemy(playerSprite, enemySprite) {
        // Game Over
        this.physics.pause();
        playerSprite.setTint(0xff0000);
        
        const gameOverText = this.add.text(400, 300, 'GAME OVER\nPress SPACE to restart', {
            fontSize: '48px',
            fontFamily: 'Arial',
            color: '#ff0000',
            stroke: '#000',
            strokeThickness: 6,
            align: 'center'
        }).setOrigin(0.5);
        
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
