import * as PIXI from 'pixi.js';
import scratcherBackImage from 'assets/panels/scratcher_panel/scratcher_back.png';
import handImage from 'assets/panels/scratcher_panel/hand.png';
import x5Frame1Image from 'assets/panels/scratcher_panel/x5_anim/x5_frame_1.webp';
import x5Frame2Image from 'assets/panels/scratcher_panel/x5_anim/x5_frame_2.webp';
import x5Frame3Image from 'assets/panels/scratcher_panel/x5_anim/x5_frame_3.webp';
import x5Frame4Image from 'assets/panels/scratcher_panel/x5_anim/x5_frame_4.webp';
import x5Frame5Image from 'assets/panels/scratcher_panel/x5_anim/x5_frame_5.webp';
import x5Frame6Image from 'assets/panels/scratcher_panel/x5_anim/x5_frame_6.webp';
import x5Frame7Image from 'assets/panels/scratcher_panel/x5_anim/x5_frame_7.webp';
import x10Frame1Image from 'assets/panels/scratcher_panel/x10_anim/x10_frame_1.webp';
import x10Frame2Image from 'assets/panels/scratcher_panel/x10_anim/x10_frame_2.webp';
import x10Frame3Image from 'assets/panels/scratcher_panel/x10_anim/x10_frame_3.webp';
import x10Frame4Image from 'assets/panels/scratcher_panel/x10_anim/x10_frame_4.webp';
import x10Frame5Image from 'assets/panels/scratcher_panel/x10_anim/x10_frame_5.webp';
import x10Frame6Image from 'assets/panels/scratcher_panel/x10_anim/x10_frame_6.webp';
import x10Frame7Image from 'assets/panels/scratcher_panel/x10_anim/x10_frame_7.webp';
import kissFrame1Image from 'assets/panels/scratcher_panel/kiss_anim/kiss_frame_1.webp';
import kissFrame2Image from 'assets/panels/scratcher_panel/kiss_anim/kiss_frame_2.webp';
import kissFrame3Image from 'assets/panels/scratcher_panel/kiss_anim/kiss_frame_3.webp';
import kissFrame4Image from 'assets/panels/scratcher_panel/kiss_anim/kiss_frame_4.webp';
import kissFrame5Image from 'assets/panels/scratcher_panel/kiss_anim/kiss_frame_5.webp';
import kissFrame6Image from 'assets/panels/scratcher_panel/kiss_anim/kiss_frame_6.webp';
import kissFrame7Image from 'assets/panels/scratcher_panel/kiss_anim/kiss_frame_7.webp';
import coinsFrame1Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00003.png';
import coinsFrame2Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00006.png';
import coinsFrame3Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00009.png';
import coinsFrame4Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00012.png';
import coinsFrame5Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00015.png';
import coinsFrame6Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00018.png';
import coinsFrame7Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00021.png';
import coinsFrame8Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00024.png';
import coinsFrame9Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00027.png';
import coinsFrame10Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00030.png';
import coinsFrame11Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00033.png';
import coinsFrame12Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00036.png';
import coinsFrame13Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00039.png';
import coinsFrame14Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00042.png';
import coinsFrame15Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00045.png';
import coinsFrame16Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00048.png';
import coinsFrame17Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00051.png';
import coinsFrame18Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00054.png';
import coinsFrame19Image from 'assets/panels/scratcher_panel/coins_anim/coins drop.mov Comp 1_00057.png';
import heartFrame1Image from 'assets/panels/scratcher_panel/heart_anim/взрыв сердечка.mov Comp 1_00010.png';
import heartFrame2Image from 'assets/panels/scratcher_panel/heart_anim/взрыв сердечка.mov Comp 1_00013.png';
import heartFrame3Image from 'assets/panels/scratcher_panel/heart_anim/взрыв сердечка.mov Comp 1_00016.png';
import heartFrame4Image from 'assets/panels/scratcher_panel/heart_anim/взрыв сердечка.mov Comp 1_00019.png';
import heartFrame5Image from 'assets/panels/scratcher_panel/heart_anim/взрыв сердечка.mov Comp 1_00022.png';
import heartFrame6Image from 'assets/panels/scratcher_panel/heart_anim/взрыв сердечка.mov Comp 1_00025.png';
import heartFrame7Image from 'assets/panels/scratcher_panel/heart_anim/взрыв сердечка.mov Comp 1_00028.png';
import heartFrame8Image from 'assets/panels/scratcher_panel/heart_anim/взрыв сердечка.mov Comp 1_00031.png';

