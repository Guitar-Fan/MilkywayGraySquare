import Phaser from 'phaser';

export default class IntroScene extends Phaser.Scene {
    constructor() {
        super({ key: 'IntroScene' });
        this.currentSlide = 0;
        this.slides = [];
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Dark background
        this.bgGraphics = this.add.graphics();
        this.bgGraphics.fillStyle(0x0a0a0a, 1);
        this.bgGraphics.fillRect(0, 0, width, height);

        // Skip text
        this.skipText = this.add.text(width - 20, height - 20, 'Press SPACE to skip', {
            fontSize: '14px',
            fontFamily: 'Arial',
            color: '#666666'
        }).setOrigin(1, 1);

        // Define cutscene slides
        this.slides = [
            { type: 'title', text: 'LONG AGO...' },
            { type: 'battle', text: 'The Red Ball fought the mighty Square King...' },
            { type: 'defeat', text: 'And emerged victorious...' },
            { type: 'tyranny', text: 'The Red Balls began their reign of terror...' },
            { type: 'vaporize', text: 'Squares were vaporized for sport...' },
            { type: 'hiding', text: 'The survivors fled deep into the forest...' },
            { type: 'hope', text: 'But one brave square refused to hide...' },
            { type: 'destiny', text: 'Destiny calls for a hero...' }
        ];

        // Input
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.enterKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);

