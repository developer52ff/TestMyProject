import * as PIXI from 'pixi.js';
import { sdk } from '@smoud/playable-sdk';
import { Language, getLocalizedString } from '../../localization';
import firstBGImage from 'assets/panels/packshot_panel/FirstBG.png';
import logoImage from 'assets/panels/packshot_panel/logo.png';
import instructionsLandscapeImage from 'assets/panels/packshot_panel/instructions full 16x9.png';
import instructionsPortraitImage from 'assets/panels/packshot_panel/instructions full 9x16.png';
import coinImage from 'assets/panels/packshot_panel/5.png';
import packshotBGImage from 'assets/panels/packshot_panel/PShot BG.jpg';
import buttonPSImage from 'assets/panels/packshot_panel/button PS full.png';
import lukGoldBodyImage from 'assets/world/luk gold body.png';

export class PackshotPanel {
    private container: PIXI.Container;
    private background: PIXI.Sprite;
    private logo: PIXI.Sprite;
    private instructionsLandscape: PIXI.Sprite;
    private instructionsPortrait: PIXI.Sprite;
    private instructionLandscapeText1: PIXI.Text;
    private instructionLandscapeText2: PIXI.Text;
    private instructionLandscapeText3: PIXI.Text;
    private instructionLandscapeText4: PIXI.Text;
    private instructionPortraitText1: PIXI.Text;
    private instructionPortraitText2: PIXI.Text;
    private instructionPortraitText3: PIXI.Text;
    private instructionPortraitText4: PIXI.Text;
    private coinLeft: PIXI.Sprite;
    private coinRight: PIXI.Sprite;
    private cornerSpriteLeft: PIXI.Sprite;
    private cornerSpriteRight: PIXI.Sprite;
    private packshotCoinLeft: PIXI.Sprite | null = null;
    private packshotCoinRight: PIXI.Sprite | null = null;
    private packshotBackground: PIXI.Sprite;
    private packshotLogo: PIXI.Sprite;
    private bonusLandscapeText: PIXI.Text | null = null;
    private bonusPortraitText: PIXI.Text | null = null;
    private buttonPS: PIXI.Sprite;
    private buttonPSText: PIXI.Text | null = null;
    private packshotBGTexture: PIXI.Texture | null = null;
    private logoTexture: PIXI.Texture | null = null;
    private coinTexture: PIXI.Texture | null = null;
    private app: PIXI.Application;
    private screenWidth: number;
    private screenHeight: number;
    private isDisabled: boolean = false;
    private ui: any = null; // Reference to UI component
    private language: Language = 'EN';
    private packshotTimeout: NodeJS.Timeout | null = null;
    private buttonSwingTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private buttonSwingStartTime: number = 0;
    private cornerShakeTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private cornerShakeStartTime: number = 0;
    private instructionBounceTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private instructionBounceStartTime: number = 0;

    // Logo control fields
    public logoTopMargin: number = 10; // Top margin in pixels
    public logoScale: number = 1.1; // Logo scale factor (relative to reference size)

    // Reference screen size for logo scaling (logo scales with screen relative to this)
    public logoReferenceWidth: number = 320;
    public logoReferenceHeight: number = 480;

    // Instructions control fields - Landscape
    public instructionsLandscapeBottomMargin: number = 30; // Bottom margin in pixels
    public instructionsLandscapeScale: number = 0.7; // Scale factor (relative to reference size)
    public instructionsLandscapeSideMargin: number = 30; // Side margin in pixels

    // Instructions control fields - Portrait
    public instructionsPortraitBottomMargin: number = 300; // Bottom margin in pixels
    public instructionsPortraitScale: number = 1.0; // Scale factor (relative to reference size)
    public instructionsPortraitSideMargin: number = 10; // Side margin in pixels

    // Reference screen size for instruction scaling (instructions scale with screen relative to this)
    public instructionsReferenceWidth: number = 320;
    public instructionsReferenceHeight: number = 480;
    public instructionBounceScaleXAmplitude: number = 0.05; // Bounce scale X amplitude (e.g. 0.05 = ±5% of base scale)
    public instructionBounceScaleYAmplitude: number = 0.01; // Bounce scale Y amplitude (e.g. 0.05 = ±5% of base scale)
    public instructionBounceSpeed: number = 2; // Bounce oscillation speed (radians per second)
    public instructionTextColor: number = 0xFFF600; // Fill color for instruction texts
    public instructionTextFontWeight: 'normal' | 'bold' = 'bold'; // Boldness for all instruction texts
    public instructionTextOutlineWidth: number = 6; // Outline width in pixels (0 = no outline)
    public instructionTextOutlineColor: number = 0x000000; // Outline/stroke color for all instruction texts
    // Vertical offset of text block from the top of the instruction sprite (0–1 = 0–100% of sprite height)
    public instructionLandscapeTextOffsetFromTop: number = 0.1;
    public instructionPortraitTextOffsetFromTop: number = 0.15;
    // Landscape instruction text: font size and line gap per line
    public instructionLandscapeFontSize1: number = 64;
    public instructionLandscapeFontSize2: number = 64;
    public instructionLandscapeFontSize3: number = 64;
    public instructionLandscapeFontSize4: number = 64;
    public instructionLandscapeLineGap1: number = 50; // Gap between line 1 and 2
    public instructionLandscapeLineGap2: number = 50; // Gap between line 2 and 3
    public instructionLandscapeLineGap3: number = 75; // Gap between line 3 and 4
    // Portrait instruction text: font size and line gap per line
    public instructionPortraitFontSize1: number = 52;
    public instructionPortraitFontSize2: number = 52;
    public instructionPortraitFontSize3: number = 52;
    public instructionPortraitFontSize4: number = 52;
    public instructionPortraitLineGap1: number = 60;
    public instructionPortraitLineGap2: number = 60;
    public instructionPortraitLineGap3: number = 150;

