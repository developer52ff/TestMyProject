import * as PIXI from 'pixi.js';
import wheelImage from 'assets/panels/start_panel/wheel.png';
import wheelArrowImage from 'assets/panels/start_panel/wheel_arrow.png';
import buttonStartImage from 'assets/panels/start_panel/Buttom start.png';
import bgAnimFrame1 from 'assets/panels/start_panel/bg_anim/vecteezy_set-of-three-particle-flame-explosions-in-a-shock-wave-effect_2018577.mov Comp 1_00198.webp';
import bgAnimFrame2 from 'assets/panels/start_panel/bg_anim/vecteezy_set-of-three-particle-flame-explosions-in-a-shock-wave-effect_2018577.mov Comp 1_00200.webp';
import bgAnimFrame3 from 'assets/panels/start_panel/bg_anim/vecteezy_set-of-three-particle-flame-explosions-in-a-shock-wave-effect_2018577.mov Comp 1_00202.webp';
import bgAnimFrame4 from 'assets/panels/start_panel/bg_anim/vecteezy_set-of-three-particle-flame-explosions-in-a-shock-wave-effect_2018577.mov Comp 1_00204.webp';
import bgAnimFrame5 from 'assets/panels/start_panel/bg_anim/vecteezy_set-of-three-particle-flame-explosions-in-a-shock-wave-effect_2018577.mov Comp 1_00207.webp';
import bgAnimFrame6 from 'assets/panels/start_panel/bg_anim/vecteezy_set-of-three-particle-flame-explosions-in-a-shock-wave-effect_2018577.mov Comp 1_00209.webp';

export class StartPanel {
    private container: PIXI.Container;
    private contentContainer: PIXI.Container;
    private background: PIXI.Graphics;
    private bgAnimation: PIXI.AnimatedSprite | null = null;
    private bgAnimationTextures: PIXI.Texture[] = [];
    private wheel: PIXI.Sprite;
    private wheelArrow: PIXI.Sprite;
    private buttonStart: PIXI.Sprite;
    private app: PIXI.Application;
    private screenWidth: number;
    private screenHeight: number;
    private referenceScreenWidth: number;
    private referenceScreenHeight: number;
    private isDisabled: boolean = false;
    private ui: any = null; // Reference to UI component

    // Position control fields
    public wheelX: number = 0;
    public wheelY: number = -20;
    public wheelArrowX: number = -4;
    public wheelArrowY: number = -62;
    public buttonStartX: number = 0;
    public buttonStartY: number = 185;

    // Scale control fields
    public wheelScale: number = 0.55;
    public wheelArrowScale: number = 0.60;
    public buttonStartScale: number = 0.5;

    // Height offset for rescaling calculation
    public wheelHeightOffset: number = 0;

    // Spin control fields
    public spinSpeed: number = 720; // degrees per second
    public endAngle: number = 765; // final rotation angle in degrees
    public spinTime: number = 2000; // time in milliseconds

    // Animation fields
    public appearAnimationDuration: number = 500; // time in milliseconds
    public hideAnimationDuration: number = 500; // time in milliseconds
    public bgAnimationSpeed: number = 0.2; // Animation speed for background animation
    public bgAnimationFadeDuration: number = 500; // time in milliseconds for fade out
    public bgAnimationInitialAlpha: number = 0.5; // Initial transparency (0-1)
    public bgAnimationFinalAlpha: number = 0; // Final transparency (0-1)

    private isSpinning: boolean = false;
    private spinStartAngle: number = 0;
    private spinTargetAngle: number = 0;
    private spinStartTime: number = 0;
    private spinTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private showTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private hideTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private bgAnimationFadeTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private bgAnimationPlayTicker: ((ticker: PIXI.Ticker) => void) | null = null;

    constructor(app: PIXI.Application, screenWidth: number, screenHeight: number, ui?: any) {
        this.app = app;
        this.screenWidth = screenWidth;
        this.screenHeight = screenHeight;
        this.referenceScreenWidth = screenWidth;
        this.referenceScreenHeight = screenHeight;
        this.ui = ui || null;
        this.container = new PIXI.Container();
        
        // Create content container for wheel, arrow, and button
        this.contentContainer = new PIXI.Container();
        
        // Create semi-transparent black background
        this.background = new PIXI.Graphics();
        this.background.rect(0, 0, this.screenWidth, this.screenHeight);
        this.background.fill({ color: 0x000000, alpha: 0.5 });
        
        this.container.addChild(this.background);
        this.container.addChild(this.contentContainer);
        
        // Panel is hidden by default
        this.container.visible = false;
        this.isDisabled = true;
        
        this.app.stage.addChild(this.container);
    }