        // Start first slide
        this.showSlide(0);
    }

    showSlide(index) {
        // Clear previous slide
        if (this.slideContainer) {
            this.slideContainer.destroy();
        }

        if (index >= this.slides.length) {
            // End of cutscene
            this.scene.start('MenuScene');
            return;
        }

        this.currentSlide = index;
        const slide = this.slides[index];
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        this.slideContainer = this.add.container(0, 0);

        // Create slide based on type
        switch(slide.type) {
            case 'title':
                this.createTitleSlide(slide.text, width, height);
                break;
            case 'battle':
                this.createBattleSlide(slide.text, width, height);
                break;
            case 'defeat':
                this.createDefeatSlide(slide.text, width, height);
                break;
            case 'tyranny':
                this.createTyrannySlide(slide.text, width, height);
                break;
            case 'vaporize':
                this.createVaporizeSlide(slide.text, width, height);
                break;
            case 'hiding':
                this.createHidingSlide(slide.text, width, height);
                break;
            case 'hope':
                this.createHopeSlide(slide.text, width, height);
                break;
            case 'destiny':
                this.createDestinySlide(slide.text, width, height);
                break;
        }

        // Add narrative text
        const narrativeText = this.add.text(width / 2, height - 60, slide.text, {
            fontSize: '20px',
            fontFamily: 'Arial',
            color: '#ffffff',
            align: 'center',
            stroke: '#000000',
            strokeThickness: 3,
            wordWrap: { width: width - 100 }
        }).setOrigin(0.5);
        narrativeText.setAlpha(0);

        this.slideContainer.add(narrativeText);

        // Fade in text
        this.tweens.add({
            targets: narrativeText,
            alpha: 1,
            duration: 1000,
            onComplete: () => {
                // Auto-advance after 4 seconds
                this.time.delayedCall(4000, () => {
                    this.nextSlide();
                });
            }
        });
    }

    createTitleSlide(text, width, height) {
        const title = this.add.text(width / 2, height / 2, 'LONG AGO...', {
            fontSize: '72px',
            fontFamily: 'Arial Black',
            color: '#808080',
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5);
        title.setAlpha(0);
        this.slideContainer.add(title);

        this.tweens.add({
            targets: title,
            alpha: 1,
            duration: 2000
        });
    }

    createBattleSlide(text, width, height) {
        // Red Ball (victorious)
        const redBall = this.add.graphics();
        redBall.fillStyle(0xff0000, 1);
        redBall.fillCircle(width / 2 - 100, height / 2, 40);
        redBall.lineStyle(3, 0xcc0000);
        redBall.strokeCircle(width / 2 - 100, height / 2, 40);

        // Angry eyes
        redBall.fillStyle(0x000000, 1);
        redBall.fillCircle(width / 2 - 115, height / 2 - 10, 5);
        redBall.fillCircle(width / 2 - 85, height / 2 - 10, 5);

        // Square King (defeated, gray and cracked)
        const squareKing = this.add.graphics();
        squareKing.fillStyle(0x606060, 1);
        squareKing.fillRect(width / 2 + 50, height / 2 - 40, 80, 80);
        squareKing.lineStyle(4, 0x303030);
        squareKing.strokeRect(width / 2 + 50, height / 2 - 40, 80, 80);

        // Crown on square
        squareKing.fillStyle(0xFFD700, 1);
        squareKing.fillTriangle(
            width / 2 + 65, height / 2 - 40,
            width / 2 + 90, height / 2 - 60,
            width / 2 + 115, height / 2 - 40
        );

        // Crack in square
        squareKing.lineStyle(3, 0x000000);
        squareKing.beginPath();
        squareKing.moveTo(width / 2 + 90, height / 2 - 40);
        squareKing.lineTo(width / 2 + 80, height / 2);
        squareKing.lineTo(width / 2 + 100, height / 2 + 20);
        squareKing.lineTo(width / 2 + 90, height / 2 + 40);
        squareKing.strokePath();

        this.slideContainer.add([redBall, squareKing]);

        // Lightning effect
        this.createLightningFlash();
    }

    createDefeatSlide(text, width, height) {
        // Fallen crown
        const crown = this.add.graphics();
        crown.fillStyle(0xFFD700, 1);
        crown.fillTriangle(width / 2 - 20, height / 2 + 30, width / 2, height / 2, width / 2 + 20, height / 2 + 30);
        crown.setRotation(0.5);

        // Shattered square pieces
        for (let i = 0; i < 8; i++) {
            const piece = this.add.rectangle(
                width / 2 + Phaser.Math.Between(-80, 80),
                height / 2 + Phaser.Math.Between(-40, 40),
                Phaser.Math.Between(10, 30),
                Phaser.Math.Between(10, 30),
                0x404040
            );
            piece.setRotation(Phaser.Math.FloatBetween(0, Math.PI));
            this.slideContainer.add(piece);
        }

        this.slideContainer.add(crown);
    }

    createTyrannySlide(text, width, height) {
        // Multiple menacing red balls
        for (let i = 0; i < 5; i++) {
            const x = 150 + i * 130;
            const y = height / 2 - 50 + Math.sin(i) * 30;

            const ball = this.add.graphics();
            ball.fillStyle(0xff0000, 1);
            ball.fillCircle(x, y, 30);
            ball.lineStyle(2, 0xcc0000);
            ball.strokeCircle(x, y, 30);

            // Evil eyes
            ball.fillStyle(0x000000, 1);
            ball.fillCircle(x - 10, y - 8, 4);
            ball.fillCircle(x + 10, y - 8, 4);

            // Menacing eyebrows
            ball.lineStyle(3, 0x000000);
            ball.beginPath();
            ball.moveTo(x - 15, y - 15);
            ball.lineTo(x - 5, y - 12);
            ball.moveTo(x + 15, y - 15);
            ball.lineTo(x + 5, y - 12);
            ball.strokePath();

            this.slideContainer.add(ball);

            // Bouncing animation
            this.tweens.add({
                targets: ball,
                y: y - 20,
                duration: 500,
                yoyo: true,
                repeat: -1,
                delay: i * 200
            });
        }

        // Scared squares below
        for (let i = 0; i < 4; i++) {
            const square = this.add.rectangle(
                200 + i * 120,
                height / 2 + 80,
                30, 30, 0x606060
            );
            square.setStrokeStyle(2, 0x404040);
            this.slideContainer.add(square);
        }
    }

    createVaporizeSlide(text, width, height) {
        // Red ball jumping
        const redBall = this.add.graphics();
        redBall.fillStyle(0xff0000, 1);
        redBall.fillCircle(width / 2, height / 2 - 80, 35);
        redBall.lineStyle(3, 0xcc0000);
        redBall.strokeCircle(width / 2, height / 2 - 80, 35);

        this.slideContainer.add(redBall);

        // Square being vaporized
        const dyingSquare = this.add.graphics();
        dyingSquare.fillStyle(0x808080, 0.5);
        dyingSquare.fillRect(width / 2 - 20, height / 2 + 20, 40, 40);

        this.slideContainer.add(dyingSquare);

        // Particle explosion effect
        for (let i = 0; i < 20; i++) {
            const particle = this.add.circle(
                width / 2,
                height / 2 + 40,
                Phaser.Math.Between(2, 5),
                0x808080,
                0.8
            );
            this.slideContainer.add(particle);

            this.tweens.add({
                targets: particle,
                x: width / 2 + Phaser.Math.Between(-80, 80),
                y: height / 2 + 40 + Phaser.Math.Between(-60, 60),
                alpha: 0,
                scale: 0,
                duration: 1500,
                ease: 'Cubic.easeOut'
            });
        }

        // Red ball jumping animation
        this.tweens.add({
            targets: redBall,
            y: height / 2 - 30,
            duration: 400,
            yoyo: true,
            ease: 'Quad.easeOut'
        });
    }

    createHidingSlide(text, width, height) {
        // Dark forest background
        const forest = this.add.graphics();
        forest.fillStyle(0x1a3d1a, 1);
        forest.fillRect(0, 0, width, height);

        // Trees
        for (let i = 0; i < 8; i++) {
            const treeX = i * 110;
            // Trunk
            forest.fillStyle(0x4a2f1a, 1);
            forest.fillRect(treeX + 30, height / 2, 20, 100);
            // Foliage
            forest.fillStyle(0x2d5016, 1);
            forest.fillCircle(treeX + 40, height / 2 - 10, 40);
            forest.fillCircle(treeX + 20, height / 2 + 10, 35);
            forest.fillCircle(treeX + 60, height / 2 + 10, 35);
        }

        this.slideContainer.add(forest);

        // Hidden squares (partially visible)
        for (let i = 0; i < 6; i++) {
            const square = this.add.rectangle(
                100 + i * 120,
                height / 2 + 60 + Phaser.Math.Between(-20, 20),
                25, 25, 0x606060, 0.6
            );
            square.setStrokeStyle(2, 0x404040);
            this.slideContainer.add(square);
        }

        // Moonlight effect
        const moonlight = this.add.circle(width / 2, height / 2, 200, 0xffffff, 0.05);
        this.slideContainer.add(moonlight);
    }

    createHopeSlide(text, width, height) {
        // Spotlight effect
        const spotlight = this.add.graphics();
        spotlight.fillStyle(0xffffff, 0.1);
        spotlight.fillCircle(width / 2, height / 2, 150);
        this.slideContainer.add(spotlight);

        // The brave gray square (larger, detailed)
        const hero = this.add.graphics();
        
        // Shadow
        hero.fillStyle(0x000000, 0.3);
        hero.fillEllipse(width / 2, height / 2 + 60, 60, 20);
        
        // Main body with gradient effect
        hero.fillStyle(0xa0a0a0, 1);
        hero.fillRect(width / 2 - 40, height / 2 - 40, 80, 80);
        hero.fillStyle(0x606060, 0.5);
        hero.fillRect(width / 2 - 40, height / 2 + 20, 80, 20);
        hero.lineStyle(4, 0x404040);
        hero.strokeRect(width / 2 - 40, height / 2 - 40, 80, 80);

        // Determined eyes
        hero.fillStyle(0xffffff, 1);
        hero.fillCircle(width / 2 - 15, height / 2 - 15, 8);
        hero.fillCircle(width / 2 + 15, height / 2 - 15, 8);
        hero.fillStyle(0x000000, 1);
        hero.fillCircle(width / 2 - 15, height / 2 - 13, 5);
        hero.fillCircle(width / 2 + 15, height / 2 - 13, 5);

        // Determined mouth
        hero.lineStyle(3, 0x000000);
        hero.beginPath();
        hero.moveTo(width / 2 - 15, height / 2 + 15);
        hero.lineTo(width / 2 + 15, height / 2 + 15);
        hero.strokePath();

        this.slideContainer.add(hero);

        // Glowing aura
        const aura = this.add.circle(width / 2, height / 2, 50, 0x808080, 0.2);
        this.slideContainer.add(aura);
        
        this.tweens.add({
            targets: aura,
            scale: 1.3,
            alpha: 0,
            duration: 1500,
            repeat: -1
        });
    }

    createDestinySlide(text, width, height) {
        // Epic background rays
        const rays = this.add.graphics();
        for (let i = 0; i < 12; i++) {
            const angle = (i / 12) * Math.PI * 2;
            rays.fillStyle(0x808080, 0.1);
            rays.beginPath();
            rays.moveTo(width / 2, height / 2);
            rays.lineTo(
                width / 2 + Math.cos(angle) * 400,
                height / 2 + Math.sin(angle) * 400
            );
            rays.lineTo(
                width / 2 + Math.cos(angle + 0.2) * 400,
                height / 2 + Math.sin(angle + 0.2) * 400
            );
            rays.closePath();
            rays.fillPath();
        }
        this.slideContainer.add(rays);

        // Rotate rays
        this.tweens.add({
            targets: rays,
            angle: 360,
            duration: 20000,
            repeat: -1
        });

        // Silhouette of hero square
        const heroSilhouette = this.add.rectangle(width / 2, height / 2, 60, 60, 0x404040);
        heroSilhouette.setStrokeStyle(3, 0x808080);
        this.slideContainer.add(heroSilhouette);

        // VS text
        const vsText = this.add.text(width / 2, height / 2 + 100, 'VS', {
            fontSize: '48px',
            fontFamily: 'Arial Black',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 6
        }).setOrigin(0.5);
        this.slideContainer.add(vsText);

        // Silhouette of red ball leader (larger, menacing)
        const enemyLeader = this.add.circle(width / 2, height / 2 + 180, 40, 0x660000);
        enemyLeader.setStrokeStyle(4, 0xff0000);
        this.slideContainer.add(enemyLeader);

        // Crown on enemy leader
        const crown = this.add.graphics();
        crown.fillStyle(0xFFD700, 1);
        crown.fillTriangle(
            width / 2 - 20, height / 2 + 140,
            width / 2, height / 2 + 115,
            width / 2 + 20, height / 2 + 140
        );
        this.slideContainer.add(crown);

        // Pulse animations
        this.tweens.add({
            targets: heroSilhouette,
            scale: 1.1,
            duration: 1000,
            yoyo: true,
            repeat: -1
        });

        this.tweens.add({
            targets: [enemyLeader, crown],
            scale: 1.1,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            delay: 500
        });
    }

    createLightningFlash() {
        const flash = this.add.rectangle(0, 0, 800, 600, 0xffffff, 0.5);
        flash.setOrigin(0);
        this.slideContainer.add(flash);

        this.tweens.add({
            targets: flash,
            alpha: 0,
            duration: 200
        });
    }

    nextSlide() {
        this.showSlide(this.currentSlide + 1);
    }

    update() {
        // Skip cutscene
        if (Phaser.Input.Keyboard.JustDown(this.spaceKey) || 
            Phaser.Input.Keyboard.JustDown(this.enterKey)) {
            this.scene.start('MenuScene');
        }
    }
}