    // Coin control fields - Left
    public coinLeftXOffset: number = 20; // X position offset in pixels
    public coinLeftYOffset: number = -20; // Y position offset in pixels
    public coinLeftScale: number = 1.0; // Scale factor (relative to reference size)

    // Coin control fields - Right
    public coinRightXOffset: number = -20; // X position offset in pixels
    public coinRightYOffset: number = -20; // Y position offset in pixels
    public coinRightScale: number = 1.0; // Scale factor (relative to reference size)

    // Reference screen size for coin scaling (coins scale with screen relative to this)
    public coinsReferenceWidth: number = 320;
    public coinsReferenceHeight: number = 480;

    // Corner sprites (luk gold body) - instruction panel top corners
    public cornerSpriteLeftMarginXPercent: number = 0.02; // Left sprite: margin from left as fraction of screen width (e.g. 0.02 = 2%)
    public cornerSpriteLeftMarginYPercent: number = 0.08; // Left sprite: margin from top as fraction of screen height
    public cornerSpriteRightMarginXPercent: number = 0.1; // Right sprite: margin from right as fraction of screen width
    public cornerSpriteRightMarginYPercent: number = 0.2; // Right sprite: margin from top as fraction of screen height
    public cornerSpriteLeftScale: number = 0.8; // Left corner scale factor (relative to reference size)
    public cornerSpriteRightScale: number = 0.45; // Right corner scale factor (relative to reference size)
    public cornerSpriteLeftRotationDeg: number = -20; // Left corner rotation in degrees
    public cornerSpriteRightRotationDeg: number = 20; // Right corner rotation in degrees
    public cornerSpriteReferenceWidth: number = 320;
    public cornerSpriteReferenceHeight: number = 480;
    public cornerSpriteShakeRotationDeg: number = 1.5; // Shake rotation amplitude in degrees
    public cornerSpriteShakePosition: number = 5; // Shake position amplitude in pixels (0 to disable)
    public cornerSpriteShakeSpeed: number = 2.0; // Shake oscillation speed (radians per second)

    // Packshot background control fields
    public packshotDelay: number = 4000; // Delay in milliseconds before showing packshot background
    public packshotBackgroundBlur: number = 20; // Blur filter strength for packshot background

    // Packshot logo control fields - Landscape
    public packshotLogoLandscapeTopMarginPercent: number = 0.03; // Top margin as fraction of screen height (e.g. 0.03 = 3%)
    public packshotLogoLandscapeScale: number = 1.0; // Scale factor (relative to reference size)

    // Packshot logo control fields - Portrait
    public packshotLogoPortraitTopMarginPercent: number = 0.08; // Top margin as fraction of screen height (e.g. 0.08 = 8%)
    public packshotLogoPortraitScale: number = 0.9; // Scale factor (relative to reference size)

    // Reference screen size for packshot logo scaling
    public packshotLogoReferenceWidth: number = 320;
    public packshotLogoReferenceHeight: number = 480;

    // Bonus control fields - Landscape
    public bonusLandscapeScale: number = 1.0; // Scale factor (relative to reference size)
    public bonusLandscapeSideMargin: number = 100; // Side margin in pixels

    // Bonus control fields - Portrait
    public bonusPortraitScale: number = 1.0; // Scale factor (relative to reference size)
    public bonusPortraitSideMargin: number = 20; // Side margin in pixels

    // Reference screen size for bonus scaling
    public bonusReferenceWidth: number = 320;
    public bonusReferenceHeight: number = 480;
    // Bonus text style (localized strings)
    public bonusLandscapeTextFontSize: number = 56;
    public bonusPortraitTextFontSize: number = 32;
    public bonusTextColor: number = 0xFFF600;
    public bonusTextFontWeight: 'normal' | 'bold' = 'bold';
    public bonusTextOutlineWidth: number = 4;
    public bonusTextOutlineColor: number = 0x000000;

    // Button PS control fields - Landscape
    public buttonPSLandscapeBottomMarginPercent: number = 0.05; // Bottom margin as fraction of screen height (e.g. 0.05 = 5%)
    public buttonPSLandscapeScale: number = 0.75; // Scale factor (relative to reference size)

    // Button PS control fields - Portrait
    public buttonPSPortraitBottomMarginPercent: number = 0.08; // Bottom margin as fraction of screen height (e.g. 0.08 = 8%)
    public buttonPSPortraitScale: number = 0.6; // Scale factor (relative to reference size)

    // Reference screen size for button PS scaling
    public buttonPSReferenceWidth: number = 320;
    public buttonPSReferenceHeight: number = 480;

    // Button PS swing animation
    public buttonSwingAngleDeg: number = 4; // Swing angle in degrees (each direction from center)
    public buttonSwingSpeed: number = 2.0; // Speed of swing (radians per second for oscillation)
    // Button PS label (localized downloadButton)
    public buttonPSTextFontSize: number = 48;
    public buttonPSTextColor: number = 0xFFFFFF;
    public buttonPSTextFontWeight: 'normal' | 'bold' = 'bold';
    public buttonPSTextOutlineWidth: number = 4;
    public buttonPSTextOutlineColor: number = 0x000000;

    constructor(app: PIXI.Application, screenWidth: number, screenHeight: number, ui?: any) {
        this.app = app;
        this.screenWidth = screenWidth;
        this.screenHeight = screenHeight;
        this.ui = ui || null;
        this.language = (this.ui && typeof this.ui.getLanguage === 'function') ? this.ui.getLanguage() : 'EN';
        this.container = new PIXI.Container();
        
        // Panel is hidden by default
        this.container.visible = false;
        this.isDisabled = true;
        
        this.app.stage.addChild(this.container);
    }

