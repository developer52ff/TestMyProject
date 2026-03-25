import * as PIXI from 'pixi.js';
import topPanelLandscapeImage from 'assets/hud/Up_panel 16x9.png';
import bottomPanelLandscapeImage from 'assets/hud/panel 16x9.png';
import topPanelPortraitImage from 'assets/hud/Up_panel 9x16.png';
import bottomPanelPortraitImage from 'assets/hud/panel 9x16.png';
import greenButtonImage from 'assets/hud/Green button.png';
import yellowButtonImage from 'assets/hud/Yellow_button.png';
import coinImage from 'assets/ui/100 eur.png';
import resentWinnersImage from 'assets/ui/resent winners.png';
import runStrokaImage from 'assets/ui/Run stroka.png';
import jackpotImage from 'assets/ui/JACKPOT.png';
import { MoneyManager } from './MoneyManager';
import { Language, getLocalizedString } from '../localization';

export class UI {
    private container: PIXI.Container;
    private topPanelContainer: PIXI.Container;
    private bottomPanelContainer: PIXI.Container;
    private buttonsContainer: PIXI.Container;
    private topPanelLandscape: PIXI.Sprite;
    private bottomPanelLandscape: PIXI.Sprite;
    private topPanelPortrait: PIXI.Sprite;
    private bottomPanelPortrait: PIXI.Sprite;
    private greenButton: PIXI.Sprite;
    private yellowButton: PIXI.Sprite;
    private topPanelText: PIXI.Text;
    private yellowButtonText: PIXI.Text;
    private yellowButtonCashoutText: PIXI.Text;
    private yellowButtonCurrencyText: PIXI.Text;
    private greenButtonText: PIXI.Text;
    private language: Language;
    private resentWinners: PIXI.Sprite;
    private runStrokaContainer: PIXI.Container;
    private runStrokaInstances: PIXI.Sprite[] = [];
    private runStrokaTexture: PIXI.Texture | null = null;
    private runStrokaTimerContainer: PIXI.Container;
    private runStrokaTimerText: PIXI.Text;
    private runStrokaJackpotSprite: PIXI.Sprite;
    private runStrokaTimerSecondsRemaining: number = 24 * 60 * 60;
    private runStrokaTimerAccumulatorMs: number = 0;
    private runStrokaTimerTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private moneyManager: MoneyManager;
    private coinTexture: PIXI.Texture | null = null;
    private app: PIXI.Application;
    private screenWidth: number;
    private screenHeight: number;
    private isLandscape: boolean;
    
    // Position control fields - Landscape
    public greenButtonXLandscape: number = 600;
    public greenButtonYLandscape: number = 20;
    public yellowButtonXLandscape: number = 300;
    public yellowButtonYLandscape: number = 20;
    
    // Size control fields - Landscape
    public greenButtonScaleLandscape: number = 0.6;
    public yellowButtonScaleLandscape: number = 0.6;
    
    // Position control fields - Portrait
    public greenButtonXPortrait: number = 250;
    public greenButtonYPortrait: number = 220;
    public yellowButtonXPortrait: number = -250;
    public yellowButtonYPortrait: number = 220;
    
    // Size control fields - Portrait
    public greenButtonScalePortrait: number = 0.9;
    public yellowButtonScalePortrait: number = 0.9;
    
    // Text control fields - Top Panel
    public topPanelTextFontSize: number = 64;
    public topPanelTextFontColor: number = 0xFFFFFF; // White
    public topPanelTextFontWeight: string = 'bold'; // 'normal', 'bold', or numeric like '700'
    public topPanelTextXLandscape: number = 430;
    public topPanelTextYLandscape: number = -5;
    public topPanelTextXPortrait: number = 200;
    public topPanelTextYPortrait: number = -5;
    
    // Text control fields - Yellow Button
    public yellowButtonTextFontSize: number = 72;
    public yellowButtonTextFontColor: number = 0x000000; // Black
    public yellowButtonTextFontWeight: string = 'bold'; // 'normal', 'bold', or numeric like '700'
    public yellowButtonTextXLandscape: number = 0;
    public yellowButtonTextYLandscape: number = 0;
    public yellowButtonTextXPortrait: number = 0;
    public yellowButtonTextYPortrait: number = 0;
    
    // Text control fields - Yellow Button Cashout Text
    public yellowButtonCashoutTextFontSize: number = 72;
    public yellowButtonCashoutTextFontColor: number = 0x000000; // Black
    public yellowButtonCashoutTextFontWeight: string = 'bold';
    public yellowButtonCashoutTextXLandscape: number = 0;
    public yellowButtonCashoutTextYLandscape: number = -90;
    public yellowButtonCashoutTextXPortrait: number = 0;
    public yellowButtonCashoutTextYPortrait: number = -90;
    
    // Text control fields - Yellow Button Currency Text
    public yellowButtonCurrencyTextFontSize: number = 64;
    public yellowButtonCurrencyTextFontColor: number = 0x000000; // Black
    public yellowButtonCurrencyTextFontWeight: string = 'bold';
    public yellowButtonCurrencyTextXLandscape: number = 0;
    public yellowButtonCurrencyTextYLandscape: number = 90;
    public yellowButtonCurrencyTextXPortrait: number = 0;
    public yellowButtonCurrencyTextYPortrait: number = 90;
    
    // Text control fields - Green Button
    public greenButtonTextFontSize: number = 72;
    public greenButtonTextFontColor: number = 0xFFFFFF; // White
    public greenButtonTextFontWeight: string = 'bold'; // 'normal', 'bold', or numeric like '700'
    public greenButtonTextXLandscape: number = 0;
    public greenButtonTextYLandscape: number = 0;
    public greenButtonTextXPortrait: number = 0;
    public greenButtonTextYPortrait: number = 0;
    
