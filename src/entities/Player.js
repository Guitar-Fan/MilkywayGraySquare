import Phaser from 'phaser';

export default class Player {
    constructor(scene, x, y) {
        this.scene = scene;
        
        // Create the gray square
        this.sprite = scene.add.rectangle(x, y, 40, 40, 0x808080);
        this.sprite.setStrokeStyle(3, 0x404040);
        
        // Add physics
        scene.physics.add.existing(this.sprite);
        this.sprite.body.setBounce(0.2);
        this.sprite.body.setCollideWorldBounds(true);
        this.sprite.body.setMaxVelocity(300, 600);
        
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
        
        // Add eyes to make it more character-like
        this.leftEye = scene.add.circle(x - 8, y - 5, 4, 0x000000);
        this.rightEye = scene.add.circle(x + 8, y - 5, 4, 0x000000);
        
        // Evil expression (antagonist turned protagonist)
        this.mouth = scene.add.graphics();
        this.mouth.lineStyle(2, 0x000000);
        this.updateMouth(x, y);
        
        // Input keys
        this.cursors = scene.input.keyboard.createCursorKeys();
        this.jumpKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    }

    updateMouth(x, y) {
        this.mouth.clear();
        this.mouth.lineStyle(2, 0x000000);
        // Evil smirk
        this.mouth.beginPath();
        this.mouth.moveTo(x - 10, y + 8);
        this.mouth.lineTo(x, y + 12);
        this.mouth.lineTo(x + 10, y + 8);
        this.mouth.strokePath();
    }

    update() {
        const body = this.sprite.body;
        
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
            this.targetAngle = this.sprite.angle - 90;
        } else if (wantToMoveRight && !this.isRolling) {
            this.isRolling = true;
            this.rollDirection = 1;
            this.rotationProgress = 0;
            this.targetAngle = this.sprite.angle + 90;
        }
        
        // Handle square rolling physics
        if (this.isRolling && this.isOnGround) {
            this.rotationProgress += 0.05; // Roll speed
            
            if (this.rotationProgress >= 1) {
                // Complete the roll
                this.sprite.angle = this.targetAngle;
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
                this.sprite.angle = startAngle + (90 * this.rollDirection * easeInOutQuad);
                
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
        
        // Update eyes and mouth position to follow the square
        const pos = this.sprite.getCenter();
        
        // Calculate eye offset based on rotation
        const angle = Phaser.Math.DegToRad(this.sprite.angle);
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        
        // Left eye
        const leftEyeX = -8;
        const leftEyeY = -5;
        this.leftEye.setPosition(
            pos.x + (leftEyeX * cos - leftEyeY * sin),
            pos.y + (leftEyeX * sin + leftEyeY * cos)
        );
        
        // Right eye
        const rightEyeX = 8;
        const rightEyeY = -5;
        this.rightEye.setPosition(
            pos.x + (rightEyeX * cos - rightEyeY * sin),
            pos.y + (rightEyeX * sin + rightEyeY * cos)
        );
        
        // Update mouth
        this.updateMouth(pos.x, pos.y);
    }

    getX() {
        return this.sprite.x;
    }

    getY() {
        return this.sprite.y;
    }

    getSprite() {
        return this.sprite;
    }

    destroy() {
        this.sprite.destroy();
        this.leftEye.destroy();
        this.rightEye.destroy();
        this.mouth.destroy();
    }
}