    public init(): Promise<void> {
        // Load textures using imported images
        return Promise.all([
            PIXI.Assets.load(firstBGImage),
            PIXI.Assets.load(logoImage),
            PIXI.Assets.load(instructionsLandscapeImage),
            PIXI.Assets.load(instructionsPortraitImage),
            PIXI.Assets.load(coinImage),
            PIXI.Assets.load(packshotBGImage),
            PIXI.Assets.load(buttonPSImage),
            PIXI.Assets.load(lukGoldBodyImage)
        ]).then(([backgroundTexture, logoTexture, instructionsLandscapeTexture, instructionsPortraitTexture, coinTexture, packshotBGTexture, buttonPSTexture, lukGoldBodyTexture]) => {
            // Create background sprite
            this.background = new PIXI.Sprite(backgroundTexture);
            
            // Apply blur filter with stronger blur effect
            const blurFilter = new PIXI.BlurFilter();
            blurFilter.blur = 10; // Increased blur strength
            this.background.filters = [blurFilter];
            
            // Scale to cover whole screen while keeping original ratio
            const scaleX = this.screenWidth / this.background.texture.width;
            const scaleY = this.screenHeight / this.background.texture.height;
            let scale = Math.max(scaleX, scaleY); // Use larger scale to cover entire screen
            
            // Increase background size by 1.2x after all calculations
            scale *= 1.2;
            this.background.scale.set(scale);
            
            // Move a little bit to the left and up
            this.background.x = -this.screenWidth * 0.05; // Move 5% to the left
            this.background.y = -this.screenHeight * 0.05; // Move 5% up
            
            // Create logo sprite
            this.logo = new PIXI.Sprite(logoTexture);
            this.logo.anchor.set(0.5, 0); // Center horizontally, anchor at top
            
            // Create instruction sprites
            this.instructionsLandscape = new PIXI.Sprite(instructionsLandscapeTexture);
            this.instructionsLandscape.anchor.set(0.5, 1); // Center horizontally, anchor at bottom
            
            this.instructionsPortrait = new PIXI.Sprite(instructionsPortraitTexture);
            this.instructionsPortrait.anchor.set(0.5, 0.5); // Center anchor for portrait mode
            
            // Create instruction text components (localized strings) - each needs its own style object so fontSize/lineGap per line work
            const createInstructionTextStyle = (): Partial<PIXI.TextStyle> => ({
                fontFamily: 'Arial',
                fontSize: 24,
                fontWeight: this.instructionTextFontWeight,
                fill: this.instructionTextColor,
                align: 'center',
                stroke: this.instructionTextOutlineWidth > 0
                    ? { color: this.instructionTextOutlineColor, width: this.instructionTextOutlineWidth }
                    : undefined
            });
            this.instructionLandscapeText1 = new PIXI.Text({ text: getLocalizedString(this.language, 'instructionLandscape1'), style: createInstructionTextStyle() });
            this.instructionLandscapeText2 = new PIXI.Text({ text: getLocalizedString(this.language, 'instructionLandscape2'), style: createInstructionTextStyle() });
            this.instructionLandscapeText3 = new PIXI.Text({ text: getLocalizedString(this.language, 'instructionLandscape3'), style: createInstructionTextStyle() });
            this.instructionLandscapeText4 = new PIXI.Text({ text: getLocalizedString(this.language, 'instructionLandscape4'), style: createInstructionTextStyle() });
            this.instructionPortraitText1 = new PIXI.Text({ text: getLocalizedString(this.language, 'instructionPortrait1'), style: createInstructionTextStyle() });
            this.instructionPortraitText2 = new PIXI.Text({ text: getLocalizedString(this.language, 'instructionPortrait2'), style: createInstructionTextStyle() });
            this.instructionPortraitText3 = new PIXI.Text({ text: getLocalizedString(this.language, 'instructionPortrait3'), style: createInstructionTextStyle() });
            this.instructionPortraitText4 = new PIXI.Text({ text: getLocalizedString(this.language, 'instructionPortrait4'), style: createInstructionTextStyle() });
            [this.instructionLandscapeText1, this.instructionLandscapeText2, this.instructionLandscapeText3, this.instructionLandscapeText4,
             this.instructionPortraitText1, this.instructionPortraitText2, this.instructionPortraitText3, this.instructionPortraitText4].forEach(t => {
                t.anchor.set(0.5, 0); // Center horizontally, anchor at top for stacking
            });
            
            // Create coin sprites
            this.coinLeft = new PIXI.Sprite(coinTexture);
            this.coinLeft.anchor.set(0.5, 0.5); // Anchor at center
            
            this.coinRight = new PIXI.Sprite(coinTexture);
            this.coinRight.anchor.set(0.5, 0.5); // Anchor at center
            
            // Create corner sprites (luk gold body) - top left and top right
            this.cornerSpriteLeft = new PIXI.Sprite(lukGoldBodyTexture);
            this.cornerSpriteLeft.anchor.set(0, 0); // Top-left anchor
            this.cornerSpriteRight = new PIXI.Sprite(lukGoldBodyTexture);
            this.cornerSpriteRight.anchor.set(1, 0); // Top-right anchor
            
            // Position and scale logo, instructions, coins, and corner sprites
            this.updateLogoLayout();
            this.updateInstructionsLayout();
            this.updateInstructionTextsLayout();
            this.startInstructionBounceAnimation();
            this.updateCoinsLayout();
            this.updateCornerSpritesLayout();
            this.startCornerShakeAnimation();
            
            // Add sprites to container (logo last so it is on top of everything in instruction panel)
            this.container.addChild(this.background);
            this.container.addChild(this.instructionsLandscape);
            this.container.addChild(this.instructionsPortrait);
            this.container.addChild(this.instructionLandscapeText1);
            this.container.addChild(this.instructionLandscapeText2);
            this.container.addChild(this.instructionLandscapeText3);
            this.container.addChild(this.instructionLandscapeText4);
            this.container.addChild(this.instructionPortraitText1);
            this.container.addChild(this.instructionPortraitText2);
            this.container.addChild(this.instructionPortraitText3);
            this.container.addChild(this.instructionPortraitText4);
            this.container.addChild(this.coinLeft);
            this.container.addChild(this.coinRight);
            this.container.addChild(this.cornerSpriteLeft);
            this.container.addChild(this.cornerSpriteRight);
            this.container.addChild(this.logo);
            
            // Store textures for later use
            this.packshotBGTexture = packshotBGTexture;
            this.logoTexture = logoTexture;
            this.coinTexture = coinTexture;
            
            // Create button PS sprite (will appear with packshot background)
            this.buttonPS = new PIXI.Sprite(buttonPSTexture);
            this.buttonPS.anchor.set(0.5, 0.5); // Center anchor
            this.buttonPS.eventMode = 'static';
            this.buttonPS.cursor = 'pointer';
            // Label text (child of button so it swings and scales with the button)
            this.buttonPSText = new PIXI.Text({
                text: getLocalizedString(this.language, 'downloadButton'),
                style: {
                    fontFamily: 'Arial',
                    fontSize: this.buttonPSTextFontSize,
                    fontWeight: this.buttonPSTextFontWeight,
                    fill: this.buttonPSTextColor,
                    align: 'center',
                    stroke: this.buttonPSTextOutlineWidth > 0
                        ? { color: this.buttonPSTextOutlineColor, width: this.buttonPSTextOutlineWidth }
                        : undefined
                }
            });
            this.buttonPSText.anchor.set(0.5, 0.5);
            this.buttonPSText.eventMode = 'none'; // Let pointer events pass through to the button
            this.buttonPS.addChild(this.buttonPSText);
            // Set up button interaction
            this.setupButtonPS();
        });
    }

