import * as PIXI from 'pixi.js';
import { Language, getLocalizedString } from '../../localization';
import winPanelImage from 'assets/panels/win_panel/win_panel.png';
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

export class WinPanel {
    private container: PIXI.Container;
    private background: PIXI.Graphics;
    private contentContainer: PIXI.Container;
    /** Dedicated container for the win_panel.png image. Same aspect ratio as the image; image is scaled to fit inside. */
    private imageContainer: PIXI.Container;
    private winPanelSprite: PIXI.Sprite | null = null;
    /** Coins animation (same as ScratcherPanel), rendered behind imageContainer, looped. */
    private coinsTextures: PIXI.Texture[] = [];
    private coinsSprite: PIXI.Sprite | null = null;
    private coinsAnimationTimeoutId: ReturnType<typeof setTimeout> | null = null;
    private coinsAnimationFrameIndex: number = 0;
    /** Animated amount text (e.g. "+0 €" → "+50 000 €") inside imageContainer. */
    private amountText: PIXI.Text | null = null;
    /** Title text showing localized "superJackpot" string inside imageContainer. */
    private superJackpotText: PIXI.Text | null = null;
    private amountAnimationTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private appearTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    /** Natural image dimensions (from texture), used for aspect ratio and fit scaling. */
    private imageWidth: number = 0;
    private imageHeight: number = 0;
    /** Computed container size (same aspect ratio as image), updated in layout. */
    private containerWidth: number = 0;
    private containerHeight: number = 0;
    private app: PIXI.Application;
    private screenWidth: number;
    private screenHeight: number;
    private referenceScreenWidth: number;
    private referenceScreenHeight: number;
    private isDisabled: boolean = true;
    private debugOverlays: { container: PIXI.Container; graphics: PIXI.Graphics }[] = [];

    private _debugColorfulContainers: boolean = false;
    /** When true, draws a colored overlay on the container for debugging layout. Toggling updates immediately. */
    public get debugColorfulContainers(): boolean {
        return this._debugColorfulContainers;
    }
    public set debugColorfulContainers(value: boolean) {
        this._debugColorfulContainers = value;
        this.applyDebugColors();
    }

    /** Position of contentContainer (and image container) relative to main container. */
    public contentX: number = 0;
    public contentY: number = 0;
    /** Position of image within imageContainer (anchor is center). */
    public imageX: number = 0;
    public imageY: number = 0;
    /** Fraction of screen width/height the container may use (0–1). Default 1 = use full screen. */
    public maxScreenFraction: number = 1;

    /** Amount text: X position as fraction of imageContainer width (0.5 = center, 0 = left, 1 = right). */
    public amountTextXFraction: number = 0.5;
    /** Amount text: Y position as fraction of imageContainer height (0.5 = center, 0 = top, 1 = bottom). */
    public amountTextYFraction: number = 0.62;
    /** Amount text: font size as fraction of imageContainer height (e.g. 0.08 = 8%). */
    public amountTextFontSizeFraction: number = 0.08;
    /** Amount text: extra scale multiplier applied after relative sizing. */
    public amountTextScale: number = 1;
    /** Amount text: fill color (hex, e.g. 0xffffff). */
    public amountTextColor: number = 0x0EFF00;
    /** Amount text: outline color (hex). */
    public amountTextOutlineColor: number = 0x000000;
    /** Amount text: outline width as fraction of imageContainer height (e.g. 0.004 = 0.4%). */
    public amountTextOutlineWidthFraction: number = 0.004;
    /** Amount text: font weight — 'normal' | 'bold' or numeric e.g. '700'. */
    public amountTextFontWeight: string = 'bold';
    /** Amount animation: duration in ms. */
    public amountAnimationDuration: number = 2000;
    /** Amount animation: start value (displayed as "+0 €"). */
    public amountStartValue: number = 0;
    /** Amount animation: end value (displayed as "+50 000 €"). */
    public amountEndValue: number = 50000;
    /** Time in ms to show the panel before auto-dismissing and calling onDismissCallback. */
    public winPanelDisplayDuration: number = 4000;
    /** imageContainer appear animation: duration in ms. */
    public imageContainerAppearDuration: number = 500;
    /** imageContainer appear animation: start scale (0 = pop in from nothing). */
    public imageContainerAppearStartScale: number = 0;
    /** imageContainer appear animation: end scale (1 = full size). */
    public imageContainerAppearEndScale: number = 1;
    private onDismissCallback: (() => void) | null = null;
    private dismissTimeoutId: ReturnType<typeof setTimeout> | null = null;
    /** Coins animation: ms per frame (same as ScratcherPanel). */
    public coinsAnimationSpeed: number = 50;
    /** Coins animation: scale multiplier (scale to fill content area). */
    public coinsScaleMultiplier: number = 1;
    /** Black background alpha (0–1). Default 0.5 = semi-transparent. */
    public backgroundAlpha: number = 0.5;
    /** Super jackpot title: position as fraction of imageContainer (0.5 = center). */
    public superJackpotTextXFraction: number = 0.5;
    public superJackpotTextYFraction: number = 0.45;
    /** Super jackpot title: font size as fraction of imageContainer height. */
    public superJackpotFontSizeFraction: number = 0.10;
    public superJackpotTextColor: number = 0xFFF600;
    public superJackpotFontWeight: string = 'bold';
    /** Super jackpot title: outline color (hex). */
    public superJackpotOutlineColor: number = 0x000000;
    /** Super jackpot title: outline width as fraction of imageContainer height. */
    public superJackpotOutlineWidthFraction: number = 0.005;