export class ScratcherPanel {
    private container: PIXI.Container;
    private contentContainer: PIXI.Container;
    private overlayContainer: PIXI.Container; // Container for coins and heart animations
    private background: PIXI.Graphics;
    private debugBackgroundGraphics: PIXI.Graphics | null = null;
    private debugContentGraphics: PIXI.Graphics | null = null;
    private debugOverlayGraphics: PIXI.Graphics | null = null;
    private blurFilter: PIXI.BlurFilter;
    private scratchers: PIXI.Sprite[][] = [];
    private animationSprites: PIXI.Sprite[][] = [];
    private animationTextures: {
        x5: PIXI.Texture[];
        x10: PIXI.Texture[];
        kiss: PIXI.Texture[];
        coins: PIXI.Texture[];
        heart: PIXI.Texture[];
    } = { x5: [], x10: [], kiss: [], coins: [], heart: [] };
    private coinsSprite: PIXI.Sprite | null = null;
    private heartSprite: PIXI.Sprite | null = null;
    private handSprite: PIXI.Sprite | null = null;
    private clickCount: number = 0;
    private clickedScratchers: Set<string> = new Set();
    private app: PIXI.Application;
    private screenWidth: number;
    private screenHeight: number;
    private referenceScreenWidth: number;
    private referenceScreenHeight: number;
    private previousOrientation: 'landscape' | 'portrait' | null = null;
    private isDisabled: boolean = false;
    private ui: any = null; // Reference to UI component
    private audioManager: any = null; // Reference to AudioManager component

    // Grid control fields
    public gridGap: number = 10; // Gap between scratchers
    public scratcherScale: number = 0.8; // Base scale for each scratcher
    public portraitThreshold: number = 0.5; // Threshold for portrait mode (if width/height < threshold, it's portrait)
    public landscapeBaseScale: number = 0.7; // Base scale relative to screen height in landscape mode (0-1, e.g., 0.7 = 70% of screen height)
    public portraitBaseScale: number = 0.8; // Base scale relative to screen width in portrait mode (0-1, e.g., 0.8 = 80% of screen width)
    public debugMode: boolean = false; // Enable debug colors for containers

    // Hand control fields
    public handScale: number = 0.2; // Scale multiplier for hand sprite
    public handRotation: number = -0.4; // Rotation in radians for hand sprite
    public handAnchorX: number = 0.3; // Anchor X (0-1) for hand sprite
    public handAnchorY: number = 0.0; // Anchor Y (0-1) for hand sprite
    public handPulsationSpeed: number = 1; // Speed of pulsation animation (cycles per second)
    public handPulsationMinScale: number = 0.9; // Minimum scale multiplier for pulsation
    public handPulsationMaxScale: number = 1.1; // Maximum scale multiplier for pulsation

    // Animation fields
    public appearAnimationDuration: number = 500; // time in milliseconds
    public hideAnimationDuration: number = 500; // time in milliseconds
    public scratcherAnimationSpeed: number = 100; // milliseconds per frame for scratcher animations (x5, x10, kiss)
    public coinsAnimationSpeed: number = 50; // milliseconds per frame for coins animation
    public heartAnimationSpeed: number = 50; // milliseconds per frame for heart animation
    public coinsAndHeartScaleMultiplier: number = 1; // Scale multiplier for coins and heart animations

    private showTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private hideTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private handPulsationTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private handBaseScale: number = 1; // Base scale for pulsation animation
    private targetContainerScale: number = 1; // Target container scale for appear animation

    constructor(app: PIXI.Application, screenWidth: number, screenHeight: number, ui?: any, audioManager?: any) {
        this.app = app;
        this.screenWidth = screenWidth;
        this.screenHeight = screenHeight;
        this.referenceScreenWidth = screenWidth;
        this.referenceScreenHeight = screenHeight;
        this.previousOrientation = screenWidth > screenHeight ? 'landscape' : 'portrait';
        this.ui = ui || null;
        this.audioManager = audioManager || null;
        this.container = new PIXI.Container();
        
        // Create content container for scratchers grid
        this.contentContainer = new PIXI.Container();
        
        // Create overlay container for coins and heart animations (on top of scratchers)
        this.overlayContainer = new PIXI.Container();
        
        // Create blurred background
        this.background = new PIXI.Graphics();
        this.background.rect(0, 0, this.screenWidth, this.screenHeight);
        this.background.fill({ color: 0x000000, alpha: 0.5 });
        
        // Apply blur filter to background
        this.blurFilter = new PIXI.BlurFilter();
        this.blurFilter.blur = 10;
        this.background.filters = [this.blurFilter];
        
        this.container.addChild(this.background);
        this.container.addChild(this.contentContainer);
        this.container.addChild(this.overlayContainer); // On top of everything
        
        // Create debug graphics (initially hidden)
        this.createDebugGraphics();
        
        // Panel is hidden by default
        this.container.visible = false;
        this.isDisabled = true;
        
        this.app.stage.addChild(this.container);
    }
    
    private createDebugGraphics(): void {
        // Debug graphics for background container (red)
        this.debugBackgroundGraphics = new PIXI.Graphics();
        this.debugBackgroundGraphics.visible = false;
        this.container.addChild(this.debugBackgroundGraphics);
        
        // Debug graphics for content container (green)
        this.debugContentGraphics = new PIXI.Graphics();
        this.debugContentGraphics.visible = false;
        this.contentContainer.addChild(this.debugContentGraphics);
        
        // Debug graphics for overlay container (blue)
        this.debugOverlayGraphics = new PIXI.Graphics();
        this.debugOverlayGraphics.visible = false;
        this.overlayContainer.addChild(this.debugOverlayGraphics);
    }
    