    // Coin animation control fields
    public coinScale: number = 0.5; // Base scale relative to screen size
    public coinSpawnAnimationDuration: number = 200; // Duration in milliseconds for spawn animation
    public coinMoveAnimationDuration: number = 300; // Duration in milliseconds for move animation
    public coinFadeOutDuration: number = 200; // Duration in milliseconds for fade out (scale down)
    public coinCountsPerStep: number[] = [1, 2, 3, 4, 5, 0, 0, 0]; // Number of coins to spawn at each step (road points 0-6, end point)
    
    // Position control fields - Resent Winners (left-aligned)
    public resentWinnersXLandscape: number = 0;
    public resentWinnersYLandscape: number = 0;
    public resentWinnersXPortrait: number = 0;
    public resentWinnersYPortrait: number = 0;
    
    // Size control fields - Resent Winners
    public resentWinnersScaleLandscape: number = 1;
    public resentWinnersScalePortrait: number = 1;
    
    // Y offset fields - Resent Winners (additional offset from top panel)
    public resentWinnersYOffsetLandscape: number = -20;
    public resentWinnersYOffsetPortrait: number = -20;
    
    // Position control fields - Run Stroka
    public runStrokaXLandscape: number = 0;
    public runStrokaYLandscape: number = 0;
    public runStrokaXPortrait: number = 0;
    public runStrokaYPortrait: number = 0;
    
    // Size control fields - Run Stroka
    public runStrokaScaleLandscape: number = 1;
    public runStrokaScalePortrait: number = 1;
    
    // Y offset fields - Run Stroka (additional offset from top panel)
    public runStrokaYOffsetLandscape: number = -20;
    public runStrokaYOffsetPortrait: number = -20;
    
    // Animation control fields - Run Stroka
    public runStrokaSpeedLandscape: number = 10; // Pixels per frame
    public runStrokaSpeedPortrait: number = 10; // Pixels per frame
    private runStrokaAnimationHandler: ((ticker: PIXI.Ticker) => void) | null = null;

    // Run Stroka Timer control fields
    public runStrokaTimerFontSize: number = 52;
    public runStrokaTimerFontColor: number = 0xFFF600;
    public runStrokaTimerFontWeight: string = 'bold';
    public runStrokaTimerOutlineWidth: number = 8;
    public runStrokaTimerOutlineColor: number = 0x000000;
    public runStrokaJackpotScale: number = 1;
    public runStrokaTimerMarginLandscape: number = 40;
    
    public runStrokaTimerMarginPortrait: number = 40;

    constructor(app: PIXI.Application, screenWidth: number, screenHeight: number, language: Language = 'EN') {
        this.app = app;
        this.screenWidth = screenWidth;
        this.screenHeight = screenHeight;
        this.isLandscape = screenWidth > screenHeight;
        this.language = language;
        this.moneyManager = new MoneyManager();
        this.container = new PIXI.Container();
        this.topPanelContainer = new PIXI.Container();
        this.bottomPanelContainer = new PIXI.Container();
        this.buttonsContainer = new PIXI.Container();
        this.runStrokaContainer = new PIXI.Container();
        this.runStrokaTimerContainer = new PIXI.Container();
        
        this.app.stage.addChild(this.container);
        this.container.addChild(this.topPanelContainer);
        this.container.addChild(this.bottomPanelContainer);
    }