    private setupButtonPS(): void {
        if (!this.buttonPS) {
            return;
        }

        // Handle pointer down (press)
        this.buttonPS.on('pointerdown', () => {
            if (this.isDisabled) {
                return;
            }
            // Scale animation on press
            const originalScale = this.buttonPS.scale.x;
            this.buttonPS.scale.set(originalScale * 0.9);
        });

        // Handle pointer up (release)
        this.buttonPS.on('pointerup', () => {
            if (this.isDisabled) {
                return;
            }
            // Reset scale and call install
            const originalScale = this.buttonPS.scale.x / 0.9;
            this.buttonPS.scale.set(originalScale);
            sdk.install();
        });

        // Handle pointer up outside (if user drags outside)
        this.buttonPS.on('pointerupoutside', () => {
            if (this.isDisabled) {
                return;
            }
            const originalScale = this.buttonPS.scale.x / 0.9;
            this.buttonPS.scale.set(originalScale);
        });
    }

    private updateButtonPSLayout(): void {
        if (!this.buttonPS) {
            return;
        }

        // Scale factor relative to reference screen size (button grows with screen)
        const scaleFactor = Math.min(
            this.screenWidth / this.buttonPSReferenceWidth,
            this.screenHeight / this.buttonPSReferenceHeight
        );

        // Determine orientation
        const isLandscape = this.screenWidth > this.screenHeight;
        
        if (isLandscape) {
            // Landscape mode (anchor 0.5,0.5: position is center; place so bottom is at margin)
            this.buttonPS.scale.set(this.buttonPSLandscapeScale * scaleFactor);
            const margin = this.screenHeight * this.buttonPSLandscapeBottomMarginPercent;
            this.buttonPS.x = this.screenWidth / 2;
            this.buttonPS.y = this.screenHeight - margin - this.buttonPS.height / 2;
        } else {
            // Portrait mode
            this.buttonPS.scale.set(this.buttonPSPortraitScale * scaleFactor);
            const margin = this.screenHeight * this.buttonPSPortraitBottomMarginPercent;
            this.buttonPS.x = this.screenWidth / 2;
            this.buttonPS.y = this.screenHeight - margin - this.buttonPS.height / 2;
        }
        // Label at center of button (local center is 0,0 with anchor 0.5,0.5)
        if (this.buttonPSText) {
            this.buttonPSText.x = 0;
            this.buttonPSText.y = 0;
            if (this.buttonPSText.style) {
                const style = this.buttonPSText.style as PIXI.TextStyle;
                style.fontSize = this.buttonPSTextFontSize;
                style.fontWeight = this.buttonPSTextFontWeight;
                style.stroke = this.buttonPSTextOutlineWidth > 0
                    ? { color: this.buttonPSTextOutlineColor, width: this.buttonPSTextOutlineWidth }
                    : { color: this.buttonPSTextOutlineColor, width: 0 };
            }
        }
    }