    private updateDebugGraphics(): void {
        if (!this.debugMode) {
            // Hide all debug graphics
            if (this.debugBackgroundGraphics) {
                this.debugBackgroundGraphics.visible = false;
            }
            if (this.debugContentGraphics) {
                this.debugContentGraphics.visible = false;
            }
            if (this.debugOverlayGraphics) {
                this.debugOverlayGraphics.visible = false;
            }
            return;
        }
        
        // Update background debug graphics (red)
        if (this.debugBackgroundGraphics) {
            this.debugBackgroundGraphics.clear();
            this.debugBackgroundGraphics.rect(0, 0, this.screenWidth, this.screenHeight);
            this.debugBackgroundGraphics.stroke({ color: 0xff0000, width: 4, alpha: 0.8 });
            this.debugBackgroundGraphics.visible = true;
        }
        
        // Update content container debug graphics (green)
        // Calculate content container bounds based on scratchers
        if (this.debugContentGraphics && this.scratchers.length > 0 && this.scratchers[0].length > 0) {
            this.debugContentGraphics.clear();
            
            // Get grid bounds
            const scratcherTexture = this.scratchers[0][0].texture;
            const isLandscape = (this.screenWidth / this.screenHeight) >= this.portraitThreshold;
            const effectiveScratcherScale = !isLandscape 
                ? this.scratcherScale * 1.5 
                : this.scratcherScale * 0.7;
            
            const baseScratcherWidth = scratcherTexture.width * effectiveScratcherScale;
            const baseScratcherHeight = scratcherTexture.height * effectiveScratcherScale;
            const baseGridWidth = (baseScratcherWidth * 3) + (this.gridGap * 2);
            const baseGridHeight = (baseScratcherHeight * 3) + (this.gridGap * 2);
            
            // Draw bounds around the grid area
            const gridStartX = -(baseGridWidth / 2);
            const gridStartY = -(baseGridHeight / 2);
            
            this.debugContentGraphics.rect(gridStartX, gridStartY, baseGridWidth, baseGridHeight);
            this.debugContentGraphics.stroke({ color: 0x00ff00, width: 3, alpha: 0.8 });
            this.debugContentGraphics.visible = true;
        }
        
        // Update overlay container debug graphics (blue)
        if (this.debugOverlayGraphics) {
            this.debugOverlayGraphics.clear();
            // Overlay container is at (0,0) relative to main container, so draw full screen bounds
            this.debugOverlayGraphics.rect(0, 0, this.screenWidth, this.screenHeight);
            this.debugOverlayGraphics.stroke({ color: 0x0000ff, width: 2, alpha: 0.8 });
            this.debugOverlayGraphics.visible = true;
        }
    }