    public init(): Promise<void> {
        // Load textures using imported images
        return Promise.all([
            PIXI.Assets.load(wheelImage),
            PIXI.Assets.load(wheelArrowImage),
            PIXI.Assets.load(buttonStartImage),
            PIXI.Assets.load(bgAnimFrame1),
            PIXI.Assets.load(bgAnimFrame2),
            PIXI.Assets.load(bgAnimFrame3),
            PIXI.Assets.load(bgAnimFrame4),
            PIXI.Assets.load(bgAnimFrame5),
            PIXI.Assets.load(bgAnimFrame6)
        ]).then(([wheelTexture, wheelArrowTexture, buttonStartTexture, bgFrame1, bgFrame2, bgFrame3, bgFrame4, bgFrame5, bgFrame6]) => {
            // Store background animation textures
            this.bgAnimationTextures = [bgFrame1, bgFrame2, bgFrame3, bgFrame4, bgFrame5, bgFrame6];
            
            // Create background animation sprite
            this.bgAnimation = new PIXI.AnimatedSprite(this.bgAnimationTextures);
            this.bgAnimation.anchor.set(0.5, 0.5);
            this.bgAnimation.animationSpeed = this.bgAnimationSpeed;
            this.bgAnimation.loop = false;
            this.bgAnimation.visible = false;
            this.bgAnimation.alpha = this.bgAnimationInitialAlpha;
            
            // Add background animation behind wheel (before wheel in z-order)
            this.contentContainer.addChildAt(this.bgAnimation, 0);
            // Create wheel sprite
            this.wheel = new PIXI.Sprite(wheelTexture);
            this.wheel.anchor.set(0.5, 0.5);
            
            // Create wheel arrow sprite
            this.wheelArrow = new PIXI.Sprite(wheelArrowTexture);
            this.wheelArrow.anchor.set(0.5, 0.5);
            
            // Create button start sprite (interactive)
            this.buttonStart = new PIXI.Sprite(buttonStartTexture);
            this.buttonStart.anchor.set(0.5, 0.5);
            this.buttonStart.eventMode = 'static';
            this.buttonStart.cursor = 'pointer';
            
            // Add sprites to content container
            this.contentContainer.addChild(this.wheel);
            this.contentContainer.addChild(this.wheelArrow);
            this.contentContainer.addChild(this.buttonStart);
            
            // Set up button interaction
            this.setupButtonStart();
            
            // Initial positioning and scaling
            this.updateLayout();
            
            // Set initial scale to 0 for appear animation
            if (this.contentContainer) {
                this.contentContainer.scale.set(0);
            }
        });
    }

    private setupButtonStart(): void {
        // Handle pointer down (press)
        this.buttonStart.on('pointerdown', () => {
            if (this.isSpinning || this.isDisabled) {
                return;
            }
            // Scale animation on press
            const originalScale = this.buttonStart.scale.x;
            this.buttonStart.scale.set(originalScale * 0.9);
        });

        // Handle pointer up (release)
        this.buttonStart.on('pointerup', () => {
            if (this.isSpinning || this.isDisabled) {
                return;
            }
            // Reset scale and spin the wheel
            const originalScale = this.buttonStart.scale.x / 0.9;
            this.buttonStart.scale.set(originalScale);
            this.spinWheel();
        });

        // Handle pointer up outside (if user drags outside)
        this.buttonStart.on('pointerupoutside', () => {
            if (this.isSpinning || this.isDisabled) {
                return;
            }
            const originalScale = this.buttonStart.scale.x / 0.9;
            this.buttonStart.scale.set(originalScale);
        });
    }