    private createPackshotBackground(texture: PIXI.Texture): void {
        // Clear any existing timeout
        if (this.packshotTimeout) {
            clearTimeout(this.packshotTimeout);
        }

        // Create packshot background sprite after delay
        this.packshotTimeout = setTimeout(() => {
            this.packshotBackground = new PIXI.Sprite(texture);
            this.packshotBackground.anchor.set(0.5, 0.5); // Center anchor
            
            // Apply blur filter to packshot background
            const packshotBlurFilter = new PIXI.BlurFilter();
            packshotBlurFilter.blur = this.packshotBackgroundBlur;
            this.packshotBackground.filters = [packshotBlurFilter];
            
            // Scale to cover whole screen while keeping original ratio
            const scaleX = this.screenWidth / this.packshotBackground.texture.width;
            const scaleY = this.screenHeight / this.packshotBackground.texture.height;
            const scale = Math.max(scaleX, scaleY); // Use larger scale to cover entire screen
            this.packshotBackground.scale.set(scale);
            
            // Center align
            this.packshotBackground.x = this.screenWidth / 2;
            this.packshotBackground.y = this.screenHeight / 2;
            
            // Add on top of everything
            this.container.addChild(this.packshotBackground);
            
            // Create bonus text components (localized, appear with packshot background)
            const bonusTextStyle = (): Partial<PIXI.TextStyle> => ({
                fontFamily: 'Arial',
                fontSize: this.bonusLandscapeTextFontSize,
                fontWeight: this.bonusTextFontWeight,
                fill: this.bonusTextColor,
                align: 'center',
                stroke: this.bonusTextOutlineWidth > 0
                    ? { color: this.bonusTextOutlineColor, width: this.bonusTextOutlineWidth }
                    : undefined
            });
            this.bonusLandscapeText = new PIXI.Text({
                text: getLocalizedString(this.language, 'bonusLandscape'),
                style: bonusTextStyle()
            });
            this.bonusLandscapeText.anchor.set(0.5, 0.5);
            this.bonusPortraitText = new PIXI.Text({
                text: getLocalizedString(this.language, 'bonusPortrait'),
                style: bonusTextStyle()
            });
            this.bonusPortraitText.anchor.set(0.5, 0.5);
            this.updateBonusLayout();
            this.container.addChild(this.bonusLandscapeText);
            this.container.addChild(this.bonusPortraitText);
            
            // Create packshot logo on top of packshot background
            if (this.logoTexture) {
                this.packshotLogo = new PIXI.Sprite(this.logoTexture);
                this.packshotLogo.anchor.set(0.5, 0); // Center horizontally, anchor at top
                this.updatePackshotLogoLayout();
                
                // Add logo on top of packshot background
                this.container.addChild(this.packshotLogo);
            }
            
            // Create same coins as instruction panel (at corners, on top of packshot)
            if (this.coinTexture) {
                this.packshotCoinLeft = new PIXI.Sprite(this.coinTexture);
                this.packshotCoinLeft.anchor.set(0.5, 0.5); // Center anchor
                this.packshotCoinRight = new PIXI.Sprite(this.coinTexture);
                this.packshotCoinRight.anchor.set(0.5, 0.5); // Center anchor
                this.updateCoinsLayout(); // applies same scale/position as instruction panel coins
                this.container.addChild(this.packshotCoinLeft);
                this.container.addChild(this.packshotCoinRight);
            }
            
            // Add button PS on top of everything
            if (this.buttonPS) {
                this.updateButtonPSLayout();
                this.container.addChild(this.buttonPS);
                this.startButtonSwingAnimation();
            }
        }, this.packshotDelay);
    }

    private startButtonSwingAnimation(): void {
        if (!this.buttonPS || this.buttonSwingTicker) {
            return;
        }
        this.buttonSwingStartTime = Date.now();
        this.buttonSwingTicker = (_ticker: PIXI.Ticker) => {
            if (!this.buttonPS) {
                return;
            }
            const elapsed = (Date.now() - this.buttonSwingStartTime) / 1000; // seconds
            const angleRad = (this.buttonSwingAngleDeg * Math.PI) / 180;
            this.buttonPS.rotation = angleRad * Math.sin(elapsed * this.buttonSwingSpeed);
        };
        this.app.ticker.add(this.buttonSwingTicker);
    }

    private stopButtonSwingAnimation(): void {
        if (this.buttonSwingTicker) {
            this.app.ticker.remove(this.buttonSwingTicker);
            this.buttonSwingTicker = null;
        }
        if (this.buttonPS) {
            this.buttonPS.rotation = 0;
        }
    }

    private updatePackshotLogoLayout(): void {
        if (!this.packshotLogo) {
            return;
        }

        // Scale factor relative to reference screen size (packshot logo grows with screen)
        const scaleFactor = Math.min(
            this.screenWidth / this.packshotLogoReferenceWidth,
            this.screenHeight / this.packshotLogoReferenceHeight
        );

        // Determine orientation
        const isLandscape = this.screenWidth > this.screenHeight;
        
        if (isLandscape) {
            // Landscape mode
            this.packshotLogo.scale.set(this.packshotLogoLandscapeScale * scaleFactor);
            this.packshotLogo.x = this.screenWidth / 2; // Center horizontally
            this.packshotLogo.y = this.screenHeight * this.packshotLogoLandscapeTopMarginPercent; // Top margin (percentage)
        } else {
            // Portrait mode
            this.packshotLogo.scale.set(this.packshotLogoPortraitScale * scaleFactor);
            this.packshotLogo.x = this.screenWidth / 2; // Center horizontally
            this.packshotLogo.y = this.screenHeight * this.packshotLogoPortraitTopMarginPercent; // Top margin (percentage)
        }
    }

    private updateLogoLayout(): void {
        if (!this.logo) {
            return;
        }

        // Scale factor relative to reference screen size (logo grows with screen)
        const scaleFactor = Math.min(
            this.screenWidth / this.logoReferenceWidth,
            this.screenHeight / this.logoReferenceHeight
        );

        // Position logo at top center with top margin
        this.logo.x = this.screenWidth / 2; // Center horizontally
        this.logo.y = this.logoTopMargin; // Top margin
        
        // Apply scale relative to screen size
        this.logo.scale.set(this.logoScale * scaleFactor);
    }

