import Phaser from 'phaser';

export default class Player {
    constructor(scene, x, y) {
        this.scene = scene;
        
        // Create shadow for depth
        this.shadow = scene.add.ellipse(x, y + 50, 50, 15, 0x000000, 0.3);
        
        // Create the gray square with gradient effect
        this.sprite = scene.add.graphics();
        this.drawSquareWithGradient(x, y, 40);
        
        // Create physics body using container
        this.container = scene.add.container(x, y);
        this.container.add([this.sprite]);
        
        // Add physics to container
        scene.physics.add.existing(this.container);
        this.container.body.setSize(40, 40);
        this.container.body.setBounce(0.2);
        this.container.body.setCollideWorldBounds(true);
        this.container.body.setMaxVelocity(300, 600);
        
        // Player properties
        this.baseSpeed = 200;
        this.jumpForce = -400;
        this.isOnGround = false;
        this.facingRight = true;
        
        // Square rolling physics
        this.targetAngle = 0;
        this.rotationProgress = 0;
        this.isRolling = false;
        this.rollDirection = 0;
        
        // Add eyes with more detail
        this.leftEyeWhite = scene.add.circle(0, 0, 6, 0xffffff);
        this.leftEyeWhite.setStrokeStyle(1, 0x000000);
        this.leftEyePupil = scene.add.circle(0, 0, 3, 0x000000);
        this.leftEyeGlint = scene.add.circle(0, 0, 1.5, 0xffffff);
        
        this.rightEyeWhite = scene.add.circle(0, 0, 6, 0xffffff);
        this.rightEyeWhite.setStrokeStyle(1, 0x000000);
        this.rightEyePupil = scene.add.circle(0, 0, 3, 0x000000);
        this.rightEyeGlint = scene.add.circle(0, 0, 1.5, 0xffffff);
        
        this.container.add([this.leftEyeWhite, this.leftEyePupil, this.leftEyeGlint,
                            this.rightEyeWhite, this.rightEyePupil, this.rightEyeGlint]);
        
        this.updateEyePositions(0, 0);
        
        // Evil expression (antagonist turned protagonist)
        this.mouth = scene.add.graphics();
        this.mouth.lineStyle(2, 0x000000);
        this.updateMouth(x, y);
        
        // Input keys
        this.cursors = scene.input.keyboard.createCursorKeys();
        this.jumpKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    }

    drawSquareWithGradient(x, y, size) {
        const halfSize = size / 2;
        
        // Create 3D-like gradient effect
        this.sprite.clear();
        
        // Top face (lightest)
        this.sprite.fillStyle(0xa8a8a8, 1);
        this.sprite.fillRect(-halfSize, -halfSize, size, size);
        
        // Right edge highlight
        this.sprite.fillStyle(0x989898, 0.7);
        this.sprite.fillRect(halfSize - 8, -halfSize, 8, size);
        
        // Bottom shadow
        this.sprite.fillStyle(0x606060, 0.8);
        this.sprite.fillRect(-halfSize, halfSize - 8, size, 8);
        
        // Left edge dark
        this.sprite.fillStyle(0x505050, 0.6);
        this.sprite.fillRect(-halfSize, -halfSize, 8, size);
        
        // Border
        this.sprite.lineStyle(3, 0x303030, 1);
        this.sprite.strokeRect(-halfSize, -halfSize, size, size);
    }

    updateEyePositions(offsetX, offsetY) {
        // Left eye
        this.leftEyeWhite.setPosition(-10 + offsetX, -8 + offsetY);
        this.leftEyePupil.setPosition(-10 + offsetX, -7 + offsetY);
        this.leftEyeGlint.setPosition(-9 + offsetX, -9 + offsetY);
        
        // Right eye
        this.rightEyeWhite.setPosition(10 + offsetX, -8 + offsetY);
        this.rightEyePupil.setPosition(10 + offsetX, -7 + offsetY);
        this.rightEyeGlint.setPosition(11 + offsetX, -9 + offsetY);
    }