    public init(): Promise<void> {
        // Load textures using imported images
        return Promise.all([
            PIXI.Assets.load(topPanelLandscapeImage),
            PIXI.Assets.load(bottomPanelLandscapeImage),
            PIXI.Assets.load(topPanelPortraitImage),
            PIXI.Assets.load(bottomPanelPortraitImage),
            PIXI.Assets.load(greenButtonImage),
            PIXI.Assets.load(yellowButtonImage),
            PIXI.Assets.load(coinImage),
            PIXI.Assets.load(resentWinnersImage),
            PIXI.Assets.load(runStrokaImage),
            PIXI.Assets.load(jackpotImage)
        ]).then(([topLandscapeTexture, bottomLandscapeTexture, topPortraitTexture, bottomPortraitTexture, greenButtonTexture, yellowButtonTexture, coinTexture, resentWinnersTexture, runStrokaTexture, jackpotTexture]) => {
            // Store coin texture for later use
            this.coinTexture = coinTexture;
            // Create landscape sprites
            this.topPanelLandscape = new PIXI.Sprite(topLandscapeTexture);
            this.topPanelLandscape.anchor.set(0.5, 0);
            
            this.bottomPanelLandscape = new PIXI.Sprite(bottomLandscapeTexture);
            this.bottomPanelLandscape.anchor.set(0.5, 1);

            // Create portrait sprites
            this.topPanelPortrait = new PIXI.Sprite(topPortraitTexture);
            this.topPanelPortrait.anchor.set(0.5, 0);
            
            this.bottomPanelPortrait = new PIXI.Sprite(bottomPortraitTexture);
            this.bottomPanelPortrait.anchor.set(0.5, 1);

            // Create green button (interactive)
            this.greenButton = new PIXI.Sprite(greenButtonTexture);
            this.greenButton.anchor.set(0.5, 0.5);
            this.greenButton.eventMode = 'static';
            this.greenButton.cursor = 'pointer';
            
            // Create yellow button (non-interactive sprite)
            this.yellowButton = new PIXI.Sprite(yellowButtonTexture);
            this.yellowButton.anchor.set(0.5, 0.5);

            // Create resent winners sprite (left-aligned under top panel)
            this.resentWinners = new PIXI.Sprite(resentWinnersTexture);
            this.resentWinners.anchor.set(0, 0); // Left-aligned anchor

            // Store run stroka texture for creating multiple instances
            this.runStrokaTexture = runStrokaTexture;

            // Create run stroka timer text
            this.runStrokaTimerText = new PIXI.Text({
                text: this.formatRunStrokaTimerText(this.runStrokaTimerSecondsRemaining),
                style: {
                    fontSize: this.runStrokaTimerFontSize,
                    fill: this.runStrokaTimerFontColor,
                    fontWeight: this.runStrokaTimerFontWeight,
                    stroke: {
                        color: this.runStrokaTimerOutlineColor,
                        width: this.runStrokaTimerOutlineWidth
                    },
                    align: 'center'
                } as any
            });
            this.runStrokaTimerText.anchor.set(0, 0.5);

            // Create jackpot sprite
            this.runStrokaJackpotSprite = new PIXI.Sprite(jackpotTexture);
            this.runStrokaJackpotSprite.anchor.set(0, 0.5);

            // Create top panel text
            this.topPanelText = new PIXI.Text({
                text: '',
                style: {
                    fontSize: this.topPanelTextFontSize,
                    fill: this.topPanelTextFontColor,
                    fontWeight: this.topPanelTextFontWeight,
                    align: 'center'
                } as any
            });
            this.topPanelText.anchor.set(0.5, 0.5);

            // Create yellow button text
            this.yellowButtonText = new PIXI.Text({
                text: '',
                style: {
                    fontSize: this.yellowButtonTextFontSize,
                    fill: this.yellowButtonTextFontColor,
                    fontWeight: this.yellowButtonTextFontWeight,
                    align: 'center'
                } as any
            });
            this.yellowButtonText.anchor.set(0.5, 0.5);

            // Create yellow button cashout text
            this.yellowButtonCashoutText = new PIXI.Text({
                text: getLocalizedString(this.language, 'cashoutButtonText'),
                style: {
                    fontSize: this.yellowButtonCashoutTextFontSize,
                    fill: this.yellowButtonCashoutTextFontColor,
                    fontWeight: this.yellowButtonCashoutTextFontWeight,
                    align: 'center'
                } as any
            });
            this.yellowButtonCashoutText.anchor.set(0.5, 0.5);

            // Create yellow button currency text
            this.yellowButtonCurrencyText = new PIXI.Text({
                text: getLocalizedString(this.language, 'cashoutButtonCurrency'),
                style: {
                    fontSize: this.yellowButtonCurrencyTextFontSize,
                    fill: this.yellowButtonCurrencyTextFontColor,
                    fontWeight: this.yellowButtonCurrencyTextFontWeight,
                    align: 'center'
                } as any
            });
            this.yellowButtonCurrencyText.anchor.set(0.5, 0.5);

            // Create green button text
            this.greenButtonText = new PIXI.Text({
                text: getLocalizedString(this.language, 'goButtonText'),
                style: {
                    fontSize: this.greenButtonTextFontSize,
                    fill: this.greenButtonTextFontColor,
                    fontWeight: this.greenButtonTextFontWeight,
                    align: 'center'
                } as any
            });
            this.greenButtonText.anchor.set(0.5, 0.5);

            // Format and set initial balance text
            const currentBalance = this.moneyManager.getCurrentBalance();
            const formattedBalance = `${currentBalance}.00`;
            this.topPanelText.text = `${formattedBalance} EUR`;
            this.yellowButtonText.text = formattedBalance;

            // Add all sprites to their respective containers
            this.topPanelContainer.addChild(this.topPanelLandscape);
            this.topPanelContainer.addChild(this.topPanelPortrait);
            this.topPanelContainer.addChild(this.topPanelText);
            this.container.addChild(this.runStrokaContainer);
            this.container.addChild(this.runStrokaTimerContainer);
            this.container.addChild(this.resentWinners);
            
            // Create initial runStroka instances
            this.createInitialRunStrokaInstances();
            
            // Start runStroka animation
            this.startRunStrokaAnimation();

            // Build timer container content and start countdown
            this.runStrokaTimerContainer.addChild(this.runStrokaTimerText);
            this.runStrokaTimerContainer.addChild(this.runStrokaJackpotSprite);
            this.startRunStrokaTimer();
            
            this.bottomPanelContainer.addChild(this.bottomPanelLandscape);
            this.bottomPanelContainer.addChild(this.bottomPanelPortrait);
            
            // Add buttons container AFTER panel sprites to ensure buttons render on top
            this.bottomPanelContainer.addChild(this.buttonsContainer);
            this.buttonsContainer.addChild(this.greenButton);
            this.buttonsContainer.addChild(this.yellowButton);
            this.greenButton.addChild(this.greenButtonText);
            this.yellowButton.addChild(this.yellowButtonText);
            this.yellowButton.addChild(this.yellowButtonCashoutText);
            this.yellowButton.addChild(this.yellowButtonCurrencyText);

            // Set up green button interaction
            this.setupGreenButton();

            // Initial positioning and scaling
            this.updateLayout();
        });
    }

    private setupGreenButton(): void {
        // Handle pointer down (press)
        this.greenButton.on('pointerdown', () => {
            // Scale animation on press
            const originalScale = this.greenButton.scale.x;
            this.greenButton.scale.set(originalScale * 0.9);
        });

        // Handle pointer up (release)
        this.greenButton.on('pointerup', () => {
            // Reset scale and print message
            const originalScale = this.greenButton.scale.x / 0.9;
            this.greenButton.scale.set(originalScale);
            console.log('Hello World!');
        });

        // Handle pointer up outside (if user drags outside)
        this.greenButton.on('pointerupoutside', () => {
            const originalScale = this.greenButton.scale.x / 0.9;
            this.greenButton.scale.set(originalScale);
        });
    }