    private updateInstructionsLayout(): void {
        // Determine orientation
        const isLandscape = this.screenWidth > this.screenHeight;
        
        // Scale factor relative to reference screen size (so instructions grow with screen)
        const scaleFactor = Math.min(
            this.screenWidth / this.instructionsReferenceWidth,
            this.screenHeight / this.instructionsReferenceHeight
        );
        
        if (isLandscape) {
            // Show landscape instructions, hide portrait
            if (this.instructionsLandscape) {
                this.instructionsLandscape.visible = true;
                
                // Base scale relative to screen size (larger screen = larger instructions)
                const baseScale = this.instructionsLandscapeScale * scaleFactor;
                const scaledWidth = this.instructionsLandscape.texture.width * baseScale;
                const maxWidth = this.screenWidth - (this.instructionsLandscapeSideMargin * 2);
                
                // Scale down if width exceeds screen width + margin
                let finalScale = baseScale;
                if (scaledWidth > maxWidth) {
                    finalScale = maxWidth / this.instructionsLandscape.texture.width;
                }
                
                this.instructionsLandscape.scale.set(finalScale);
                this.instructionsLandscape.x = this.screenWidth / 2; // Center horizontally
                this.instructionsLandscape.y = this.screenHeight - this.instructionsLandscapeBottomMargin; // Bottom margin
            }
            
            if (this.instructionsPortrait) {
                this.instructionsPortrait.visible = false;
            }
        } else {
            // Show portrait instructions, hide landscape
            if (this.instructionsPortrait) {
                this.instructionsPortrait.visible = true;
                
                // Base scale relative to screen size (larger screen = larger instructions)
                const baseScale = this.instructionsPortraitScale * scaleFactor;
                const scaledWidth = this.instructionsPortrait.texture.width * baseScale;
                const maxWidth = this.screenWidth - (this.instructionsPortraitSideMargin * 2);
                
                // Scale down if width exceeds screen width + margin
                let finalScale = baseScale;
                if (scaledWidth > maxWidth) {
                    finalScale = maxWidth / this.instructionsPortrait.texture.width;
                }
                
                this.instructionsPortrait.scale.set(finalScale);
                this.instructionsPortrait.x = this.screenWidth / 2; // Center horizontally
                this.instructionsPortrait.y = this.screenHeight / 2; // Center vertically
            }
            
            if (this.instructionsLandscape) {
                this.instructionsLandscape.visible = false;
            }
        }
        this.updateInstructionTextsLayout();
    }

    private updateInstructionTextsLayout(): void {
        const isLandscape = this.screenWidth > this.screenHeight;
        const lineHeightScale = 1.3; // Approximate line height as multiple of font size

        // Same scale factor as instruction sprites (so font size is relative to sprite scale)
        const scaleFactor = Math.min(
            this.screenWidth / this.instructionsReferenceWidth,
            this.screenHeight / this.instructionsReferenceHeight
        );

        if (isLandscape) {
            let instructionScale = this.instructionsLandscapeScale * scaleFactor;
            if (this.instructionsLandscape) {
                const maxWidth = this.screenWidth - (this.instructionsLandscapeSideMargin * 2);
                if (this.instructionsLandscape.texture.width * instructionScale > maxWidth) {
                    instructionScale = maxWidth / this.instructionsLandscape.texture.width;
                }
            }
            // Position relative to landscape instruction sprite (anchor 0.5,1: position is center, bottom)
            const centerX = this.instructionsLandscape ? this.instructionsLandscape.x : this.screenWidth / 2;
            const startY = this.instructionsLandscape
                ? this.instructionsLandscape.y - this.instructionsLandscape.height + (this.instructionLandscapeTextOffsetFromTop * this.instructionsLandscape.height)
                : this.screenHeight * 0.32;
            const texts = [this.instructionLandscapeText1, this.instructionLandscapeText2, this.instructionLandscapeText3, this.instructionLandscapeText4];
            const fontSizes = [this.instructionLandscapeFontSize1, this.instructionLandscapeFontSize2, this.instructionLandscapeFontSize3, this.instructionLandscapeFontSize4];
            const gaps = [this.instructionLandscapeLineGap1, this.instructionLandscapeLineGap2, this.instructionLandscapeLineGap3];
            let y = startY;
            texts.forEach((t, i) => {
                t.visible = true;
                const fs = Math.round(fontSizes[i] * instructionScale);
                if (t.style) {
                    const style = t.style as PIXI.TextStyle;
                    style.fontSize = fs;
                    style.fontWeight = this.instructionTextFontWeight;
                    style.stroke = {
                        color: this.instructionTextOutlineColor,
                        width: this.instructionTextOutlineWidth > 0 ? Math.round(this.instructionTextOutlineWidth * instructionScale) : 0
                    };
                }
                t.x = centerX;
                t.y = y;
                const gap = (gaps[i] ?? 0) * instructionScale;
                y += fs * lineHeightScale + gap;
            });
            [this.instructionPortraitText1, this.instructionPortraitText2, this.instructionPortraitText3, this.instructionPortraitText4].forEach(t => { t.visible = false; });
        } else {
            let instructionScale = this.instructionsPortraitScale * scaleFactor;
            if (this.instructionsPortrait) {
                const maxWidth = this.screenWidth - (this.instructionsPortraitSideMargin * 2);
                if (this.instructionsPortrait.texture.width * instructionScale > maxWidth) {
                    instructionScale = maxWidth / this.instructionsPortrait.texture.width;
                }
            }
            // Position relative to portrait instruction sprite (anchor 0.5,0.5: position is center)
            const centerX = this.instructionsPortrait ? this.instructionsPortrait.x : this.screenWidth / 2;
            const startY = this.instructionsPortrait
                ? this.instructionsPortrait.y - this.instructionsPortrait.height / 2 + (this.instructionPortraitTextOffsetFromTop * this.instructionsPortrait.height)
                : this.screenHeight * 0.22;
            const texts = [this.instructionPortraitText1, this.instructionPortraitText2, this.instructionPortraitText3, this.instructionPortraitText4];
            const fontSizes = [this.instructionPortraitFontSize1, this.instructionPortraitFontSize2, this.instructionPortraitFontSize3, this.instructionPortraitFontSize4];
            const gaps = [this.instructionPortraitLineGap1, this.instructionPortraitLineGap2, this.instructionPortraitLineGap3];
            let y = startY;
            texts.forEach((t, i) => {
                t.visible = true;
                const fs = Math.round(fontSizes[i] * instructionScale);
                if (t.style) {
                    const style = t.style as PIXI.TextStyle;
                    style.fontSize = fs;
                    style.fontWeight = this.instructionTextFontWeight;
                    style.stroke = {
                        color: this.instructionTextOutlineColor,
                        width: this.instructionTextOutlineWidth > 0 ? Math.round(this.instructionTextOutlineWidth * instructionScale) : 0
                    };
                }
                t.x = centerX;
                t.y = y;
                const gap = (gaps[i] ?? 0) * instructionScale;
                y += fs * lineHeightScale + gap;
            });
            [this.instructionLandscapeText1, this.instructionLandscapeText2, this.instructionLandscapeText3, this.instructionLandscapeText4].forEach(t => { t.visible = false; });
        }
    }

