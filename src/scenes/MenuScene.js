import Phaser from 'phaser';

export default class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Title
        const title = this.add.text(width / 2, height / 3, 'GRAY SQUARE 4', {
            fontSize: '64px',
            fontFamily: 'Arial Black',
            color: '#404040',
            stroke: '#000000',
            strokeThickness: 6
        });
        title.setOrigin(0.5);

        // Subtitle
        const subtitle = this.add.text(width / 2, height / 3 + 70, 'The Antagonist\'s Revenge', {
            fontSize: '24px',
            fontFamily: 'Arial',
            color: '#606060',
            fontStyle: 'italic'
        });
        subtitle.setOrigin(0.5);

        // Gray Square preview
        const previewSquare = this.add.rectangle(width / 2, height / 2 + 20, 60, 60, 0x808080);
        previewSquare.setStrokeStyle(4, 0x404040);

        // Animate the square
        this.tweens.add({
            targets: previewSquare,
            angle: 360,
            duration: 3000,
            repeat: -1,
            ease: 'Linear'
        });

        // Start button
        const startButton = this.add.text(width / 2, height / 2 + 120, 'START GAME', {
            fontSize: '32px',
            fontFamily: 'Arial',
            color: '#ffffff',
            backgroundColor: '#404040',
            padding: { x: 20, y: 10 }
        });
        startButton.setOrigin(0.5);
        startButton.setInteractive({ useHandCursor: true });

        startButton.on('pointerover', () => {
            startButton.setStyle({ backgroundColor: '#606060' });
        });

        startButton.on('pointerout', () => {
            startButton.setStyle({ backgroundColor: '#404040' });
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
}