    private updateLayout(): void {
        // Determine orientation
        this.isLandscape = this.screenWidth > this.screenHeight;

        // Show/hide sprites based on orientation
        this.topPanelLandscape.visible = this.isLandscape;
        this.bottomPanelLandscape.visible = this.isLandscape;
        this.topPanelPortrait.visible = !this.isLandscape;
        this.bottomPanelPortrait.visible = !this.isLandscape;

        if (this.isLandscape) {
            // Scale landscape panels to match screen width
            const topScale = this.screenWidth / this.topPanelLandscape.texture.width;
            this.topPanelLandscape.scale.set(topScale);
            
            const bottomScale = this.screenWidth / this.bottomPanelLandscape.texture.width;
            this.bottomPanelLandscape.scale.set(bottomScale);
        } else {
            // Scale portrait panels to match screen width
            const topScale = this.screenWidth / this.topPanelPortrait.texture.width;
            this.topPanelPortrait.scale.set(topScale);
            
            const bottomScale = this.screenWidth / this.bottomPanelPortrait.texture.width;
            this.bottomPanelPortrait.scale.set(bottomScale);
        }

        // Position containers
        this.topPanelContainer.x = this.screenWidth / 2;
        this.topPanelContainer.y = 0;
        this.bottomPanelContainer.x = this.screenWidth / 2;
        this.bottomPanelContainer.y = this.screenHeight;

        // Update top panel text position and scale relative to top panel
        if (this.topPanelText) {
            const topPanelScale = this.isLandscape
                ? this.screenWidth / this.topPanelLandscape.texture.width
                : this.screenWidth / this.topPanelPortrait.texture.width;
            
            const topPanelHeight = this.isLandscape
                ? this.topPanelLandscape.texture.height * topPanelScale
                : this.topPanelPortrait.texture.height * topPanelScale;
            
            // Position text using control fields (relative to topPanelContainer, scaled by top panel scale)
            if (this.isLandscape) {
                this.topPanelText.x = this.topPanelTextXLandscape * topPanelScale;
                this.topPanelText.y = (topPanelHeight / 2) + (this.topPanelTextYLandscape * topPanelScale);
            } else {
                this.topPanelText.x = this.topPanelTextXPortrait * topPanelScale;
                this.topPanelText.y = (topPanelHeight / 2) + (this.topPanelTextYPortrait * topPanelScale);
            }
            
            // Scale text relative to top panel scale
            this.topPanelText.scale.set(topPanelScale);
            
            // Update font size, color, and weight (base size, scaled by transform)
            this.topPanelText.style.fontSize = this.topPanelTextFontSize;
            this.topPanelText.style.fill = this.topPanelTextFontColor;
            (this.topPanelText.style as any).fontWeight = this.topPanelTextFontWeight;
        }

        // Position resent winners and run stroka under top panel
        if (this.resentWinners && this.runStrokaContainer && this.runStrokaTimerContainer) {
            const topPanelScale = this.isLandscape
                ? this.screenWidth / this.topPanelLandscape.texture.width
                : this.screenWidth / this.topPanelPortrait.texture.width;
            
            const topPanelHeight = this.isLandscape
                ? this.topPanelLandscape.texture.height * topPanelScale
                : this.topPanelPortrait.texture.height * topPanelScale;

            // Position resent winners (left-aligned to screen)
            if (this.isLandscape) {
                // Left-aligned: X = 0 + offset, Y = top panel height + offset + Y offset
                this.resentWinners.x = this.resentWinnersXLandscape * topPanelScale;
                this.resentWinners.y = topPanelHeight + (this.resentWinnersYLandscape * topPanelScale) + (this.resentWinnersYOffsetLandscape * topPanelScale);
                this.resentWinners.scale.set(topPanelScale * this.resentWinnersScaleLandscape);
            } else {
                this.resentWinners.x = this.resentWinnersXPortrait * topPanelScale;
                this.resentWinners.y = topPanelHeight + (this.resentWinnersYPortrait * topPanelScale) + (this.resentWinnersYOffsetPortrait * topPanelScale);
                this.resentWinners.scale.set(topPanelScale * this.resentWinnersScalePortrait);
            }

            // Position run stroka container (Y position only, X is managed by animation)
            if (this.isLandscape) {
                this.runStrokaContainer.y = topPanelHeight + (this.runStrokaYLandscape * topPanelScale) + (this.runStrokaYOffsetLandscape * topPanelScale);
            } else {
                this.runStrokaContainer.y = topPanelHeight + (this.runStrokaYPortrait * topPanelScale) + (this.runStrokaYOffsetPortrait * topPanelScale);
            }
            
            // Update scale for all instances
            this.updateRunStrokaInstancesScale();

            // Position timer + jackpot under run stroka
            const spriteScale = this.isLandscape
                ? topPanelScale * this.runStrokaScaleLandscape
                : topPanelScale * this.runStrokaScalePortrait;
            const runStrokaHeight = this.runStrokaTexture ? this.runStrokaTexture.height * spriteScale : 0;
            const timerSpacing = (this.isLandscape ? this.runStrokaTimerMarginLandscape : this.runStrokaTimerMarginPortrait) * topPanelScale;
            this.runStrokaTimerContainer.y = this.runStrokaContainer.y + runStrokaHeight + timerSpacing;

            // Update timer style
            this.runStrokaTimerText.style.fontSize = this.runStrokaTimerFontSize;
            this.runStrokaTimerText.style.fill = this.runStrokaTimerFontColor;
            (this.runStrokaTimerText.style as any).fontWeight = this.runStrokaTimerFontWeight;
            (this.runStrokaTimerText.style as any).stroke = {
                color: this.runStrokaTimerOutlineColor,
                width: this.runStrokaTimerOutlineWidth
            };
            this.runStrokaTimerText.scale.set(topPanelScale);

            // Update jackpot sprite scale
            this.runStrokaJackpotSprite.scale.set(topPanelScale * this.runStrokaJackpotScale);

            // Lay out timer text and jackpot sprite side-by-side
            const gap = 12 * topPanelScale;
            this.runStrokaTimerText.x = 0;
            this.runStrokaJackpotSprite.x = this.runStrokaTimerText.width + gap;

            const totalWidth = this.runStrokaTimerText.width + gap + this.runStrokaJackpotSprite.width;
            this.runStrokaTimerContainer.pivot.set(totalWidth / 2, 0);
            this.runStrokaTimerContainer.x = this.screenWidth / 2;

            // Ensure the group fits within the screen width
            const fitScale = totalWidth > 0 ? Math.min(1, this.screenWidth / totalWidth) : 1;
            this.runStrokaTimerContainer.scale.set(fitScale);
        }

        // Position buttons horizontally in the bottom panel
        // Buttons container is relative to bottom panel container
        // Position buttons using the control fields
        if (this.greenButton && this.yellowButton) {
            // Get the bottom panel scale
            const bottomPanelScale = this.isLandscape
                ? this.screenWidth / this.bottomPanelLandscape.texture.width
                : this.screenWidth / this.bottomPanelPortrait.texture.width;
            
            // Get the bottom panel height to center buttons vertically
            const bottomPanelHeight = this.isLandscape 
                ? this.bottomPanelLandscape.texture.height * bottomPanelScale
                : this.bottomPanelPortrait.texture.height * bottomPanelScale;
            
            // Center buttons container vertically in the bottom panel
            // Since bottom panel anchor is at bottom (0.5, 1), we need to offset upward
            this.buttonsContainer.y = -bottomPanelHeight / 2;
            
            // Position buttons using orientation-specific control fields (adaptive to bottom panel scale)
            if (this.isLandscape) {
                // Apply adaptive position: control field * bottom panel scale
                this.greenButton.x = this.greenButtonXLandscape * bottomPanelScale;
                this.greenButton.y = this.greenButtonYLandscape * bottomPanelScale;
                this.yellowButton.x = this.yellowButtonXLandscape * bottomPanelScale;
                this.yellowButton.y = this.yellowButtonYLandscape * bottomPanelScale;
                
                // Apply adaptive scale: bottom panel scale * landscape button scale
                this.greenButton.scale.set(bottomPanelScale * this.greenButtonScaleLandscape);
                this.yellowButton.scale.set(bottomPanelScale * this.yellowButtonScaleLandscape);
            } else {
                // Apply adaptive position: control field * bottom panel scale
                this.greenButton.x = this.greenButtonXPortrait * bottomPanelScale;
                this.greenButton.y = this.greenButtonYPortrait * bottomPanelScale;
                this.yellowButton.x = this.yellowButtonXPortrait * bottomPanelScale;
                this.yellowButton.y = this.yellowButtonYPortrait * bottomPanelScale;
                
                // Apply adaptive scale: bottom panel scale * portrait button scale
                this.greenButton.scale.set(bottomPanelScale * this.greenButtonScalePortrait);
                this.yellowButton.scale.set(bottomPanelScale * this.yellowButtonScalePortrait);
            }
            
            // Update yellow button text position relative to yellow button
            if (this.yellowButtonText) {
                // Get the bottom panel scale for reference
                const bottomPanelScale = this.isLandscape
                    ? this.screenWidth / this.bottomPanelLandscape.texture.width
                    : this.screenWidth / this.bottomPanelPortrait.texture.width;
                
                // Position text using control fields (relative to yellowButton local coordinates)
                // Since text is a child of yellowButton, it will automatically scale with the button
                // Position values are in button's local coordinate system (before button scaling)
                if (this.isLandscape) {
                    this.yellowButtonText.x = this.yellowButtonTextXLandscape;
                    this.yellowButtonText.y = this.yellowButtonTextYLandscape;
                } else {
                    this.yellowButtonText.x = this.yellowButtonTextXPortrait;
                    this.yellowButtonText.y = this.yellowButtonTextYPortrait;
                }
                
                // Reset scale to 1 since text will scale automatically with parent button
                this.yellowButtonText.scale.set(1);
                
                // Update font size, color, and weight
                // Font size will scale automatically with the button since text is a child
                this.yellowButtonText.style.fontSize = this.yellowButtonTextFontSize;
                this.yellowButtonText.style.fill = this.yellowButtonTextFontColor;
                (this.yellowButtonText.style as any).fontWeight = this.yellowButtonTextFontWeight;
            }
            
            // Update yellow button cashout text position relative to yellow button
            if (this.yellowButtonCashoutText) {
                // Position text using control fields (relative to yellowButton local coordinates)
                // Since text is a child of yellowButton, it will automatically scale with the button
                if (this.isLandscape) {
                    this.yellowButtonCashoutText.x = this.yellowButtonCashoutTextXLandscape;
                    this.yellowButtonCashoutText.y = this.yellowButtonCashoutTextYLandscape;
                } else {
                    this.yellowButtonCashoutText.x = this.yellowButtonCashoutTextXPortrait;
                    this.yellowButtonCashoutText.y = this.yellowButtonCashoutTextYPortrait;
                }
                
                // Reset scale to 1 since text will scale automatically with parent button
                this.yellowButtonCashoutText.scale.set(1);
                
                // Update font size, color, and weight
                this.yellowButtonCashoutText.style.fontSize = this.yellowButtonCashoutTextFontSize;
                this.yellowButtonCashoutText.style.fill = this.yellowButtonCashoutTextFontColor;
                (this.yellowButtonCashoutText.style as any).fontWeight = this.yellowButtonCashoutTextFontWeight;
                
                // Update text from localization
                this.yellowButtonCashoutText.text = getLocalizedString(this.language, 'cashoutButtonText');
            }
            
            // Update yellow button currency text position relative to yellow button
            if (this.yellowButtonCurrencyText) {
                // Position text using control fields (relative to yellowButton local coordinates)
                // Since text is a child of yellowButton, it will automatically scale with the button
                if (this.isLandscape) {
                    this.yellowButtonCurrencyText.x = this.yellowButtonCurrencyTextXLandscape;
                    this.yellowButtonCurrencyText.y = this.yellowButtonCurrencyTextYLandscape;
                } else {
                    this.yellowButtonCurrencyText.x = this.yellowButtonCurrencyTextXPortrait;
                    this.yellowButtonCurrencyText.y = this.yellowButtonCurrencyTextYPortrait;
                }
                
                // Reset scale to 1 since text will scale automatically with parent button
                this.yellowButtonCurrencyText.scale.set(1);
                
                // Update font size, color, and weight
                this.yellowButtonCurrencyText.style.fontSize = this.yellowButtonCurrencyTextFontSize;
                this.yellowButtonCurrencyText.style.fill = this.yellowButtonCurrencyTextFontColor;
                (this.yellowButtonCurrencyText.style as any).fontWeight = this.yellowButtonCurrencyTextFontWeight;
                
                // Update text from localization
                this.yellowButtonCurrencyText.text = getLocalizedString(this.language, 'cashoutButtonCurrency');
            }
            
            // Update green button text position relative to green button
            if (this.greenButtonText) {
                // Get the bottom panel scale for reference
                const bottomPanelScale = this.isLandscape
                    ? this.screenWidth / this.bottomPanelLandscape.texture.width
                    : this.screenWidth / this.bottomPanelPortrait.texture.width;
                
                // Position text using control fields (relative to greenButton local coordinates)
                // Since text is a child of greenButton, it will automatically scale with the button
                // Position values are in button's local coordinate system (before button scaling)
                if (this.isLandscape) {
                    this.greenButtonText.x = this.greenButtonTextXLandscape;
                    this.greenButtonText.y = this.greenButtonTextYLandscape;
                } else {
                    this.greenButtonText.x = this.greenButtonTextXPortrait;
                    this.greenButtonText.y = this.greenButtonTextYPortrait;
                }
                
                // Reset scale to 1 since text will scale automatically with parent button
                this.greenButtonText.scale.set(1);
                
                // Update font size, color, and weight
                // Font size will scale automatically with the button since text is a child
                this.greenButtonText.style.fontSize = this.greenButtonTextFontSize;
                this.greenButtonText.style.fill = this.greenButtonTextFontColor;
                (this.greenButtonText.style as any).fontWeight = this.greenButtonTextFontWeight;
                
                // Update text from localization
                this.greenButtonText.text = getLocalizedString(this.language, 'goButtonText');
            }
        }
    }