    public init(): Promise<void> {
        // Load all textures
        return Promise.all([
            PIXI.Assets.load(scratcherBackImage),
            PIXI.Assets.load(handImage),
            PIXI.Assets.load(x5Frame1Image),
            PIXI.Assets.load(x5Frame2Image),
            PIXI.Assets.load(x5Frame3Image),
            PIXI.Assets.load(x5Frame4Image),
            PIXI.Assets.load(x5Frame5Image),
            PIXI.Assets.load(x5Frame6Image),
            PIXI.Assets.load(x5Frame7Image),
            PIXI.Assets.load(x10Frame1Image),
            PIXI.Assets.load(x10Frame2Image),
            PIXI.Assets.load(x10Frame3Image),
            PIXI.Assets.load(x10Frame4Image),
            PIXI.Assets.load(x10Frame5Image),
            PIXI.Assets.load(x10Frame6Image),
            PIXI.Assets.load(x10Frame7Image),
            PIXI.Assets.load(kissFrame1Image),
            PIXI.Assets.load(kissFrame2Image),
            PIXI.Assets.load(kissFrame3Image),
            PIXI.Assets.load(kissFrame4Image),
            PIXI.Assets.load(kissFrame5Image),
            PIXI.Assets.load(kissFrame6Image),
            PIXI.Assets.load(kissFrame7Image),
            PIXI.Assets.load(coinsFrame1Image),
            PIXI.Assets.load(coinsFrame2Image),
            PIXI.Assets.load(coinsFrame3Image),
            PIXI.Assets.load(coinsFrame4Image),
            PIXI.Assets.load(coinsFrame5Image),
            PIXI.Assets.load(coinsFrame6Image),
            PIXI.Assets.load(coinsFrame7Image),
            PIXI.Assets.load(coinsFrame8Image),
            PIXI.Assets.load(coinsFrame9Image),
            PIXI.Assets.load(coinsFrame10Image),
            PIXI.Assets.load(coinsFrame11Image),
            PIXI.Assets.load(coinsFrame12Image),
            PIXI.Assets.load(coinsFrame13Image),
            PIXI.Assets.load(coinsFrame14Image),
            PIXI.Assets.load(coinsFrame15Image),
            PIXI.Assets.load(coinsFrame16Image),
            PIXI.Assets.load(coinsFrame17Image),
            PIXI.Assets.load(coinsFrame18Image),
            PIXI.Assets.load(coinsFrame19Image),
            PIXI.Assets.load(heartFrame1Image),
            PIXI.Assets.load(heartFrame2Image),
            PIXI.Assets.load(heartFrame3Image),
            PIXI.Assets.load(heartFrame4Image),
            PIXI.Assets.load(heartFrame5Image),
            PIXI.Assets.load(heartFrame6Image),
            PIXI.Assets.load(heartFrame7Image),
            PIXI.Assets.load(heartFrame8Image)
        ]).then(([
            scratcherTexture,
            handTexture,
            x5f1, x5f2, x5f3, x5f4, x5f5, x5f6, x5f7,
            x10f1, x10f2, x10f3, x10f4, x10f5, x10f6, x10f7,
            kissf1, kissf2, kissf3, kissf4, kissf5, kissf6, kissf7,
            coinsf1, coinsf2, coinsf3, coinsf4, coinsf5, coinsf6, coinsf7, coinsf8, coinsf9, coinsf10,
            coinsf11, coinsf12, coinsf13, coinsf14, coinsf15, coinsf16, coinsf17, coinsf18, coinsf19,
            heartf1, heartf2, heartf3, heartf4, heartf5, heartf6, heartf7, heartf8
        ]) => {
            // Store animation textures
            this.animationTextures.x5 = [x5f1, x5f2, x5f3, x5f4, x5f5, x5f6, x5f7];
            this.animationTextures.x10 = [x10f1, x10f2, x10f3, x10f4, x10f5, x10f6, x10f7];
            this.animationTextures.kiss = [kissf1, kissf2, kissf3, kissf4, kissf5, kissf6, kissf7];
            this.animationTextures.coins = [coinsf1, coinsf2, coinsf3, coinsf4, coinsf5, coinsf6, coinsf7, coinsf8, coinsf9, coinsf10,
                coinsf11, coinsf12, coinsf13, coinsf14, coinsf15, coinsf16, coinsf17, coinsf18, coinsf19];
            this.animationTextures.heart = [heartf1, heartf2, heartf3, heartf4, heartf5, heartf6, heartf7, heartf8];
            
            // Create hand sprite and position it on the first scratcher
            this.handSprite = new PIXI.Sprite(handTexture);
            this.handSprite.anchor.set(this.handAnchorX, this.handAnchorY);
            this.handSprite.rotation = this.handRotation;
            this.overlayContainer.addChild(this.handSprite);
            
            // Create 3x3 grid of scratchers
            for (let row = 0; row < 3; row++) {
                this.scratchers[row] = [];
                this.animationSprites[row] = [];
                for (let col = 0; col < 3; col++) {
                    const scratcher = new PIXI.Sprite(scratcherTexture);
                    scratcher.anchor.set(0.5, 0.5);
                    scratcher.eventMode = 'static';
                    scratcher.cursor = 'pointer';
                    
                    // Create animation sprite (initially hidden)
                    const animationSprite = new PIXI.Sprite(x5f1); // placeholder texture
                    animationSprite.anchor.set(0.5, 0.5);
                    animationSprite.visible = false;
                    
                    // Set up click handler with row/col info
                    this.setupScratcherClick(scratcher, row, col);
                    
                    this.scratchers[row][col] = scratcher;
                    this.animationSprites[row][col] = animationSprite;
                    this.contentContainer.addChild(scratcher);
                    this.contentContainer.addChild(animationSprite);
                }
            }
            
            // Initial positioning and scaling
            this.updateLayout();
            
            // Set initial scale to 0 for appear animation
            if (this.contentContainer) {
                this.contentContainer.scale.set(0);
            }
        });
    }

    private setupScratcherClick(scratcher: PIXI.Sprite, row: number, col: number): void {
        scratcher.on('pointerdown', () => {
            if (this.isDisabled) {
                return;
            }
            
            const scratcherKey = `${row}-${col}`;
            
            // Check if this scratcher was already clicked
            if (this.clickedScratchers.has(scratcherKey)) {
                return;
            }
            
            // Check if we've already had 3 clicks
            if (this.clickCount >= 3) {
                return;
            }
            
            // Mark as clicked and increment count
            this.clickedScratchers.add(scratcherKey);
            this.clickCount++;
            
            // Remove hand sprite when any scratcher is clicked
            this.removeHand();
            
            // Determine which animation to play
            let animationType: 'x5' | 'x10' | 'kiss';
            if (this.clickCount === 1) {
                animationType = 'x5';
            } else if (this.clickCount === 2) {
                animationType = 'x10';
            } else {
                animationType = 'kiss';
                // Play wow sound effect when last scratcher opens
                if (this.audioManager && this.audioManager.playWowSound) {
                    this.audioManager.playWowSound();
                }
            }
            
            // Play animation
            this.playAnimation(row, col, animationType);
            
            // Disable this scratcher
            scratcher.eventMode = 'none';
            
            // If this was the third click, disable all remaining scratchers
            if (this.clickCount >= 3) {
                this.disableAllScratchers();
            }
        });
    }
    