    private language: Language = 'EN';

    constructor(app: PIXI.Application, screenWidth: number, screenHeight: number, language: Language = 'EN') {
        this.app = app;
        this.screenWidth = screenWidth;
        this.screenHeight = screenHeight;
        this.language = language;
        this.referenceScreenWidth = screenWidth;
        this.referenceScreenHeight = screenHeight;
        this.container = new PIXI.Container();
        this.container.visible = false;
        this.container.pivot.set(0.5, 0.5);
        this.container.position.set(this.screenWidth / 2, this.screenHeight / 2);
        this.background = new PIXI.Graphics();
        this.drawBackground();
        this.contentContainer = new PIXI.Container();
        this.contentContainer.x = this.contentX;
        this.contentContainer.y = this.contentY;
        this.imageContainer = new PIXI.Container();
        this.contentContainer.addChild(this.imageContainer);
        this.imageContainer.pivot.set(0, 0);
        this.container.addChild(this.background);
        this.container.addChild(this.contentContainer);
        this.app.stage.addChild(this.container);
        this.applyDebugColors();
    }

    private drawBackground(): void {
        const halfW = this.screenWidth / 2;
        const halfH = this.screenHeight / 2;
        this.background.clear();
        this.background.rect(-halfW, -halfH, this.screenWidth, this.screenHeight);
        this.background.fill({ color: 0x000000, alpha: this.backgroundAlpha });
    }

    public init(): Promise<void> {
        const coinsAssets = [
            coinsFrame1Image, coinsFrame2Image, coinsFrame3Image, coinsFrame4Image, coinsFrame5Image,
            coinsFrame6Image, coinsFrame7Image, coinsFrame8Image, coinsFrame9Image, coinsFrame10Image,
            coinsFrame11Image, coinsFrame12Image, coinsFrame13Image, coinsFrame14Image, coinsFrame15Image,
            coinsFrame16Image, coinsFrame17Image, coinsFrame18Image, coinsFrame19Image,
        ];
        return Promise.all([
            PIXI.Assets.load(winPanelImage),
            ...coinsAssets.map((a) => PIXI.Assets.load(a)),
        ]).then(([winTexture, ...coinsTex]) => {
            this.imageWidth = (winTexture as PIXI.Texture).width;
            this.imageHeight = (winTexture as PIXI.Texture).height;
            this.coinsTextures = coinsTex as PIXI.Texture[];
            this.winPanelSprite = new PIXI.Sprite(winTexture as PIXI.Texture);
            this.winPanelSprite.anchor.set(0.5, 0.5);
            this.winPanelSprite.x = this.imageX;
            this.winPanelSprite.y = this.imageY;
            this.imageContainer.addChild(this.winPanelSprite);
            if (this.coinsTextures.length > 0) {
                this.coinsSprite = new PIXI.Sprite(this.coinsTextures[0]);
                this.coinsSprite.anchor.set(0.5, 0.5);
                this.coinsSprite.x = 0;
                this.coinsSprite.y = 0;
                this.coinsSprite.visible = false;
                this.contentContainer.addChildAt(this.coinsSprite, 0);
                this.updateCoinsPosition();
            }
            this.updateImageContainerLayout();
            this.createAmountText();
            this.createSuperJackpotText();
            this.applyDebugColors();
        });
    }