    /**
     * Create initial runStroka instances to fill the screen
     */
    private createInitialRunStrokaInstances(): void {
        if (!this.runStrokaTexture) {
            return;
        }

        const topPanelScale = this.isLandscape
            ? this.screenWidth / this.topPanelLandscape.texture.width
            : this.screenWidth / this.topPanelPortrait.texture.width;
        
        const spriteScale = this.isLandscape 
            ? topPanelScale * this.runStrokaScaleLandscape 
            : topPanelScale * this.runStrokaScalePortrait;
        
        const spriteWidth = this.runStrokaTexture.width * spriteScale;
        
        // Create enough instances to cover screen width plus one extra
        const instancesNeeded = Math.ceil(this.screenWidth / spriteWidth) + 2;
        
        for (let i = 0; i < instancesNeeded; i++) {
            this.spawnRunStrokaInstance(-spriteWidth + (i * spriteWidth));
        }
    }

    /**
     * Spawn a new runStroka instance at the specified X position
     */
    private spawnRunStrokaInstance(x: number): void {
        if (!this.runStrokaTexture) {
            return;
        }

        const instance = new PIXI.Sprite(this.runStrokaTexture);
        instance.anchor.set(0, 0); // Left-aligned for seamless connection
        instance.x = x;
        instance.y = 0;
        
        this.runStrokaContainer.addChild(instance);
        this.runStrokaInstances.push(instance);
        
        // Update scale for the new instance
        this.updateRunStrokaInstanceScale(instance);
    }