    private updateLayout(): void {
        // Update background size
        this.background.clear();
        this.background.rect(0, 0, this.screenWidth, this.screenHeight);
        this.background.fill({ color: 0x000000, alpha: 0.5 });

        if (!this.wheel || !this.wheelArrow || !this.buttonStart) {
            return;
        }

        // Determine orientation
        const isLandscape = this.screenWidth > this.screenHeight;
        
        // Calculate screen scale factor based on orientation
        // Landscape: scale by height, Portrait: scale by width
        const screenScaleFactor = isLandscape 
            ? this.screenHeight / this.referenceScreenHeight
            : this.screenWidth / this.referenceScreenWidth;
        
        // First, apply user-defined scales to calculate wheel dimensions
        const baseWheelWidth = this.wheel.texture.width * this.wheelScale;
        const baseWheelHeight = this.wheel.texture.height * this.wheelScale;
        const baseWheelHeightWithOffset = baseWheelHeight + this.wheelHeightOffset;
        
        // Apply screen scale factor to make it grow/shrink with screen size
        const wheelScaledWidth = baseWheelWidth * screenScaleFactor;
        const wheelScaledHeight = baseWheelHeight * screenScaleFactor;
        const wheelScaledHeightWithOffset = baseWheelHeightWithOffset * screenScaleFactor;
        
        // Calculate container scale factors if wheel exceeds screen dimensions
        let widthScale = 1;
        let heightScale = 1;
        
        if (wheelScaledWidth > this.screenWidth) {
            widthScale = this.screenWidth / wheelScaledWidth;
        }
        
        if (wheelScaledHeightWithOffset > this.screenHeight) {
            heightScale = this.screenHeight / wheelScaledHeightWithOffset;
        }
        
        // Use the minimum scale to ensure everything fits both width and height
        // Then apply the screen scale factor
        const containerScale = Math.min(widthScale, heightScale) * screenScaleFactor;

        // Position content container at screen center for scaling from center
        this.contentContainer.x = this.screenWidth / 2;
        this.contentContainer.y = this.screenHeight / 2;
        this.contentContainer.pivot.set(0, 0);

        // Position wheel relative to container center (0, 0 is now screen center)
        this.wheel.x = this.wheelX;
        this.wheel.y = this.wheelY;
        this.wheel.scale.set(this.wheelScale * containerScale);

        // Position wheel arrow relative to wheel position (offset also scales with container)
        this.wheelArrow.x = this.wheel.x + (this.wheelArrowX * containerScale);
        this.wheelArrow.y = this.wheel.y + (this.wheelArrowY * containerScale);
        this.wheelArrow.scale.set(this.wheelArrowScale * containerScale);

        // Position button relative to wheel position (offset also scales with container)
        this.buttonStart.x = this.wheel.x + (this.buttonStartX * containerScale);
        this.buttonStart.y = this.wheel.y + (this.buttonStartY * containerScale);
        this.buttonStart.scale.set(this.buttonStartScale * containerScale);

        // Update background animation position and scale if it exists
        if (this.bgAnimation && this.bgAnimationTextures.length > 0) {
            // Calculate scale to cover whole screen while maintaining aspect ratio
            const animTexture = this.bgAnimationTextures[0];
            const animWidth = animTexture.width;
            const animHeight = animTexture.height;
            
            // Calculate scale factors for width and height
            const scaleX = this.screenWidth / animWidth;
            const scaleY = this.screenHeight / animHeight;
            
            // Use the larger scale to ensure it covers the whole screen
            const scale = Math.max(scaleX, scaleY);
            this.bgAnimation.scale.set(scale);
            
            // Center the animation at screen center (0, 0 in contentContainer coordinates)
            this.bgAnimation.x = 0;
            this.bgAnimation.y = 0;
        }
    }

    public resize(width: number, height: number): void {
        this.screenWidth = width;
        this.screenHeight = height;
        this.updateLayout();
    }

    public getContainer(): PIXI.Container {
        return this.container;
    }

    public activate(): void {
        if (!this.isDisabled || !this.contentContainer) {
            return; // Already active or content not ready
        }

        // Show container and background immediately
        this.container.visible = true;
        if (this.background) {
            this.background.visible = true;
        }

        // Enable button interaction
        if (this.buttonStart) {
            this.buttonStart.eventMode = 'static';
        }

        // Disable green button in UI when panel is active
        if (this.ui) {
            this.ui.disableGreenButton();
        }

        // Start appear animation
        this.startAppearAnimation();
    }

