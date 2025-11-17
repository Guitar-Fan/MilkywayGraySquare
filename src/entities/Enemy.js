import Phaser from 'phaser';

export default class Enemy {
    constructor(scene, x, y) {
        this.scene = scene;
        
        // Create the red ball (former protagonist, now antagonist!)
        this.sprite = scene.add.circle(x, y, 20, 0xff0000);
        this.sprite.setStrokeStyle(3, 0xcc0000);
        
        // Add physics
        scene.physics.add.existing(this.sprite);
        this.sprite.body.setBounce(0.3);
        this.sprite.body.setCollideWorldBounds(true);
        
        // Enemy properties
        this.speed = 100;
        this.direction = 1; // 1 for right, -1 for left
        
        // Add angry eyes
        this.leftEye = scene.add.circle(x - 7, y - 5, 3, 0x000000);
        this.rightEye = scene.add.circle(x + 7, y - 5, 3, 0x000000);
        
        // Angry eyebrows
        this.leftBrow = scene.add.graphics();
        this.rightBrow = scene.add.graphics();
        
        // Angry mouth
        this.mouth = scene.add.graphics();
        this.updateFace(x, y);
        
        // Random initial direction
        if (Math.random() > 0.5) {
            this.direction = -1;
        }
    }

    updateFace(x, y) {
        // Angry eyebrows
        this.leftBrow.clear();
        this.leftBrow.lineStyle(2, 0x000000);
        this.leftBrow.beginPath();
        this.leftBrow.moveTo(x - 10, y - 10);
        this.leftBrow.lineTo(x - 4, y - 8);
        this.leftBrow.strokePath();
        
        this.rightBrow.clear();
        this.rightBrow.lineStyle(2, 0x000000);
        this.rightBrow.beginPath();
        this.rightBrow.moveTo(x + 10, y - 10);
        this.rightBrow.lineTo(x + 4, y - 8);
        this.rightBrow.strokePath();
        
        // Angry frown
        this.mouth.clear();
        this.mouth.lineStyle(2, 0x000000);
        this.mouth.beginPath();
        this.mouth.arc(x, y + 15, 8, Phaser.Math.DegToRad(200), Phaser.Math.DegToRad(340));
        this.mouth.strokePath();
    }

    update() {
        const body = this.sprite.body;
        
        // Move back and forth
        body.setVelocityX(this.speed * this.direction);
        
        // Change direction if hitting walls or platform edges
        if (body.blocked.left || body.blocked.right) {
            this.direction *= -1;
        }
        
        // Update face position
        const pos = this.sprite.getCenter();
        this.leftEye.setPosition(pos.x - 7, pos.y - 5);
        this.rightEye.setPosition(pos.x + 7, pos.y - 5);
        this.updateFace(pos.x, pos.y);
    }

    getSprite() {
        return this.sprite;
    }

    destroy() {
        this.sprite.destroy();
        this.leftEye.destroy();
        this.rightEye.destroy();
        this.leftBrow.destroy();
        this.rightBrow.destroy();
        this.mouth.destroy();
    }
}