    private startInstructionBounceAnimation(): void {
        if (this.instructionBounceTicker) {
            return;
        }
        this.instructionBounceStartTime = Date.now();
        this.instructionBounceTicker = (_ticker: PIXI.Ticker) => {
            const isLandscape = this.screenWidth > this.screenHeight;
            const scaleFactor = Math.min(
                this.screenWidth / this.instructionsReferenceWidth,
                this.screenHeight / this.instructionsReferenceHeight
            );
            const t = (Date.now() - this.instructionBounceStartTime) / 1000;
            const bounce = Math.sin(t * this.instructionBounceSpeed);

            if (isLandscape && this.instructionsLandscape) {
                let baseScale = this.instructionsLandscapeScale * scaleFactor;
                const maxWidth = this.screenWidth - (this.instructionsLandscapeSideMargin * 2);
                if (this.instructionsLandscape.texture.width * baseScale > maxWidth) {
                    baseScale = maxWidth / this.instructionsLandscape.texture.width;
                }
                const scaleX = baseScale * (1 + this.instructionBounceScaleXAmplitude * bounce);
                const scaleY = baseScale * (1 + this.instructionBounceScaleYAmplitude * bounce);
                this.instructionsLandscape.scale.set(scaleX, scaleY);
                this.updateInstructionTextsLayout();
            } else if (!isLandscape && this.instructionsPortrait) {
                let baseScale = this.instructionsPortraitScale * scaleFactor;
                const maxWidth = this.screenWidth - (this.instructionsPortraitSideMargin * 2);
                if (this.instructionsPortrait.texture.width * baseScale > maxWidth) {
                    baseScale = maxWidth / this.instructionsPortrait.texture.width;
                }
                const scaleX = baseScale * (1 + this.instructionBounceScaleXAmplitude * bounce);
                const scaleY = baseScale * (1 + this.instructionBounceScaleYAmplitude * bounce);
                this.instructionsPortrait.scale.set(scaleX, scaleY);
                this.updateInstructionTextsLayout();
            }
        };
        this.app.ticker.add(this.instructionBounceTicker);
    }

    private updateCoinsLayout(): void {
        // Scale factor relative to reference screen size (coins grow with screen)
        const scaleFactor = Math.min(
            this.screenWidth / this.coinsReferenceWidth,
            this.screenHeight / this.coinsReferenceHeight
        );

        // Update left coin (center at bottom-left corner)
        if (this.coinLeft) {
            this.coinLeft.scale.set(this.coinLeftScale * scaleFactor);
            // Center of coin at (0, screenHeight)
            this.coinLeft.x = 0 + this.coinLeftXOffset;
            this.coinLeft.y = this.screenHeight + this.coinLeftYOffset;
        }

        // Update right coin (center at bottom-right corner)
        if (this.coinRight) {
            this.coinRight.scale.set(this.coinRightScale * scaleFactor);
            // Center of coin at (screenWidth, screenHeight)
            this.coinRight.x = this.screenWidth + this.coinRightXOffset;
            this.coinRight.y = this.screenHeight + this.coinRightYOffset;
        }

        // Same layout for packshot coins (when they exist)
        if (this.packshotCoinLeft) {
            this.packshotCoinLeft.scale.set(this.coinLeftScale * scaleFactor);
            this.packshotCoinLeft.x = 0 + this.coinLeftXOffset;
            this.packshotCoinLeft.y = this.screenHeight + this.coinLeftYOffset;
        }
        if (this.packshotCoinRight) {
            this.packshotCoinRight.scale.set(this.coinRightScale * scaleFactor);
            this.packshotCoinRight.x = this.screenWidth + this.coinRightXOffset;
            this.packshotCoinRight.y = this.screenHeight + this.coinRightYOffset;
        }
    }

    private updateCornerSpritesLayout(): void {
        // Scale factor relative to reference screen size (corner sprites grow with screen)
        const scaleFactor = Math.min(
            this.screenWidth / this.cornerSpriteReferenceWidth,
            this.screenHeight / this.cornerSpriteReferenceHeight
        );

        // Left top corner - anchor (0, 0), position at (marginX, marginY)
        if (this.cornerSpriteLeft) {
            this.cornerSpriteLeft.scale.set(this.cornerSpriteLeftScale * scaleFactor);
            this.cornerSpriteLeft.x = this.screenWidth * this.cornerSpriteLeftMarginXPercent;
            this.cornerSpriteLeft.y = this.screenHeight * this.cornerSpriteLeftMarginYPercent;
            this.cornerSpriteLeft.rotation = (this.cornerSpriteLeftRotationDeg * Math.PI) / 180;
        }

        // Right top corner - anchor (1, 0), position at (screenWidth - marginX, marginY)
        if (this.cornerSpriteRight) {
            this.cornerSpriteRight.scale.set(this.cornerSpriteRightScale * scaleFactor);
            this.cornerSpriteRight.x = this.screenWidth * (1 - this.cornerSpriteRightMarginXPercent);
            this.cornerSpriteRight.y = this.screenHeight * this.cornerSpriteRightMarginYPercent;
            this.cornerSpriteRight.rotation = (this.cornerSpriteRightRotationDeg * Math.PI) / 180;
        }
    }