    private startAppearAnimation(): void {
        if (!this.contentContainer) {
            return;
        }

        const appearStartTime = Date.now();
        const startScale = 0;
        const targetScale = 1;

        // Stop any existing show ticker
        if (this.showTicker) {
            this.app.ticker.remove(this.showTicker);
        }

        // Create appear animation ticker
        this.showTicker = (ticker: PIXI.Ticker) => {
            const elapsed = Date.now() - appearStartTime;
            const progress = Math.min(elapsed / this.appearAnimationDuration, 1);

            // Easing function for smooth scale up (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);

            // Scale up from 0 to 1
            const currentScale = startScale + (targetScale - startScale) * easeOut;
            this.contentContainer.scale.set(currentScale);

            // Check if animation is complete
            if (progress >= 1) {
                // Ensure final scale is set exactly to 1
                this.contentContainer.scale.set(1);
                this.isDisabled = false;
                
                if (this.showTicker) {
                    this.app.ticker.remove(this.showTicker);
                    this.showTicker = null;
                }
            }
        };

        this.app.ticker.add(this.showTicker);
    }

    public show(): void {
        // Legacy method - use activate() instead
        this.activate();
    }

    public hide(): void {
        this.container.visible = false;
    }

    private spinWheel(): void {
        if (this.isSpinning || !this.wheel) {
            return;
        }

        this.isSpinning = true;
        this.spinStartAngle = this.wheel.rotation;
        
        // Convert end angle from degrees to radians
        const endAngleRad = (this.endAngle * Math.PI) / 180;
        
        // Calculate total rotation based on spin speed and time
        // spinSpeed is in degrees per second, spinTime is in milliseconds
        const totalDegreesToRotate = (this.spinSpeed * this.spinTime) / 1000;
        const totalRadiansToRotate = (totalDegreesToRotate * Math.PI) / 180;
        
        // Calculate minimum rotation needed to reach endAngle from start
        let minRotationToEnd = endAngleRad - this.spinStartAngle;
        
        // Normalize to positive rotation (add full rotations if needed)
        while (minRotationToEnd < 0) {
            minRotationToEnd += Math.PI * 2;
        }
        
        // Calculate how many full rotations we should add based on spin speed
        const fullRotationsToAdd = Math.floor(totalRadiansToRotate / (Math.PI * 2));
        
        // Target rotation: start + full rotations + path to end angle
        this.spinTargetAngle = this.spinStartAngle + (fullRotationsToAdd * Math.PI * 2) + minRotationToEnd;
        
        this.spinStartTime = Date.now();

        // Stop any existing ticker
        if (this.spinTicker) {
            this.app.ticker.remove(this.spinTicker);
        }

        // Create animation ticker
        this.spinTicker = (ticker: PIXI.Ticker) => {
            if (!this.wheel) {
                return;
            }

            const elapsed = Date.now() - this.spinStartTime;
            const progress = Math.min(elapsed / this.spinTime, 1);

            // Easing function for smooth deceleration (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);

            // Calculate current rotation
            const rotationDelta = this.spinTargetAngle - this.spinStartAngle;
            const currentRotation = this.spinStartAngle + (rotationDelta * easeOut);
            this.wheel.rotation = currentRotation;

            // Check if animation is complete
            if (progress >= 1) {
                // Ensure final angle is set exactly to endAngle
                this.wheel.rotation = endAngleRad;
                this.isSpinning = false;
                
                if (this.spinTicker) {
                    this.app.ticker.remove(this.spinTicker);
                    this.spinTicker = null;
                }
                
                // Start background animation after wheel stops
                this.startBackgroundAnimation();
            }
        };

        this.app.ticker.add(this.spinTicker);
    }