    /**
     * Update scale for all runStroka instances
     */
    private updateRunStrokaInstancesScale(): void {
        this.runStrokaInstances.forEach(instance => {
            this.updateRunStrokaInstanceScale(instance);
        });
    }

    /**
     * Update scale for a single runStroka instance
     */
    private updateRunStrokaInstanceScale(instance: PIXI.Sprite): void {
        const topPanelScale = this.isLandscape
            ? this.screenWidth / this.topPanelLandscape.texture.width
            : this.screenWidth / this.topPanelPortrait.texture.width;
        
        const spriteScale = this.isLandscape 
            ? topPanelScale * this.runStrokaScaleLandscape 
            : topPanelScale * this.runStrokaScalePortrait;
        
        instance.scale.set(spriteScale);
    }

    /**
     * Start the runStroka animation
     */
    private startRunStrokaAnimation(): void {
        // Stop existing animation if any
        this.stopRunStrokaAnimation();

        // Create animation handler
        this.runStrokaAnimationHandler = (ticker: PIXI.Ticker) => {
            if (!this.runStrokaTexture || this.runStrokaInstances.length === 0) {
                return;
            }

            // Get current speed based on orientation
            const speed = this.isLandscape ? this.runStrokaSpeedLandscape : this.runStrokaSpeedPortrait;
            
            // Get current scale
            const topPanelScale = this.isLandscape
                ? this.screenWidth / this.topPanelLandscape.texture.width
                : this.screenWidth / this.topPanelPortrait.texture.width;
            
            const spriteScale = this.isLandscape 
                ? topPanelScale * this.runStrokaScaleLandscape 
                : topPanelScale * this.runStrokaScalePortrait;
            
            // Move all instances to the right
            const deltaTime = ticker.deltaTime;
            const deltaFactor = deltaTime / 16.67; // Normalize to 60fps
            const moveAmount = speed * spriteScale * deltaFactor;
            
            this.runStrokaInstances.forEach(instance => {
                instance.x += moveAmount;
            });

            // Get sprite width (scaled)
            const spriteWidth = this.runStrokaTexture.width * spriteScale;

            // Find the rightmost instance
            let rightmostInstance: PIXI.Sprite | null = null;
            let rightmostX = -Infinity;
            
            for (const instance of this.runStrokaInstances) {
                if (instance.x > rightmostX) {
                    rightmostX = instance.x;
                    rightmostInstance = instance;
                }
            }

            // If rightmost instance has gone off screen to the right, remove it
            if (rightmostInstance && rightmostInstance.x > this.screenWidth) {
                this.removeRunStrokaInstance(rightmostInstance);
            }

            // Check if we need to spawn a new instance on the left
            let leftmostInstance: PIXI.Sprite | null = null;
            let leftmostX = Infinity;
            
            for (const instance of this.runStrokaInstances) {
                if (instance.x < leftmostX) {
                    leftmostX = instance.x;
                    leftmostInstance = instance;
                }
            }

            // If leftmost instance's right edge is at or before x=0, spawn a new one on the left
            // This ensures continuous coverage as instances move right
            if (leftmostInstance && leftmostInstance.x + spriteWidth <= spriteWidth) {
                // Spawn new instance to the left of the leftmost one (back to back)
                this.spawnRunStrokaInstance(leftmostInstance.x - spriteWidth);
            }
        };
        
        // Add to app ticker
        this.app.ticker.add(this.runStrokaAnimationHandler);
    }