    updateMouth(x, y) {
        this.mouth.clear();
        this.mouth.lineStyle(3, 0x000000);
        // Evil smirk with more detail using Phaser's curve methods
        const curve = new Phaser.Curves.Path(x - 12, y + 10);
        curve.quadraticBezierTo(x - 3, y + 15, x, y + 13);
        curve.quadraticBezierTo(x + 3, y + 15, x + 12, y + 10);
        curve.draw(this.mouth);
    }

    update() {
        const body = this.container.body;
        
        // Update shadow position
        this.shadow.setPosition(this.container.x, this.container.y + 25);
        this.shadow.setAlpha(this.isOnGround ? 0.4 : 0.2);
        
        // Check if on ground
        this.isOnGround = body.blocked.down || body.touching.down;
        
        // Determine if we want to move
        let wantToMoveLeft = this.cursors.left.isDown;
        let wantToMoveRight = this.cursors.right.isDown;
        
        // Start rolling if input detected
        if (wantToMoveLeft && !this.isRolling) {
            this.isRolling = true;
            this.rollDirection = -1;
            this.rotationProgress = 0;
            this.targetAngle = this.container.angle - 90;
        } else if (wantToMoveRight && !this.isRolling) {
            this.isRolling = true;
            this.rollDirection = 1;
            this.rotationProgress = 0;
            this.targetAngle = this.container.angle + 90;
        }
        
        // Handle square rolling physics
        if (this.isRolling && this.isOnGround) {
            this.rotationProgress += 0.05; // Roll speed
            
            if (this.rotationProgress >= 1) {
                // Complete the roll
                this.container.angle = this.targetAngle;
                this.isRolling = false;
                this.rotationProgress = 0;
            } else {
                // Calculate speed based on rotation angle (0° to 45° slow, 45° to 90° fast)
                let speedMultiplier;
                if (this.rotationProgress < 0.5) {
                    // First half (0° to 45°): slow down as we rotate
                    // Use ease-in curve - starts fast, slows down
                    speedMultiplier = 1 - (this.rotationProgress * 0.6); // 1.0 to 0.7
                } else {
                    // Second half (45° to 90°): speed up as we rotate
                    // Use ease-out curve - starts slow, speeds up
                    const secondHalf = (this.rotationProgress - 0.5) * 2; // 0 to 1
                    speedMultiplier = 0.7 + (secondHalf * secondHalf * 0.6); // 0.7 to 1.3
                }
                
                const currentSpeed = this.baseSpeed * speedMultiplier;
                body.setVelocityX(currentSpeed * this.rollDirection);
                
                // Smooth rotation using easing
                const t = this.rotationProgress;
                const easeInOutQuad = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
                const startAngle = this.targetAngle - (90 * this.rollDirection);
                this.container.angle = startAngle + (90 * this.rollDirection * easeInOutQuad);
                
                // Continue rolling if key is still held
                if ((this.rollDirection === -1 && !wantToMoveLeft) || 
                    (this.rollDirection === 1 && !wantToMoveRight)) {
                    // Key released, finish this roll
                }
            }
            
            this.facingRight = this.rollDirection > 0;
        } else if (!this.isRolling) {
            // Not rolling, no movement
            body.setVelocityX(0);
        }
        
        // Jump
        if (Phaser.Input.Keyboard.JustDown(this.jumpKey) && this.isOnGround) {
            body.setVelocityY(this.jumpForce);
        }
        
        // Eyes are already part of container, no need to update individually
        // Just update mouth position relative to container center
        this.updateMouth(this.container.x, this.container.y);
    }

    getX() {
        return this.container.x;
    }

    getY() {
        return this.container.y;
    }

    getSprite() {
        return this.container;
    }

    destroy() {
        this.container.destroy();
        this.shadow.destroy();
        this.mouth.destroy();
    }
}