    private startBackgroundAnimation(): void {
        if (!this.bgAnimation) {
            return;
        }

        // Calculate scale to cover whole screen while maintaining aspect ratio
        const animTexture = this.bgAnimationTextures[0];
        if (!animTexture) {
            return;
        }

        const animWidth = animTexture.width;
        const animHeight = animTexture.height;
        
        // Calculate scale factors for width and height
        const scaleX = this.screenWidth / animWidth;
        const scaleY = this.screenHeight / animHeight;
        
        // Use the larger scale to ensure it covers the whole screen
        const scale = Math.max(scaleX, scaleY);
        this.bgAnimation.scale.set(scale);
        
        // Center the animation at screen center (0, 0 in contentContainer coordinates)
        this.bgAnimation.x = 0;
        this.bgAnimation.y = 0;
        
        // Set initial alpha
        this.bgAnimation.alpha = this.bgAnimationInitialAlpha;
        this.bgAnimation.visible = true;
        
        // Reset animation to first frame
        this.bgAnimation.gotoAndStop(0);
        
        // Play animation
        this.bgAnimation.play();
        
        // Monitor animation completion using ticker
        const animationStartTime = Date.now();
        const totalFrames = this.bgAnimationTextures.length;
        const frameDuration = 1000 / (60 * this.bgAnimationSpeed); // Approximate frame duration
        
        // Stop any existing play ticker
        if (this.bgAnimationPlayTicker) {
            this.app.ticker.remove(this.bgAnimationPlayTicker);
        }
        
        this.bgAnimationPlayTicker = (ticker: PIXI.Ticker) => {
            if (!this.bgAnimation) {
                return;
            }
            
            // Check if animation has completed (reached last frame and not looping)
            if (!this.bgAnimation.loop && this.bgAnimation.currentFrame >= totalFrames - 1) {
                // Animation complete, start fade out
                if (this.bgAnimationPlayTicker) {
                    this.app.ticker.remove(this.bgAnimationPlayTicker);
                    this.bgAnimationPlayTicker = null;
                }
                this.startBackgroundFadeOut();
            }
        };
        
        this.app.ticker.add(this.bgAnimationPlayTicker);
    }

    private startBackgroundFadeOut(): void {
        if (!this.bgAnimation) {
            return;
        }

        const fadeStartTime = Date.now();
        const startAlpha = this.bgAnimation.alpha;
        const targetAlpha = this.bgAnimationFinalAlpha;

        // Stop any existing fade ticker
        if (this.bgAnimationFadeTicker) {
            this.app.ticker.remove(this.bgAnimationFadeTicker);
        }

        // Create fade animation ticker
        this.bgAnimationFadeTicker = (ticker: PIXI.Ticker) => {
            if (!this.bgAnimation) {
                return;
            }

            const elapsed = Date.now() - fadeStartTime;
            const progress = Math.min(elapsed / this.bgAnimationFadeDuration, 1);

            // Linear interpolation for alpha
            const currentAlpha = startAlpha + (targetAlpha - startAlpha) * progress;
            this.bgAnimation.alpha = currentAlpha;

            // Check if fade is complete
            if (progress >= 1) {
                // Hide background animation
                this.bgAnimation.visible = false;
                this.bgAnimation.alpha = this.bgAnimationInitialAlpha; // Reset for next time
                
                // Close the panel
                this.closePanel();
                
                if (this.bgAnimationFadeTicker) {
                    this.app.ticker.remove(this.bgAnimationFadeTicker);
                    this.bgAnimationFadeTicker = null;
                }
            }
        };

        this.app.ticker.add(this.bgAnimationFadeTicker);
    }

    private closePanel(): void {
        if (this.isDisabled || !this.contentContainer) {
            return;
        }

        // Disable button interaction
        if (this.buttonStart) {
            this.buttonStart.eventMode = 'none';
        }

        // Hide background instantly
        this.background.visible = false;
        
        // Disable the panel
        this.disable();
    }

    private onCloseCallback: (() => void) | null = null;

    public setOnCloseCallback(callback: () => void): void {
        this.onCloseCallback = callback;
    }

    private disable(): void {
        this.isDisabled = true;
        
        // Call onClose callback if set
        if (this.onCloseCallback) {
            this.onCloseCallback();
        }
        this.container.visible = false;
        
        // Disable button interaction
        if (this.buttonStart) {
            this.buttonStart.eventMode = 'none';
        }
        
        // Re-enable green button in UI when panel is disabled
        if (this.ui) {
            this.ui.enableGreenButton();
        }
    }

    public isPanelDisabled(): boolean {
        return this.isDisabled;
    }
}