    /**
     * Start the run stroka 24h countdown timer
     */
    private startRunStrokaTimer(): void {
        if (this.runStrokaTimerTicker) {
            this.app.ticker.remove(this.runStrokaTimerTicker);
            this.runStrokaTimerTicker = null;
        }

        this.runStrokaTimerTicker = (ticker: PIXI.Ticker) => {
            const deltaMs = ticker.deltaMS;
            this.runStrokaTimerAccumulatorMs += deltaMs;

            while (this.runStrokaTimerAccumulatorMs >= 1000) {
                this.runStrokaTimerAccumulatorMs -= 1000;
                this.runStrokaTimerSecondsRemaining = Math.max(0, this.runStrokaTimerSecondsRemaining - 1);
                this.runStrokaTimerText.text = this.formatRunStrokaTimerText(this.runStrokaTimerSecondsRemaining);
            }
        };

        this.app.ticker.add(this.runStrokaTimerTicker);
    }

    /**
     * Format timer as hh:mm:ss
     */
    private formatRunStrokaTimerText(totalSeconds: number): string {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        const hh = hours.toString().padStart(2, '0');
        const mm = minutes.toString().padStart(2, '0');
        const ss = seconds.toString().padStart(2, '0');
        return `${hh}:${mm}:${ss}`;
    }

    /**
     * Stop the runStroka animation
     */
    private stopRunStrokaAnimation(): void {
        if (this.runStrokaAnimationHandler) {
            this.app.ticker.remove(this.runStrokaAnimationHandler);
            this.runStrokaAnimationHandler = null;
        }
    }

    /**
     * Remove a runStroka instance
     */
    private removeRunStrokaInstance(instance: PIXI.Sprite): void {
        const index = this.runStrokaInstances.indexOf(instance);
        if (index !== -1) {
            this.runStrokaInstances.splice(index, 1);
            if (instance.parent) {
                instance.parent.removeChild(instance);
            }
            instance.destroy();
        }
    }

    public resize(width: number, height: number): void {
        this.screenWidth = width;
        this.screenHeight = height;
        this.updateLayout();
        
        // Restart animation to handle orientation changes
        if (this.runStrokaAnimationHandler) {
            // Clear existing instances and recreate
            this.runStrokaInstances.forEach(instance => {
                if (instance.parent) {
                    instance.parent.removeChild(instance);
                }
                instance.destroy();
            });
            this.runStrokaInstances = [];
            
            // Recreate instances and restart animation
            this.createInitialRunStrokaInstances();
            this.startRunStrokaAnimation();
        }
    }

    public getContainer(): PIXI.Container {
        return this.container;
    }

    public disableGreenButton(): void {
        if (this.greenButton) {
            // Remove all event listeners first to prevent any interaction
            this.greenButton.removeAllListeners();
            // Then disable interaction completely
            this.greenButton.eventMode = 'none';
            this.greenButton.cursor = 'default';
            
            // Reset button size to original scale
            const bottomPanelScale = this.isLandscape
                ? this.screenWidth / this.bottomPanelLandscape.texture.width
                : this.screenWidth / this.bottomPanelPortrait.texture.width;
            
            const targetScale = this.isLandscape
                ? bottomPanelScale * this.greenButtonScaleLandscape
                : bottomPanelScale * this.greenButtonScalePortrait;
            
            this.greenButton.scale.set(targetScale);
        }
    }

    public enableGreenButton(): void {
        if (this.greenButton) {
            // Re-setup button interaction first
            this.setupGreenButton();
            // Then enable interaction
            this.greenButton.eventMode = 'static';
            this.greenButton.cursor = 'pointer';
        }
    }

    public getGreenButton(): PIXI.Sprite | null {
        return this.greenButton || null;
    }

    /**
     * Update the language and refresh localized text
     */
    public setLanguage(language: Language): void {
        this.language = language;
        if (this.greenButtonText) {
            this.greenButtonText.text = getLocalizedString(this.language, 'goButtonText');
        }
        if (this.yellowButtonCashoutText) {
            this.yellowButtonCashoutText.text = getLocalizedString(this.language, 'cashoutButtonText');
        }
        if (this.yellowButtonCurrencyText) {
            this.yellowButtonCurrencyText.text = getLocalizedString(this.language, 'cashoutButtonCurrency');
        }
    }