    private playAnimation(row: number, col: number, animationType: 'x5' | 'x10' | 'kiss'): void {
        const animationSprite = this.animationSprites[row][col];
        const textures = this.animationTextures[animationType];
        
        if (!animationSprite || !textures || textures.length === 0) {
            return;
        }
        
        // Position animation sprite at the same position as scratcher
        const scratcher = this.scratchers[row][col];
        animationSprite.x = scratcher.x;
        animationSprite.y = scratcher.y;
        animationSprite.scale.set(scratcher.scale.x, scratcher.scale.y);
        animationSprite.visible = true;
        
        // Play animation
        let currentFrame = 0;
        const totalFrames = textures.length;
        
        const animate = () => {
            if (currentFrame < totalFrames) {
                animationSprite.texture = textures[currentFrame];
                currentFrame++;
                
                if (currentFrame < totalFrames) {
                    setTimeout(animate, this.scratcherAnimationSpeed);
                } else {
                    // Animation finished - keep last frame visible
                    animationSprite.texture = textures[totalFrames - 1];
                    
                    // If this was the kiss animation (third click), start coins and heart animations
                    if (animationType === 'kiss') {
                        setTimeout(() => {
                            this.playCoinsAndHeartAnimations();
                        }, 500); // Small delay after kiss animation
                    }
                }
            }
        };
        
        // Start animation
        animate();
    }
    