    private createSuperJackpotText(): void {
        const text = getLocalizedString(this.language, 'superJackpot');
        const x = (this.superJackpotTextXFraction - 0.5) * this.containerWidth;
        const y = (this.superJackpotTextYFraction - 0.5) * this.containerHeight;
        const fontSize = Math.max(1, this.containerHeight * this.superJackpotFontSizeFraction);
        const outlineWidth = Math.max(0, this.containerHeight * this.superJackpotOutlineWidthFraction);
        const style: Partial<PIXI.TextStyle> = {
            fontFamily: 'Arial',
            fontSize,
            fontWeight: this.superJackpotFontWeight as PIXI.TextStyle['fontWeight'],
            fill: this.superJackpotTextColor,
            stroke: { color: this.superJackpotOutlineColor, width: outlineWidth },
            align: 'center',
        };
        this.superJackpotText = new PIXI.Text({ text, style });
        this.superJackpotText.anchor.set(0.5, 0.5);
        this.superJackpotText.position.set(x, y);
        this.imageContainer.addChild(this.superJackpotText);
    }

    private applySuperJackpotTextStyle(): void {
        if (!this.superJackpotText) return;
        const x = (this.superJackpotTextXFraction - 0.5) * this.containerWidth;
        const y = (this.superJackpotTextYFraction - 0.5) * this.containerHeight;
        const fontSize = Math.max(1, this.containerHeight * this.superJackpotFontSizeFraction);
        const outlineWidth = Math.max(0, this.containerHeight * this.superJackpotOutlineWidthFraction);
        this.superJackpotText.x = x;
        this.superJackpotText.y = y;
        const style = this.superJackpotText.style as PIXI.TextStyle;
        style.fontSize = fontSize;
        style.fill = this.superJackpotTextColor;
        style.fontWeight = this.superJackpotFontWeight as PIXI.TextStyle['fontWeight'];
        (style as any).stroke = { color: this.superJackpotOutlineColor, width: outlineWidth };
    }

    private updateCoinsPosition(): void {
        if (!this.coinsSprite || this.coinsTextures.length === 0) return;
        const aspectRatio = this.screenWidth / this.screenHeight;
        const isLandscape = aspectRatio >= 0.5;
        let scale: number;
        const tex = this.coinsSprite.texture;
        if (isLandscape) {
            scale = (this.screenWidth / tex.width) * this.coinsScaleMultiplier;
        } else {
            scale = (this.screenHeight / tex.height) * this.coinsScaleMultiplier;
        }
        this.coinsSprite.scale.set(scale);
    }

    private formatAmount(value: number): string {
        const int = Math.round(value);
        const str = int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        return `+${str} €`;
    }

    private getAmountTextPositionAndSize(): { x: number; y: number; fontSize: number; outlineWidth: number } {
        const x = (this.amountTextXFraction - 0.5) * this.containerWidth;
        const y = (this.amountTextYFraction - 0.5) * this.containerHeight;
        const fontSize = Math.max(1, this.containerHeight * this.amountTextFontSizeFraction);
        const outlineWidth = Math.max(0, this.containerHeight * this.amountTextOutlineWidthFraction);
        return { x, y, fontSize, outlineWidth };
    }

    private createAmountText(): void {
        const { x, y, fontSize, outlineWidth } = this.getAmountTextPositionAndSize();
        const style: Partial<PIXI.TextStyle> = {
            fontFamily: 'Arial',
            fontSize,
            fontWeight: this.amountTextFontWeight as PIXI.TextStyle['fontWeight'],
            fill: this.amountTextColor,
            stroke: { color: this.amountTextOutlineColor, width: outlineWidth },
            align: 'center',
        };
        this.amountText = new PIXI.Text({ text: this.formatAmount(this.amountStartValue), style });
        this.amountText.anchor.set(0.5, 0.5);
        this.amountText.position.set(x, y);
        this.amountText.scale.set(this.amountTextScale);
        this.imageContainer.addChild(this.amountText);
    }

