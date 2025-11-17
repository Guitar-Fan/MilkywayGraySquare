import Phaser from 'phaser';

export default class Enemy {
    constructor(scene, x, y) {
        this.scene = scene;
        
        // Create shadow for depth
        this.shadow = scene.add.ellipse(x, y + 30, 50, 15, 0x000000, 0.3);
        
        // Create the red ball with 3D gradient effect
        this.sprite = scene.add.graphics();
        this.drawSphereWithGradient(0, 0, 20);
        
        // Create container for all parts
        this.container = scene.add.container(x, y);
        this.container.add([this.sprite]);
        
        // Add physics to container
        scene.physics.add.existing(this.container);
        this.container.body.setCircle(20);
        this.container.body.setBounce(0.3);
        this.container.body.setCollideWorldBounds(true);
        
        // Enemy properties
        this.speed = 100;
        this.direction = 1; // 1 for right, -1 for left
        
        // Add detailed angry eyes
        this.leftEyeWhite = scene.add.ellipse(0, 0, 10, 12, 0xffffff);
        this.leftEyeWhite.setStrokeStyle(1, 0x000000);
        this.leftEyePupil = scene.add.circle(0, 0, 4, 0x000000);
        this.leftEyeGlint = scene.add.circle(0, 0, 2, 0xffffff);
        
        this.rightEyeWhite = scene.add.ellipse(0, 0, 10, 12, 0xffffff);
        this.rightEyeWhite.setStrokeStyle(1, 0x000000);
        this.rightEyePupil = scene.add.circle(0, 0, 4, 0x000000);
        this.rightEyeGlint = scene.add.circle(0, 0, 2, 0xffffff);
        
        this.container.add([this.leftEyeWhite, this.leftEyePupil, this.leftEyeGlint,
                            this.rightEyeWhite, this.rightEyePupil, this.rightEyeGlint]);
        
        // Angry eyebrows and mouth
        this.leftBrow = scene.add.graphics();
        this.rightBrow = scene.add.graphics();
        this.mouth = scene.add.graphics();
        
        this.container.add([this.leftBrow, this.rightBrow, this.mouth]);
        this.updateFace(0, 0);
        
        // Random initial direction
        if (Math.random() > 0.5) {
            this.direction = -1;
        }
    }

    drawSphereWithGradient(x, y, radius) {
        this.sprite.clear();
        
        // Draw gradient circles for 3D sphere effect
        const steps = 15;
        for (let i = steps; i > 0; i--) {
            const ratio = i / steps;
            const currentRadius = radius * ratio;
            
            // Create gradient from bright red to dark red
            let color;
            if (ratio > 0.7) {
                // Highlight
                color = Phaser.Display.Color.Interpolate.ColorWithColor(
                    {r: 255, g: 100, b: 100},
                    {r: 255, g: 50, b: 50},
                    steps,
                    i
                );
            } else {
                // Shadow side
                color = Phaser.Display.Color.Interpolate.ColorWithColor(
                    {r: 255, g: 0, b: 0},
                    {r: 150, g: 0, b: 0},
                    steps,
                    i
                );
            }
            
            const hexColor = Phaser.Display.Color.GetColor(color.r, color.g, color.b);
            this.sprite.fillStyle(hexColor, 1);
            
            // Offset for 3D effect (light from top-left)
            const offsetX = (1 - ratio) * 3;
            const offsetY = (1 - ratio) * 3;
            this.sprite.fillCircle(x - offsetX, y - offsetY, currentRadius);
        }
        
        // Add specular highlight
        this.sprite.fillStyle(0xffffff, 0.6);
        this.sprite.fillCircle(x - 6, y - 6, 6);
        
        // Border
        this.sprite.lineStyle(2, 0x990000, 1);
        this.sprite.strokeCircle(x, y, radius);
    }

    updateFace(x, y) {
        // Position eyes
        this.leftEyeWhite.setPosition(x - 8, y - 6);
        this.leftEyePupil.setPosition(x - 8 + (this.direction * 1), y - 5);
        this.leftEyeGlint.setPosition(x - 6, y - 7);
        
        this.rightEyeWhite.setPosition(x + 8, y - 6);
        this.rightEyePupil.setPosition(x + 8 + (this.direction * 1), y - 5);
        this.rightEyeGlint.setPosition(x + 10, y - 7);
        
        // Angry eyebrows (thicker and more aggressive)
        this.leftBrow.clear();
        this.leftBrow.lineStyle(3, 0x000000);
        this.leftBrow.beginPath();
        this.leftBrow.moveTo(x - 13, y - 12);
        this.leftBrow.lineTo(x - 5, y - 10);
        this.leftBrow.strokePath();
        
        this.rightBrow.clear();
        this.rightBrow.lineStyle(3, 0x000000);
        this.rightBrow.beginPath();
        this.rightBrow.moveTo(x + 13, y - 12);
        this.rightBrow.lineTo(x + 5, y - 10);
        this.rightBrow.strokePath();
        
        // Angry frown (more pronounced)
        this.mouth.clear();
        this.mouth.lineStyle(3, 0x000000);
        this.mouth.beginPath();
        this.mouth.arc(x, y + 18, 10, Phaser.Math.DegToRad(200), Phaser.Math.DegToRad(340));
        this.mouth.strokePath();
        
        // Add teeth for extra menace
        this.mouth.lineStyle(2, 0xffffff);
        this.mouth.beginPath();
        this.mouth.moveTo(x - 6, y + 13);
        this.mouth.lineTo(x - 6, y + 15);
        this.mouth.moveTo(x, y + 12);
        this.mouth.lineTo(x, y + 14);
        this.mouth.moveTo(x + 6, y + 13);
        this.mouth.lineTo(x + 6, y + 15);
        this.mouth.strokePath();
    }

    update() {
        const body = this.container.body;
        
        // Update shadow
        this.shadow.setPosition(this.container.x, this.container.y + 25);
        
        // Move back and forth
        body.setVelocityX(this.speed * this.direction);
        
        // Change direction if hitting walls or platform edges
        if (body.blocked.left || body.blocked.right) {
            this.direction *= -1;
        }
        
        // Update face (relative to container center)
        this.updateFace(0, 0);
    }

    getSprite() {
        return this.container;
    }

    destroy() {
        this.container.destroy();
        this.shadow.destroy();
    }
}