    private startCornerShakeAnimation(): void {
        if (this.cornerShakeTicker) {
            return;
        }
        this.cornerShakeStartTime = Date.now();
        this.cornerShakeTicker = (_ticker: PIXI.Ticker) => {
            if (!this.cornerSpriteLeft || !this.cornerSpriteRight) {
                return;
            }
            const t = (Date.now() - this.cornerShakeStartTime) / 1000;
            const speed = this.cornerSpriteShakeSpeed;
            const rotAmpRad = (this.cornerSpriteShakeRotationDeg * Math.PI) / 180;
            const posAmp = this.cornerSpriteShakePosition;

            // Left sprite: base + shake
            const baseRotL = (this.cornerSpriteLeftRotationDeg * Math.PI) / 180;
            const baseXL = this.screenWidth * this.cornerSpriteLeftMarginXPercent;
            const baseYL = this.screenHeight * this.cornerSpriteLeftMarginYPercent;
            this.cornerSpriteLeft.rotation = baseRotL + rotAmpRad * Math.sin(t * speed);
            this.cornerSpriteLeft.x = baseXL + (posAmp * Math.sin(t * speed * 1.3));
            this.cornerSpriteLeft.y = baseYL + (posAmp * Math.cos(t * speed * 0.9));

            // Right sprite: base + shake (slightly different phase so not in sync)
            const baseRotR = (this.cornerSpriteRightRotationDeg * Math.PI) / 180;
            const baseXR = this.screenWidth * (1 - this.cornerSpriteRightMarginXPercent);
            const baseYR = this.screenHeight * this.cornerSpriteRightMarginYPercent;
            this.cornerSpriteRight.rotation = baseRotR + rotAmpRad * Math.sin(t * speed + 1.5);
            this.cornerSpriteRight.x = baseXR + (posAmp * Math.sin(t * speed * 1.1 + 0.7));
            this.cornerSpriteRight.y = baseYR + (posAmp * Math.cos(t * speed * 0.85 + 0.3));
        };
        this.app.ticker.add(this.cornerShakeTicker);
    }

    private updateBonusLayout(): void {
        if (!this.bonusLandscapeText && !this.bonusPortraitText) return;
        const isLandscape = this.screenWidth > this.screenHeight;
        const scaleFactor = Math.min(
            this.screenWidth / this.bonusReferenceWidth,
            this.screenHeight / this.bonusReferenceHeight
        );
        const centerX = this.screenWidth / 2;
        const centerY = this.screenHeight / 2;
        const maxTextWidth = isLandscape
            ? this.screenWidth - (this.bonusLandscapeSideMargin * 2)
            : this.screenWidth - (this.bonusPortraitSideMargin * 2);
        const fontSize = Math.round((isLandscape ? this.bonusLandscapeTextFontSize : this.bonusPortraitTextFontSize) * scaleFactor);

        const updateBonusText = (text: PIXI.Text | null, visible: boolean) => {
            if (!text || !text.style) return;
            const style = text.style as PIXI.TextStyle;
            style.fontSize = fontSize;
            style.fontWeight = this.bonusTextFontWeight;
            style.stroke = {
                color: this.bonusTextOutlineColor,
                width: this.bonusTextOutlineWidth > 0 ? Math.round(this.bonusTextOutlineWidth * scaleFactor) : 0
            };
            text.style = style;
            text.x = centerX;
            text.y = centerY;
            text.visible = visible;
            text.style.wordWrap = true;
            text.style.wordWrapWidth = maxTextWidth;
        };

        if (isLandscape) {
            updateBonusText(this.bonusLandscapeText, true);
            updateBonusText(this.bonusPortraitText, false);
        } else {
            updateBonusText(this.bonusPortraitText, true);
            updateBonusText(this.bonusLandscapeText, false);
        }
    }

    public resize(width: number, height: number): void {
        this.screenWidth = width;
        this.screenHeight = height;
        
        if (this.background) {
            // Recalculate scale to cover whole screen while keeping original ratio
            const scaleX = this.screenWidth / this.background.texture.width;
            const scaleY = this.screenHeight / this.background.texture.height;
            let scale = Math.max(scaleX, scaleY); // Use larger scale to cover entire screen
            
            // Increase background size by 1.2x after all calculations
            scale *= 1.2;
            this.background.scale.set(scale);
            
            // Move a little bit to the left and up
            this.background.x = -this.screenWidth * 0.05; // Move 5% to the left
            this.background.y = -this.screenHeight * 0.05; // Move 5% up
        }

        // Update logo layout
        this.updateLogoLayout();
        
        // Update instructions layout
        this.updateInstructionsLayout();
        
        // Update coins layout
        this.updateCoinsLayout();
        
        // Update corner sprites layout
        this.updateCornerSpritesLayout();
        
        // Update bonus layout
        this.updateBonusLayout();
        
        // Update button PS layout
        this.updateButtonPSLayout();
        
        // Update packshot background layout
        if (this.packshotBackground) {
            // Scale to cover whole screen while keeping original ratio
            const scaleX = this.screenWidth / this.packshotBackground.texture.width;
            const scaleY = this.screenHeight / this.packshotBackground.texture.height;
            const scale = Math.max(scaleX, scaleY); // Use larger scale to cover entire screen
            this.packshotBackground.scale.set(scale);
            
            // Center align
            this.packshotBackground.x = this.screenWidth / 2;
            this.packshotBackground.y = this.screenHeight / 2;
        }

        // Update packshot logo layout
        this.updatePackshotLogoLayout();
    }

    public getContainer(): PIXI.Container {
        return this.container;
    }

    public activate(): void {
        if (!this.isDisabled || !this.background) {
            return; // Already active or content not ready
        }

        // Show container immediately
        this.container.visible = true;

        // Disable green button in UI when panel is active
        if (this.ui) {
            this.ui.disableGreenButton();
        }

        this.isDisabled = false;

        // Enable button PS interaction
        if (this.buttonPS) {
            this.buttonPS.eventMode = 'static';
        }

        // Create packshot background after delay (3 seconds after activation)
        if (this.packshotBGTexture && !this.packshotBackground) {
            this.createPackshotBackground(this.packshotBGTexture);
        }
    }

    public isPanelDisabled(): boolean {
        return this.isDisabled;
    }
}