    private applyAmountTextStyle(): void {
        if (!this.amountText) return;
        const { x, y, fontSize, outlineWidth } = this.getAmountTextPositionAndSize();
        this.amountText.x = x;
        this.amountText.y = y;
        this.amountText.scale.set(this.amountTextScale);
        const style = this.amountText.style as PIXI.TextStyle;
        style.fill = this.amountTextColor;
        style.fontSize = fontSize;
        style.fontWeight = this.amountTextFontWeight as PIXI.TextStyle['fontWeight'];
        (style as any).stroke = { color: this.amountTextOutlineColor, width: outlineWidth };
    }

    /** Starts the amount animation from amountStartValue to amountEndValue. */
    public startAmountAnimation(): void {
        if (!this.amountText) return;
        this.amountText.text = this.formatAmount(this.amountStartValue);
        const startTime = Date.now();
        if (this.amountAnimationTicker) {
            this.app.ticker.remove(this.amountAnimationTicker);
        }
        this.amountAnimationTicker = (ticker: PIXI.Ticker) => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / this.amountAnimationDuration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const value = this.amountStartValue + (this.amountEndValue - this.amountStartValue) * easeOut;
            this.amountText!.text = this.formatAmount(value);
            if (progress >= 1) {
                this.amountText!.text = this.formatAmount(this.amountEndValue);
                if (this.amountAnimationTicker) {
                    this.app.ticker.remove(this.amountAnimationTicker);
                    this.amountAnimationTicker = null;
                }
            }
        };
        this.app.ticker.add(this.amountAnimationTicker);
    }

    /** Sizes the image container to the image aspect ratio (fitting the screen) and scales the image to fit inside. */
    private updateImageContainerLayout(): void {
        if (!this.winPanelSprite || this.imageWidth <= 0 || this.imageHeight <= 0) return;
        const maxW = this.screenWidth * this.maxScreenFraction;
        const maxH = this.screenHeight * this.maxScreenFraction;
        const fitScale = Math.min(maxW / this.imageWidth, maxH / this.imageHeight);
        this.containerWidth = this.imageWidth * fitScale;
        this.containerHeight = this.imageHeight * fitScale;
        this.winPanelSprite.scale.set(fitScale);
    }

    private applyDebugColors(): void {
        for (const { container, graphics } of this.debugOverlays) {
            if (container.children.includes(graphics)) {
                container.removeChild(graphics);
            }
            graphics.destroy();
        }
        this.debugOverlays = [];
        if (!this.debugColorfulContainers) {
            return;
        }
        const scale = this.container.scale.x || 1;
        const halfW = this.screenWidth / 2 / scale;
        const halfH = this.screenHeight / 2 / scale;
        const mainDebug = new PIXI.Graphics();
        mainDebug.rect(-halfW, -halfH, this.screenWidth / scale, this.screenHeight / scale);
        mainDebug.fill({ color: 0xff0000, alpha: 0.3 });
        this.container.addChildAt(mainDebug, 0);
        this.debugOverlays.push({ container: this.container, graphics: mainDebug });

        const contentDebug = new PIXI.Graphics();
        contentDebug.rect(-halfW, -halfH, this.screenWidth / scale, this.screenHeight / scale);
        contentDebug.fill({ color: 0x00ff00, alpha: 0.25 });
        this.contentContainer.addChildAt(contentDebug, 0);
        this.debugOverlays.push({ container: this.contentContainer, graphics: contentDebug });

        if (this.containerWidth > 0 && this.containerHeight > 0) {
            const imgDebug = new PIXI.Graphics();
            imgDebug.rect(-this.containerWidth / 2, -this.containerHeight / 2, this.containerWidth, this.containerHeight);
            imgDebug.fill({ color: 0x0000ff, alpha: 0.25 });
            this.imageContainer.addChildAt(imgDebug, 0);
            this.debugOverlays.push({ container: this.imageContainer, graphics: imgDebug });
        }
    }

    public getContainer(): PIXI.Container {
        return this.container;
    }

    public getImageContainer(): PIXI.Container {
        return this.imageContainer;
    }

    public setOnDismissCallback(callback: () => void): void {
        this.onDismissCallback = callback;
    }

    public activate(): void {
        this.container.visible = true;
        this.isDisabled = false;
        this.imageContainer.scale.set(this.imageContainerAppearStartScale);
        this.startImageContainerAppearAnimation();
        if (this.coinsSprite) {
            this.coinsSprite.visible = true;
            this.startLoopedCoinsAnimation();
        }
        this.startAmountAnimation();
        if (this.dismissTimeoutId != null) {
            clearTimeout(this.dismissTimeoutId);
            this.dismissTimeoutId = null;
        }
        this.dismissTimeoutId = setTimeout(() => {
            this.dismissTimeoutId = null;
            this.deactivate();
            this.onDismissCallback?.();
        }, this.winPanelDisplayDuration);
    }

    private startImageContainerAppearAnimation(): void {
        if (this.appearTicker) {
            this.app.ticker.remove(this.appearTicker);
            this.appearTicker = null;
        }
        const startTime = Date.now();
        this.appearTicker = (ticker: PIXI.Ticker) => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / this.imageContainerAppearDuration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const scale = this.imageContainerAppearStartScale + (this.imageContainerAppearEndScale - this.imageContainerAppearStartScale) * easeOut;
            this.imageContainer.scale.set(scale);
            if (progress >= 1) {
                this.imageContainer.scale.set(this.imageContainerAppearEndScale);
                if (this.appearTicker) {
                    this.app.ticker.remove(this.appearTicker);
                    this.appearTicker = null;
                }
            }
        };
        this.app.ticker.add(this.appearTicker);
    }

    public deactivate(): void {
        if (this.dismissTimeoutId != null) {
            clearTimeout(this.dismissTimeoutId);
            this.dismissTimeoutId = null;
        }
        if (this.appearTicker) {
            this.app.ticker.remove(this.appearTicker);
            this.appearTicker = null;
        }
        if (this.coinsAnimationTimeoutId != null) {
            clearTimeout(this.coinsAnimationTimeoutId);
            this.coinsAnimationTimeoutId = null;
        }
        if (this.coinsSprite) {
            this.coinsSprite.visible = false;
        }
        this.imageContainer.scale.set(this.imageContainerAppearEndScale);
        this.container.visible = false;
        this.isDisabled = true;
    }

    private startLoopedCoinsAnimation(): void {
        if (!this.coinsSprite || this.coinsTextures.length === 0) return;
        if (this.coinsAnimationTimeoutId != null) {
            clearTimeout(this.coinsAnimationTimeoutId);
            this.coinsAnimationTimeoutId = null;
        }
        this.coinsAnimationFrameIndex = 0;
        const advance = () => {
            if (!this.coinsSprite || this.coinsTextures.length === 0) return;
            this.coinsSprite.texture = this.coinsTextures[this.coinsAnimationFrameIndex];
            this.coinsAnimationFrameIndex = (this.coinsAnimationFrameIndex + 1) % this.coinsTextures.length;
            this.coinsAnimationTimeoutId = setTimeout(advance, this.coinsAnimationSpeed);
        };
        advance();
    }

    public resize(screenWidth: number, screenHeight: number): void {
        this.screenWidth = screenWidth;
        this.screenHeight = screenHeight;
        this.drawBackground();
        this.container.position.set(this.screenWidth / 2, this.screenHeight / 2);
        this.contentContainer.x = this.contentX;
        this.contentContainer.y = this.contentY;
        this.updateImageContainerLayout();
        this.updateCoinsPosition();
        if (this.winPanelSprite) {
            this.winPanelSprite.x = this.imageX;
            this.winPanelSprite.y = this.imageY;
        }
        this.applyAmountTextStyle();
        this.applySuperJackpotTextStyle();
        this.applyDebugColors();
    }

    public getAmountText(): PIXI.Text | null {
        return this.amountText;
    }
}