    private disableAllScratchers(): void {
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                const scratcher = this.scratchers[row][col];
                if (scratcher) {
                    scratcher.eventMode = 'none';
                }
            }
        }
    }
    
    private playCoinsAndHeartAnimations(): void {
        // Create coins sprite
        if (!this.coinsSprite && this.animationTextures.coins.length > 0) {
            this.coinsSprite = new PIXI.Sprite(this.animationTextures.coins[0]);
            this.coinsSprite.anchor.set(0.5, 0.5);
            this.overlayContainer.addChild(this.coinsSprite);
        }
        
        // Create heart sprite (on top of coins)
        if (!this.heartSprite && this.animationTextures.heart.length > 0) {
            this.heartSprite = new PIXI.Sprite(this.animationTextures.heart[0]);
            this.heartSprite.anchor.set(0.5, 0.5);
            this.overlayContainer.addChild(this.heartSprite);
        }
        
        // Position and scale both sprites
        this.updateCoinsAndHeartPosition();
        
        // Make them visible
        if (this.coinsSprite) {
            this.coinsSprite.visible = true;
        }
        if (this.heartSprite) {
            this.heartSprite.visible = true;
        }
        
        // Play coins animation
        if (this.coinsSprite) {
            this.playCoinsAnimation();
        }
        
        // Play heart animation
        if (this.heartSprite) {
            this.playHeartAnimation();
        }
    }
    
    private playCoinsAnimation(): void {
        if (!this.coinsSprite || this.animationTextures.coins.length === 0) {
            return;
        }
        
        let currentFrame = 0;
        const totalFrames = this.animationTextures.coins.length;
        
        const animate = () => {
            if (currentFrame < totalFrames && this.coinsSprite) {
                this.coinsSprite.texture = this.animationTextures.coins[currentFrame];
                currentFrame++;
                
                if (currentFrame < totalFrames) {
                    setTimeout(animate, this.coinsAnimationSpeed);
                } else {
                    // Animation finished - remove coins sprite
                    if (this.coinsSprite) {
                        this.overlayContainer.removeChild(this.coinsSprite);
                        this.coinsSprite = null;
                    }
                    // Close panel after coins animation ends
                    this.hide();
                }
            }
        };
        
        animate();
    }
    
    private playHeartAnimation(): void {
        if (!this.heartSprite || this.animationTextures.heart.length === 0) {
            return;
        }
        
        let currentFrame = 0;
        const totalFrames = this.animationTextures.heart.length;
        
        const animate = () => {
            if (currentFrame < totalFrames && this.heartSprite) {
                this.heartSprite.texture = this.animationTextures.heart[currentFrame];
                currentFrame++;
                
                if (currentFrame < totalFrames) {
                    setTimeout(animate, this.heartAnimationSpeed);
                } else {
                    // Animation finished - remove heart sprite
                    if (this.heartSprite) {
                        this.overlayContainer.removeChild(this.heartSprite);
                        this.heartSprite = null;
                    }
                }
            }
        };
        
        animate();
    }
    
    private updateCoinsAndHeartPosition(): void {
        // Determine orientation based on threshold
        const aspectRatio = this.screenWidth / this.screenHeight;
        const isLandscape = aspectRatio >= this.portraitThreshold;
        
        // Position at center of screen
        const centerX = this.screenWidth / 2;
        const centerY = this.screenHeight / 2;
        
        if (this.coinsSprite) {
            this.coinsSprite.x = centerX;
            this.coinsSprite.y = centerY;
            
            // Calculate scale based on orientation
            const coinsTexture = this.coinsSprite.texture;
            let scale: number;
            
            if (isLandscape) {
                // Landscape: scale by width
                scale = (this.screenWidth / coinsTexture.width) * this.coinsAndHeartScaleMultiplier;
            } else {
                // Portrait: scale by height
                scale = (this.screenHeight / coinsTexture.height) * this.coinsAndHeartScaleMultiplier;
            }
            
            this.coinsSprite.scale.set(scale);
        }
        
        if (this.heartSprite) {
            this.heartSprite.x = centerX;
            this.heartSprite.y = centerY;
            
            // Calculate scale based on orientation
            const heartTexture = this.heartSprite.texture;
            let scale: number;
            
            if (isLandscape) {
                // Landscape: scale by width
                scale = (this.screenWidth / heartTexture.width) * this.coinsAndHeartScaleMultiplier;
            } else {
                // Portrait: scale by height
                scale = (this.screenHeight / heartTexture.height) * this.coinsAndHeartScaleMultiplier;
            }
            
            this.heartSprite.scale.set(scale);
        }
    }

    private updateLayout(): void {
        // Update background size
        this.background.clear();
        this.background.rect(0, 0, this.screenWidth, this.screenHeight);
        this.background.fill({ color: 0x000000, alpha: 0.5 });

        if (this.scratchers.length === 0 || this.scratchers[0].length === 0) {
            return;
        }

        // Determine orientation based on threshold
        const aspectRatio = this.screenWidth / this.screenHeight;
        const isLandscape = aspectRatio >= this.portraitThreshold;
        
        // Get first scratcher texture dimensions for calculations
        const scratcherTexture = this.scratchers[0][0].texture;
        
        // Calculate base scratcher dimensions using scratcherScale only
        // Scratchers will inherit container scale, so we don't apply base scale multipliers here
        const baseScratcherWidth = scratcherTexture.width * this.scratcherScale;
        const baseScratcherHeight = scratcherTexture.height * this.scratcherScale;
        
        // Calculate total grid dimensions (3 scratchers + 2 gaps) in base units
        const baseGridWidth = (baseScratcherWidth * 3) + (this.gridGap * 2);
        const baseGridHeight = (baseScratcherHeight * 3) + (this.gridGap * 2);
        
        // Calculate container scale based on orientation and base scale multipliers
        // Base scale multipliers are now relative to screen size (0-1 range)
        // Scratchers will scale directly with screen size
        let containerScale: number;
        
        if (isLandscape) {
            // Landscape: scale relative to screen height
            // Calculate what scale makes grid height equal to landscapeBaseScale * screenHeight
            const targetGridHeight = this.screenHeight * this.landscapeBaseScale;
            containerScale = targetGridHeight / baseGridHeight;
            
            // Ensure grid width fits on screen (this is the limiting factor)
            const scaledGridWidth = baseGridWidth * containerScale;
            if (scaledGridWidth > this.screenWidth) {
                // If width exceeds screen, scale down to fit width
                // But maintain the aspect ratio by also checking height
                const widthBasedScale = this.screenWidth / baseGridWidth;
                const heightBasedScale = targetGridHeight / baseGridHeight;
                containerScale = Math.min(widthBasedScale, heightBasedScale);
            }
        } else {
            // Portrait: scale relative to screen width
            // Calculate what scale makes grid width equal to portraitBaseScale * screenWidth
            const targetGridWidth = this.screenWidth * this.portraitBaseScale;
            containerScale = targetGridWidth / baseGridWidth;
            
            // Ensure grid height fits on screen (this is the limiting factor)
            const scaledGridHeight = baseGridHeight * containerScale;
            if (scaledGridHeight > this.screenHeight) {
                // If height exceeds screen, scale down to fit height
                // But maintain the aspect ratio by also checking width
                const heightBasedScale = this.screenHeight / baseGridHeight;
                const widthBasedScale = targetGridWidth / baseGridWidth;
                containerScale = Math.min(heightBasedScale, widthBasedScale);
            }
        }
        
        // Store target container scale for appear animation
        this.targetContainerScale = containerScale;
        
        // Apply container scale (scratchers will inherit this scale)
        // The containerBaseScale is already factored into targetGridWidth/Height
        // Only set scale if we're not about to start appear animation
        // (check if scale is already 0, which means animation is starting)
        const currentScale = this.contentContainer.scale.x;
        if (currentScale !== 0) {
            this.contentContainer.scale.set(containerScale);
        }
        
        // Position content container at screen center
        this.contentContainer.x = this.screenWidth / 2;
        this.contentContainer.y = this.screenHeight / 2;
        this.contentContainer.pivot.set(0, 0);

        // Calculate scratcher positions and scales
        // Scratchers use base scale, container scale is already applied to container
        const scratcherWidth = baseScratcherWidth;
        const scratcherHeight = baseScratcherHeight;
        const gap = this.gridGap;
        
        // Calculate starting position (top-left of grid, relative to container center)
        // Center the grid: move left by 1.5 scratchers + 1 gap
        const gridStartX = -(scratcherWidth * 1.5 + gap);
        const gridStartY = -(scratcherHeight * 1.5 + gap);

        // Position each scratcher and animation sprite in the grid
        // Scratchers inherit container scale, so we only set their base scale
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                const scratcher = this.scratchers[row][col];
                const animationSprite = this.animationSprites[row][col];
                
                const x = gridStartX + (col * (scratcherWidth + gap)) + (scratcherWidth / 2);
                const y = gridStartY + (row * (scratcherHeight + gap)) + (scratcherHeight / 2);
                
                scratcher.x = x;
                scratcher.y = y;
                scratcher.scale.set(this.scratcherScale);
                
                if (animationSprite) {
                    animationSprite.x = x;
                    animationSprite.y = y;
                    animationSprite.scale.set(this.scratcherScale);
                }
            }
        }
        
        // Position hand sprite on top of the first scratcher (row 0, col 0)
        if (this.handSprite && this.scratchers[0] && this.scratchers[0][0]) {
            const firstScratcher = this.scratchers[0][0];
            // Get current container scale (use targetContainerScale if container scale is 0 during animation)
            const containerScale = this.contentContainer.scale.x || this.targetContainerScale;
            
            // Convert scratcher position from contentContainer coordinates to screen coordinates
            // Account for container scale: scratcher position needs to be multiplied by container scale
            this.handSprite.x = this.contentContainer.x + (firstScratcher.x * containerScale);
            this.handSprite.y = this.contentContainer.y + (firstScratcher.y * containerScale);
            
            // Calculate hand scale: scratcher base scale * container scale * hand scale multiplier
            // Scratcher inherits container scale, so we need to multiply by container scale
            const scratcherFinalScale = this.scratcherScale * containerScale;
            this.handBaseScale = scratcherFinalScale * this.handScale;
            
            // Apply hand scale (pulsation will modify this)
            this.handSprite.scale.set(this.handBaseScale, this.handBaseScale);
            
            // Apply hand rotation
            this.handSprite.rotation = this.handRotation;
            
            // Apply hand anchor
            this.handSprite.anchor.set(this.handAnchorX, this.handAnchorY);
        }
        
        // Update debug graphics
        this.updateDebugGraphics();
    }

    public resize(width: number, height: number): void {
        const previousWidth = this.screenWidth;
        const previousHeight = this.screenHeight;
        const previousAspectRatio = previousWidth / previousHeight;
        const wasLandscape = previousAspectRatio >= this.portraitThreshold;
        
        this.screenWidth = width;
        this.screenHeight = height;
        
        const currentAspectRatio = width / height;
        const isLandscape = currentAspectRatio >= this.portraitThreshold;
        
        // Update reference dimensions when orientation changes
        // This ensures scaling is consistent and doesn't grow unbounded
        if (this.previousOrientation !== null && 
            ((wasLandscape && !isLandscape) || (!wasLandscape && isLandscape))) {
            // Orientation changed - update reference dimensions to current size
            this.referenceScreenWidth = width;
            this.referenceScreenHeight = height;
        } else if (this.previousOrientation === null) {
            // First resize - set reference dimensions
            this.referenceScreenWidth = width;
            this.referenceScreenHeight = height;
        }
        
        this.previousOrientation = isLandscape ? 'landscape' : 'portrait';
        
        this.updateLayout();
        
        // Update coins and heart position if they exist
        if (this.coinsSprite || this.heartSprite) {
            this.updateCoinsAndHeartPosition();
        }
    }

    public getContainer(): PIXI.Container {
        return this.container;
    }

    public activate(): void {
        if (!this.isDisabled || !this.contentContainer) {
            return; // Already active or content not ready
        }

        // Reset click tracking
        this.clickCount = 0;
        this.clickedScratchers.clear();
        
        // Remove coins and heart sprites if they exist
        if (this.coinsSprite) {
            this.overlayContainer.removeChild(this.coinsSprite);
            this.coinsSprite = null;
        }
        if (this.heartSprite) {
            this.overlayContainer.removeChild(this.heartSprite);
            this.heartSprite = null;
        }
        
        // Hide all animation sprites
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                if (this.animationSprites[row] && this.animationSprites[row][col]) {
                    this.animationSprites[row][col].visible = false;
                }
            }
        }
        
        // Show hand sprite on first scratcher and start pulsation
        if (this.handSprite) {
            this.handSprite.visible = true;
            this.startHandPulsation();
        }

        // Show container and background immediately
        this.container.visible = true;
        if (this.background) {
            this.background.visible = true;
        }

        // Enable scratcher interactions
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                if (this.scratchers[row][col]) {
                    this.scratchers[row][col].eventMode = 'static';
                }
            }
        }

        // Disable green button in UI when panel is active
        if (this.ui) {
            this.ui.disableGreenButton();
        }

        // Set container scale to 0 before calculating layout for appear animation
        this.contentContainer.scale.set(0);
        
        // Update layout to calculate proper container scale before animation
        // This ensures scaling logic is applied when panel activates
        this.updateLayout();
        
        // Start appear animation
        this.startAppearAnimation();
    }

    private startAppearAnimation(): void {
        if (!this.contentContainer) {
            return;
        }

        // Set initial scale to 0 for animation
        this.contentContainer.scale.set(0);
        
        const appearStartTime = Date.now();
        const startScale = 0;
        const targetScale = this.targetContainerScale; // Use calculated container scale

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

            // Scale up from 0 to target container scale
            const currentScale = startScale + (targetScale - startScale) * easeOut;
            this.contentContainer.scale.set(currentScale);

            // Check if animation is complete
            if (progress >= 1) {
                // Ensure final scale is set exactly to target scale
                this.contentContainer.scale.set(this.targetContainerScale);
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
        if (this.isDisabled || !this.contentContainer) {
            return;
        }

        // Disable scratcher interactions during hide animation
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                if (this.scratchers[row][col]) {
                    this.scratchers[row][col].eventMode = 'none';
                }
            }
        }

        this.startHideAnimation();
    }

    private startHideAnimation(): void {
        if (this.isDisabled || !this.contentContainer) {
            return;
        }

        const hideStartTime = Date.now();
        const originalScale = this.contentContainer.scale.x;

        // Stop any existing hide ticker
        if (this.hideTicker) {
            this.app.ticker.remove(this.hideTicker);
        }

        // Create hide animation ticker
        this.hideTicker = (ticker: PIXI.Ticker) => {
            const elapsed = Date.now() - hideStartTime;
            const progress = Math.min(elapsed / this.hideAnimationDuration, 1);

            // Easing function for smooth scale down (ease-in)
            const easeIn = progress * progress;

            // Scale down from original to 0
            const currentScale = originalScale * (1 - easeIn);
            this.contentContainer.scale.set(currentScale);

            // Check if animation is complete
            if (progress >= 1) {
                // Hide background instantly
                this.background.visible = false;
                
                // Disable the panel
                this.disable();
                
                if (this.hideTicker) {
                    this.app.ticker.remove(this.hideTicker);
                    this.hideTicker = null;
                }
            }
        };

        this.app.ticker.add(this.hideTicker);
    }

    private onCloseCallback: (() => void) | null = null;

    public setOnCloseCallback(callback: () => void): void {
        this.onCloseCallback = callback;
    }

    private disable(): void {
        this.isDisabled = true;
        this.container.visible = false;
        
        // Remove hand sprite
        this.removeHand();
        
        // Disable scratcher interactions
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                if (this.scratchers[row][col]) {
                    this.scratchers[row][col].eventMode = 'none';
                }
            }
        }
        
        // Re-enable green button in UI when panel is disabled
        if (this.ui) {
            this.ui.enableGreenButton();
        }
        
        // Call onClose callback if set
        if (this.onCloseCallback) {
            this.onCloseCallback();
        }
    }

    public isPanelDisabled(): boolean {
        return this.isDisabled;
    }
    
    private startHandPulsation(): void {
        if (!this.handSprite) {
            return;
        }
        
        // Stop any existing pulsation ticker
        if (this.handPulsationTicker) {
            this.app.ticker.remove(this.handPulsationTicker);
        }
        
        const pulsationStartTime = Date.now();
        
        // Create pulsation animation ticker
        this.handPulsationTicker = (ticker: PIXI.Ticker) => {
            if (!this.handSprite || !this.handSprite.visible) {
                // Hand was removed or hidden, stop pulsation
                if (this.handPulsationTicker) {
                    this.app.ticker.remove(this.handPulsationTicker);
                    this.handPulsationTicker = null;
                }
                return;
            }
            
            // Calculate pulsation progress (0 to 1, repeating)
            const elapsed = (Date.now() - pulsationStartTime) / 1000; // Convert to seconds
            const cycleProgress = (elapsed * this.handPulsationSpeed) % 1;
            
            // Use sine wave for smooth pulsation (0 to 1)
            const pulsationValue = (Math.sin(cycleProgress * Math.PI * 2) + 1) / 2;
            
            // Interpolate between min and max scale
            const scaleMultiplier = this.handPulsationMinScale + 
                (pulsationValue * (this.handPulsationMaxScale - this.handPulsationMinScale));
            
            // Apply pulsation to hand scale
            const currentScale = this.handBaseScale * scaleMultiplier;
            this.handSprite.scale.set(currentScale, currentScale);
        };
        
        this.app.ticker.add(this.handPulsationTicker);
    }
    
    private removeHand(): void {
        // Stop pulsation animation
        if (this.handPulsationTicker) {
            this.app.ticker.remove(this.handPulsationTicker);
            this.handPulsationTicker = null;
        }
        
        // Hide and remove hand sprite
        if (this.handSprite) {
            this.handSprite.visible = false;
            if (this.handSprite.parent) {
                this.handSprite.parent.removeChild(this.handSprite);
            }
            this.handSprite = null;
        }
    }
}