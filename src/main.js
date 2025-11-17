import Phaser from 'phaser';
import IntroScene from './scenes/IntroScene.js';
import BootScene from './scenes/BootScene.js';
import MenuScene from './scenes/MenuScene.js';
import GameScene from './scenes/GameScene.js';

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    backgroundColor: '#87CEEB',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 800 },
            debug: false
        }
    },
    scene: [IntroScene, BootScene, MenuScene, GameScene]
};

// Hide loading text once game starts
document.addEventListener('DOMContentLoaded', () => {
    const game = new Phaser.Game(config);
    setTimeout(() => {
        const loading = document.getElementById('loading');
        if (loading) loading.style.display = 'none';
    }, 1000);
});