    /**
     * Get the current language
     */
    public getLanguage(): Language {
        return this.language;
    }

    public getTopPanelText(): PIXI.Text | null {
        return this.topPanelText || null;
    }

    public getYellowButtonText(): PIXI.Text | null {
        return this.yellowButtonText || null;
    }

    public getMoneyManager(): MoneyManager {
        return this.moneyManager;
    }

    /**
     * Animate balance update from current to new balance
     */
    public animateBalanceUpdate(newBalance: number, duration: number = 1000): void {
        const startBalance = this.moneyManager.getCurrentBalance();
        const endBalance = newBalance;
        
        if (startBalance === endBalance) {
            // No change, just update text
            this.updateBalanceText(endBalance);
            return;
        }

        const startTime = Date.now();

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Use easing function (ease-out for smooth animation)
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            
            // Interpolate balance
            const currentBalance = Math.floor(startBalance + (endBalance - startBalance) * easedProgress);
            const formattedBalance = `${currentBalance}.00`;
            
            // Update both text components
            if (this.topPanelText) {
                this.topPanelText.text = `${formattedBalance} EUR`;
            }
            if (this.yellowButtonText) {
                this.yellowButtonText.text = formattedBalance;
            }
            
            // Continue animation if not complete
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                // Ensure final value is set
                this.updateBalanceText(endBalance);
                // Update MoneyManager
                this.moneyManager.setCurrentBalance(endBalance);
            }
        };
        
        animate();
    }

    /**
     * Update balance text without animation
     */
    private updateBalanceText(balance: number): void {
        const formattedBalance = `${balance}.00`;
        if (this.topPanelText) {
            this.topPanelText.text = `${formattedBalance} EUR`;
        }
        if (this.yellowButtonText) {
            this.yellowButtonText.text = formattedBalance;
        }
    }

    /**
     * Spawn and animate coins from player position to yellow button
     * @param playerScreenX Player's screen X position
     * @param playerScreenY Player's screen Y position
     * @param coinCount Number of coins to spawn (defaults to 2 if not provided)
     */
    public spawnCoins(playerScreenX: number, playerScreenY: number, coinCount?: number): void {
        if (!this.coinTexture || !this.yellowButton) {
            return;
        }

        // Use provided count or default to 2
        const count = coinCount !== undefined ? coinCount : 2;

        // Get yellow button's screen position
        const yellowButtonGlobalPos = this.yellowButton.getGlobalPosition();
        const targetX = yellowButtonGlobalPos.x;
        const targetY = yellowButtonGlobalPos.y;

        // Calculate base scale relative to screen size
        const screenScale = Math.min(this.screenWidth / 320, this.screenHeight / 480);
        const baseScale = this.coinScale * screenScale;

        // Calculate offsets for coins (spread them evenly)
        const offsetRange = 40; // Total range for offsets
        const offsets: number[] = [];
        if (count === 1) {
            offsets.push(0);
        } else {
            for (let i = 0; i < count; i++) {
                const t = count > 1 ? i / (count - 1) : 0; // 0 to 1
                offsets.push((t - 0.5) * offsetRange); // -offsetRange/2 to +offsetRange/2
            }
        }

        // Spawn coins with calculated offsets
        for (let i = 0; i < count; i++) {
            const coin = new PIXI.Sprite(this.coinTexture);
            coin.anchor.set(0.5, 0.5);
            coin.scale.set(0); // Start with scale 0
            coin.x = playerScreenX + offsets[i];
            coin.y = playerScreenY;
            
            // Add to stage (above UI container)
            this.app.stage.addChild(coin);

            // Animate spawn (scale from 0 to baseScale)
            const spawnStartTime = Date.now();
            const spawnAnimate = () => {
                const elapsed = Date.now() - spawnStartTime;
                const progress = Math.min(elapsed / this.coinSpawnAnimationDuration, 1);
                
                // Ease-out for spawn
                const easedProgress = 1 - Math.pow(1 - progress, 3);
                coin.scale.set(baseScale * easedProgress);
                
                if (progress < 1) {
                    requestAnimationFrame(spawnAnimate);
                } else {
                    // Start move and fade animation
                    this.animateCoinMoveAndFade(coin, targetX, targetY, baseScale);
                }
            };
            
            // Delay second coin slightly for visual effect
            setTimeout(() => {
                spawnAnimate();
            }, i * 50);
        }
    }

    /**
     * Animate coin moving to target and fading out
     */
    private animateCoinMoveAndFade(coin: PIXI.Sprite, targetX: number, targetY: number, startScale: number): void {
        const startX = coin.x;
        const startY = coin.y;
        const startTime = Date.now();
        const totalDuration = this.coinMoveAnimationDuration + this.coinFadeOutDuration;
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / totalDuration, 1);
            
            // Move animation (ease-in-out)
            const moveProgress = Math.min(elapsed / this.coinMoveAnimationDuration, 1);
            const easedMoveProgress = moveProgress < 0.5 
                ? 2 * moveProgress * moveProgress 
                : 1 - Math.pow(-2 * moveProgress + 2, 2) / 2;
            
            coin.x = startX + (targetX - startX) * easedMoveProgress;
            coin.y = startY + (targetY - startY) * easedMoveProgress;
            
            // Fade out animation (scale down) - starts after move animation
            if (elapsed > this.coinMoveAnimationDuration) {
                const fadeProgress = (elapsed - this.coinMoveAnimationDuration) / this.coinFadeOutDuration;
                const easedFadeProgress = 1 - Math.pow(1 - fadeProgress, 2); // Ease-out
                coin.scale.set(startScale * (1 - easedFadeProgress));
            }
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                // Remove coin when animation completes
                if (coin.parent) {
                    coin.parent.removeChild(coin);
                }
                coin.destroy();
            }
        };
        
        animate();
    }
}