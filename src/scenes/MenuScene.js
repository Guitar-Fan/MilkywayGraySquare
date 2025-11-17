import Phaser from 'phaser';

export default class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Create animated gradient background
        this.bgGraphics = this.add.graphics();
        this.bgTime = 0;
        
        // Add floating particles in background
        const particles = this.add.particles(0, 0, 'particle', {
            x: { min: 0, max: width },
            y: { min: 0, max: height },
            lifespan: 8000,
            speed: { min: 10, max: 30 },
            scale: { start: 0.3, end: 0 },
            alpha: { start: 0.3, end: 0 },
            frequency: 200,
            emitting: true,
            blendMode: 'ADD'
        });
        
        // Create particles manually since we don't have texture
        for (let i = 0; i < 30; i++) {
            const square = this.add.rectangle(
                Phaser.Math.Between(0, width),
                Phaser.Math.Between(0, height),
                4, 4, 0x808080, 0.3
            );
            this.tweens.add({
                targets: square,
                y: '-=100',
                alpha: 0,
                duration: Phaser.Math.Between(3000, 6000),
                repeat: -1,
                yoyo: false,
                onRepeat: () => {
                    square.y = height + 10;
                    square.x = Phaser.Math.Between(0, width);
                    square.alpha = 0.3;
                }
            });
        }

        // Title with shadow and glow
        const titleShadow = this.add.text(width / 2 + 4, height / 3 + 4, 'GRAY SQUARE 4', {
            fontSize: '64px',
            fontFamily: 'Arial Black',
            color: '#000000',
            alpha: 0.5
        });
        titleShadow.setOrigin(0.5);
        
        const title = this.add.text(width / 2, height / 3, 'GRAY SQUARE 4', {
            fontSize: '64px',
            fontFamily: 'Arial Black',
            color: '#606060',
            stroke: '#000000',
            strokeThickness: 6
        });
        title.setOrigin(0.5);
        
        // Pulse animation for title
        this.tweens.add({
            targets: title,
            scaleX: 1.05,
            scaleY: 1.05,
            duration: 2000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // Subtitle with shadow
        const subtitleShadow = this.add.text(width / 2 + 2, height / 3 + 72, 'The Antagonist\'s Revenge', {
            fontSize: '24px',
            fontFamily: 'Arial',
            color: '#000000',
            fontStyle: 'italic',
            alpha: 0.5
        });
        subtitleShadow.setOrigin(0.5);
        
        const subtitle = this.add.text(width / 2, height / 3 + 70, 'The Antagonist\'s Revenge', {
            fontSize: '24px',
            fontFamily: 'Arial',
            color: '#808080',
            fontStyle: 'italic'
        });
        subtitle.setOrigin(0.5);

        // Gray Square preview with glow effect
        const glowCircle = this.add.circle(width / 2, height / 2 + 20, 50, 0x808080, 0.2);
        this.tweens.add({
            targets: glowCircle,
            scale: 1.3,
            alpha: 0,
            duration: 2000,
            repeat: -1,
            ease: 'Cubic.easeOut'
        });
        
        const previewSquare = this.add.graphics();
        previewSquare.fillStyle(0xa0a0a0, 1);
        previewSquare.fillRect(width / 2 - 30, height / 2 - 10, 60, 60);
        previewSquare.fillStyle(0x606060, 0.8);
        previewSquare.fillRect(width / 2 - 30, height / 2 + 42, 60, 8);
        previewSquare.lineStyle(4, 0x404040);
        previewSquare.strokeRect(width / 2 - 30, height / 2 - 10, 60, 60);

        // Animate the square
        this.tweens.add({
            targets: previewSquare,
            angle: 360,
            duration: 3000,
            repeat: -1,
            ease: 'Linear'
        });

        // Start button with enhanced styling
        const buttonBg = this.add.graphics();
        buttonBg.fillStyle(0x505050, 1);
        buttonBg.fillRoundedRect(width / 2 - 120, height / 2 + 100, 240, 60, 10);
        buttonBg.lineStyle(3, 0x808080);
        buttonBg.strokeRoundedRect(width / 2 - 120, height / 2 + 100, 240, 60, 10);
        
        const startButton = this.add.text(width / 2, height / 2 + 130, 'START GAME', {
            fontSize: '32px',
            fontFamily: 'Arial Black',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 2
        });
        startButton.setOrigin(0.5);
        startButton.setInteractive({ useHandCursor: true });
        
        // Button glow effect
        const buttonGlow = this.add.graphics();
        buttonGlow.lineStyle(4, 0xffffff, 0);
        buttonGlow.strokeRoundedRect(width / 2 - 120, height / 2 + 100, 240, 60, 10);

        startButton.on('pointerover', () => {
            startButton.setScale(1.1);
            this.tweens.add({
                targets: buttonGlow,
                alpha: 0.5,
                duration: 200
            });
        });

        startButton.on('pointerout', () => {
            startButton.setScale(1);
            this.tweens.add({
                targets: buttonGlow,
                alpha: 0,
                duration: 200
            });
        });

        startButton.on('pointerdown', () => {
            this.scene.start('GameScene');
        });

        // Instructions
        const instructions = this.add.text(width / 2, height - 80, 
            'Arrow Keys to Move • Space to Jump\nEscape the levels and defeat the Red Balls!', {
            fontSize: '16px',
            fontFamily: 'Arial',
            color: '#ffffff',
            align: 'center',
            lineSpacing: 5
        });
        instructions.setOrigin(0.5);
    }
    
    update() {
        // Animate background gradient
        this.bgTime += 0.01;
        this.bgGraphics.clear();
        
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        // Create shifting gradient effect
        const color1 = Phaser.Display.Color.Interpolate.ColorWithColor(
            {r: 26, g: 26, b: 46},
            {r: 22, g: 33, b: 62},
            100,
            Math.abs(Math.sin(this.bgTime)) * 100
        );
        
        const topColor = Phaser.Display.Color.GetColor(color1.r, color1.g, color1.b);
        const bottomColor = 0x0f1419;
        
        this.bgGraphics.fillGradientStyle(topColor, topColor, bottomColor, bottomColor, 1);
        this.bgGraphics.fillRect(0, 0, width, height);
    }
}
