import * as PIXI from 'pixi.js';
import bankImage from 'assets/panels/bank_panel/bank_prefab/Bank.webp';
import transportImage from 'assets/panels/bank_panel/bank_prefab/transport.png';
import streetFoodImage from 'assets/panels/bank_panel/bank_prefab/street_food.png';
import logoImage from 'assets/panels/packshot_panel/logo.png';

export interface NotificationImageConfig {
    circleMarginX: number;
    texture?: PIXI.Texture | null;
}

export interface NotificationTitleConfig {
    text: string;
    fontSize: number;
    fontWeight: string;
    marginX: number;
    x: number;
    y: number;
}

export interface NotificationTimeConfig {
    text: string;
    fontSize: number;
    fontWeight: string;
    x: number;
    y: number;
}

export interface NotificationAmountConfig {
    text: string;
    fontSize: number;
    fontWeight: string;
    color: number;
    marginX: number;
    x: number;
    y: number;
}

export interface NotificationItemConfig {
    image: NotificationImageConfig;
    title: NotificationTitleConfig;
    time: NotificationTimeConfig;
    amount: NotificationAmountConfig;
}

function createDefaultNotificationConfig(overrides?: Partial<NotificationItemConfig>): NotificationItemConfig {
    return {
        image: { circleMarginX: 12, texture: null },
        title: { text: 'Title', fontSize: 24, fontWeight: 'bold', marginX: 12, x: 0, y: -10 },
        time: { text: 'Time', fontSize: 20, fontWeight: 'normal', x: 0, y: 10 },
        amount: { text: 'Amount', fontSize: 26, fontWeight: 'normal', color: 0xffffff, marginX: 12, x: 0, y: 0 },
        ...overrides,
    };
}

interface NotificationSlotDisplay {
    container: PIXI.Container;
    circleImageContainer: PIXI.Container;
    circleImageMask: PIXI.Graphics;
    circleImagePlaceholder: PIXI.Graphics;
    circleImageSprite: PIXI.Sprite | null;
    titleText: PIXI.Text;
    timeText: PIXI.Text;
    amountText: PIXI.Text;
}

const NUM_NOTIFICATIONS = 5;

export class BankPanel {
    private container: PIXI.Container;
    private panelBackground: PIXI.Graphics;
    private contentContainer: PIXI.Container;
    private notificationsMainContainer: PIXI.Container;
    private notificationsMainContainerBackground: PIXI.Graphics;
    private notificationsMask: PIXI.Graphics;
    private notificationSlots: NotificationSlotDisplay[] = [];
    private bankSprite: PIXI.Sprite | null = null;
    private textComponent: PIXI.Text | null = null;
    private app: PIXI.Application;
    private screenWidth: number;
    private screenHeight: number;
    private packshotPanel?: { activate?: () => void };
    private audioManager?: { playNotifSound?: () => void };
    private referenceScreenWidth: number;
    private referenceScreenHeight: number;
    private isDisabled: boolean = true;
    private debugOverlays: { container: PIXI.Container; graphics: PIXI.Graphics }[] = [];

    /* Settings */
    
    public panelBackgroundAlpha: number = 0.5;
    public portraitThreshold: number = 0.5;
    public landscapeVerticalMargin: number = 0.1;
    public portraitHorizontalMargin: number = 0.1;

    public appearAnimationDuration: number = 1500;
    public textAnimationDuration: number = 2000;
    public textAnimationEndValue: number = 50104;
    public textX: number = 0;
    public textY: number = -160;
    public textFontSize: number = 56;
    public textColor: number = 0xffffff;
    public textFontWeight: string = 'bold';

    public notificationsMainContainerX: number = 0;
    public notificationsMainContainerY: number = 187;
    public notificationsMainContainerWidth: number = 370;
    public notificationsMainContainerHeight: number = 240;

    public notificationContainerSpawnX: number = 0;
    public notificationContainerSpawnY: number = -60;
    public notificationContainerWidth: number = 350;
    public notificationContainerHeight: number = 80;
    public notificationCircleImageScale: number = 0.85;
    public notificationGapY: number = 8;
    public notificationSpawnAnimationDuration: number = 300;
    public notificationSecondSpawnDelay: number = 0;
    public notificationThirdSpawnDelay: number = 1500;
    public notificationFourthSpawnDelay: number = 2000;
    public notificationFifthSpawnDelay: number = 2500;

    public packshotPanelActivateDelay: number = 4000;

    public notificationConfigs: NotificationItemConfig[] = [];

    public get notificationConfig0(): NotificationItemConfig {
        return this.notificationConfigs[0] ?? createDefaultNotificationConfig(
            {
                title: { text: `Transport`, fontSize: 16, fontWeight: 'bold', marginX: 12, x: 0, y: -10 },
                time: { text: 'Today, 9:18', fontSize: 12, fontWeight: 'normal', x: 0, y: 10 },
                amount: { text: '-2.00 €', fontSize: 16, fontWeight: 'bold', color: 0xde2121, marginX: 12, x: 0, y: 0 },
            }
        );
    }
    public set notificationConfig0(value: NotificationItemConfig) {
        this.notificationConfigs[0] = value;
        this.updateContainerTransform();
    }
    public get notificationConfig1(): NotificationItemConfig {
        return this.notificationConfigs[1] ?? createDefaultNotificationConfig(
            {
                title: { text: 'Street food', fontSize: 16, fontWeight: 'bold', marginX: 12, x: 0, y: -10 },
                time: { text: 'Today, 9:18', fontSize: 12, fontWeight: 'normal', x: 0, y: 10 },
                amount: { text: '-4.50 €', fontSize: 16, fontWeight: 'bold', color: 0xde2121, marginX: 12, x: 0, y: 0 },
            }
        );
    }
    public set notificationConfig1(value: NotificationItemConfig) {
        this.notificationConfigs[1] = value;
        this.updateContainerTransform();
    }
    public get notificationConfig2(): NotificationItemConfig {
        return this.notificationConfigs[2] ?? createDefaultNotificationConfig(
            {
                title: { text: 'Chicken Road 2', fontSize: 16, fontWeight: 'bold', marginX: 12, x: 0, y: -10 },
                time: { text: 'Today, 9:10', fontSize: 12, fontWeight: 'normal', x: 0, y: 10 },
                amount: { text: '+15 000.00 €', fontSize: 16, fontWeight: 'bold', color: 0x21de54, marginX: 12, x: 0, y: 0 },
            }
        );
    }
    public set notificationConfig2(value: NotificationItemConfig) {
        this.notificationConfigs[2] = value;
        this.updateContainerTransform();
    }
    public get notificationConfig3(): NotificationItemConfig {
        return this.notificationConfigs[3] ?? createDefaultNotificationConfig(
            {
                title: { text: 'Chicken Road 2', fontSize: 16, fontWeight: 'bold', marginX: 12, x: 0, y: -10 },
                time: { text: 'Today, 9:10', fontSize: 12, fontWeight: 'normal', x: 0, y: 10 },
                amount: { text: '+20 000.00 €', fontSize: 16, fontWeight: 'bold', color: 0x21de54, marginX: 12, x: 0, y: 0 },
            }
        );
    }
    public set notificationConfig3(value: NotificationItemConfig) {
        this.notificationConfigs[3] = value;
        this.updateContainerTransform();
    }
    public get notificationConfig4(): NotificationItemConfig {
        return this.notificationConfigs[4] ?? createDefaultNotificationConfig(
            {
                title: { text: 'Chicken Road 2', fontSize: 16, fontWeight: 'bold', marginX: 12, x: 0, y: -10 },
                time: { text: 'Today, 9:10', fontSize: 12, fontWeight: 'normal', x: 0, y: 10 },
                amount: { text: '+15 000.00 €', fontSize: 16, fontWeight: 'bold', color: 0x21de54, marginX: 12, x: 0, y: 0 },
            }
        );
    }
    public set notificationConfig4(value: NotificationItemConfig) {
        this.notificationConfigs[4] = value;
        this.updateContainerTransform();
    }

    /* End Settings */

    public applyNotificationConfigs(): void {
        this.updateContainerTransform();
    }

    private getNotificationConfig(i: number): NotificationItemConfig {
        switch (i) {
            case 0: return this.notificationConfig0;
            case 1: return this.notificationConfig1;
            case 2: return this.notificationConfig2;
            case 3: return this.notificationConfig3;
            case 4: return this.notificationConfig4;
            default: return createDefaultNotificationConfig();
        }
    }

    private _debugColorfulContainers: boolean = false;
    private appearTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private textAnimationTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private notificationSpawnTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private hasSpawnedSecondNotification: boolean = false;
    private hasSpawnedThirdNotification: boolean = false;
    private hasSpawnedFourthNotification: boolean = false;
    private hasSpawnedFifthNotification: boolean = false;
    public get debugColorfulContainers(): boolean {
        return this._debugColorfulContainers;
    }
    public set debugColorfulContainers(value: boolean) {
        this._debugColorfulContainers = value;
        this.applyDebugColors();
    }

    constructor(app: PIXI.Application, screenWidth: number, screenHeight: number, ui?: any, packshotPanel?: { activate?: () => void }, audioManager?: { playNotifSound?: () => void }) {
        this.app = app;
        this.screenWidth = screenWidth;
        this.screenHeight = screenHeight;
        this.packshotPanel = packshotPanel;
        this.audioManager = audioManager;
        this.referenceScreenWidth = screenWidth;
        this.referenceScreenHeight = screenHeight;
        this.container = new PIXI.Container();
        this.container.visible = false;
        this.container.pivot.set(0.5, 0.5);
        this.panelBackground = new PIXI.Graphics();
        this.container.addChild(this.panelBackground);
        this.contentContainer = new PIXI.Container();
        this.container.addChild(this.contentContainer);
        this.notificationsMainContainer = new PIXI.Container();
        this.notificationsMainContainerBackground = new PIXI.Graphics();
        this.notificationsMask = new PIXI.Graphics();
        this.notificationsMainContainer.mask = this.notificationsMask;
        this.notificationsMainContainer.addChildAt(this.notificationsMask, 0);
        this.notificationsMainContainer.addChildAt(this.notificationsMainContainerBackground, 1);
        for (let i = 0; i < NUM_NOTIFICATIONS; i++) {
            const config = this.getNotificationConfig(i);
            const slot = this.createNotificationSlot(config);
            this.notificationSlots.push(slot);
            this.notificationsMainContainer.addChild(slot.container);
        }
        this.contentContainer.addChild(this.notificationsMainContainer);
        this.app.stage.addChild(this.container);
        this.updateContainerTransform();
        this.applyDebugColors();
    }

    public init(): Promise<void> {
        return Promise.all([
            PIXI.Assets.load(bankImage),
            PIXI.Assets.load(transportImage),
            PIXI.Assets.load(streetFoodImage),
            PIXI.Assets.load(logoImage),
        ]).then(([bankTexture, transportTexture, streetFoodTexture, logoTexture]) => {
            this.bankSprite = new PIXI.Sprite(bankTexture);
            this.bankSprite.anchor.set(0.5, 0.5);
            this.bankSprite.x = 0;
            this.bankSprite.y = 0;
            this.contentContainer.addChild(this.bankSprite);
            this.createTextComponent();
            this.contentContainer.addChild(this.textComponent!);
            this.contentContainer.setChildIndex(this.notificationsMainContainer, this.contentContainer.children.length - 1);
            this.setNotificationImageTexture(0, transportTexture);
            this.setNotificationImageTexture(1, streetFoodTexture);
            this.setNotificationImageTexture(2, logoTexture);
            this.setNotificationImageTexture(3, logoTexture);
            this.setNotificationImageTexture(4, logoTexture);
            this.updateContainerTransform();
            this.applyDebugColors();
        });
    }

    private setNotificationImageTexture(slotIndex: number, texture: PIXI.Texture): void {
        const slot = this.notificationSlots[slotIndex];
        const config = this.getNotificationConfig(slotIndex);
        if (!slot || !config) return;
        if (!this.notificationConfigs[slotIndex]) {
            this.notificationConfigs[slotIndex] = { ...config };
        }
        this.notificationConfigs[slotIndex]!.image = { ...config.image, texture };
        if (slot.circleImageSprite) {
            slot.circleImageContainer.removeChild(slot.circleImageSprite);
            slot.circleImageSprite.destroy();
            slot.circleImageSprite = null;
        }
        const sprite = new PIXI.Sprite(texture);
        sprite.anchor.set(0.5, 0.5);
        sprite.x = 0;
        sprite.y = 0;
        slot.circleImageContainer.addChild(sprite);
        slot.circleImageSprite = sprite;
    }

    private createTextComponent(): void {
        const style = new PIXI.TextStyle({
            fontFamily: 'Arial',
            fontSize: this.textFontSize,
            fontWeight: this.textFontWeight,
            fill: this.textColor,
        } as PIXI.TextStyle);
        this.textComponent = new PIXI.Text('0.00 €', style);
        this.textComponent.anchor.set(0.5, 0.5);
        this.textComponent.x = this.textX;
        this.textComponent.y = this.textY;
    }

    private createNotificationSlot(config: NotificationItemConfig): NotificationSlotDisplay {
        const container = new PIXI.Container();
        const circleImageContainer = new PIXI.Container();
        const circleImageMask = new PIXI.Graphics();
        const circleImagePlaceholder = new PIXI.Graphics();
        circleImageContainer.mask = circleImageMask;
        circleImageContainer.addChildAt(circleImagePlaceholder, 0);
        container.addChild(circleImageMask);
        container.addChild(circleImageContainer);
        const titleText = new PIXI.Text({
            text: config.title.text,
            style: { fontFamily: 'Arial', fontSize: config.title.fontSize, fontWeight: config.title.fontWeight as PIXI.TextStyle['fontWeight'], fill: 0xffffff },
        });
        titleText.anchor.set(0, 0.5);
        container.addChild(titleText);
        const timeText = new PIXI.Text({
            text: config.time.text,
            style: { fontFamily: 'Arial', fontSize: config.time.fontSize, fontWeight: config.time.fontWeight as PIXI.TextStyle['fontWeight'], fill: 0xffffff },
        });
        timeText.anchor.set(0, 0.5);
        container.addChild(timeText);
        const amountText = new PIXI.Text({
            text: config.amount.text,
            style: { fontFamily: 'Arial', fontSize: config.amount.fontSize, fontWeight: config.amount.fontWeight as PIXI.TextStyle['fontWeight'], fill: config.amount.color },
        });
        amountText.anchor.set(1, 0.5);
        container.addChild(amountText);
        const circleImageSprite: PIXI.Sprite | null = config.image.texture
            ? new PIXI.Sprite(config.image.texture)
            : null;
        if (circleImageSprite) {
            circleImageContainer.addChild(circleImageSprite);
        }
        return {
            container,
            circleImageContainer,
            circleImageMask,
            circleImagePlaceholder,
            circleImageSprite,
            titleText,
            timeText,
            amountText,
        };
    }

    private formatCurrency(value: number): string {
        const fixed = value.toFixed(2);
        const [intPart, decPart] = fixed.split('.');
        const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return `${withCommas}.${decPart} €`;
    }

    public resize(width: number, height: number): void {
        this.screenWidth = width;
        this.screenHeight = height;
        this.updateContainerTransform();
        this.applyDebugColors();
    }

    private updateContainerTransform(): void {
        this.container.x = this.screenWidth / 2;
        this.container.y = this.screenHeight / 2;
        const scaleX = this.screenWidth / this.referenceScreenWidth;
        const scaleY = this.screenHeight / this.referenceScreenHeight;
        const scale = Math.min(scaleX, scaleY);
        this.container.scale.set(scale);
        const mainScale = scale;
        const halfW = this.screenWidth / 2 / mainScale;
        const halfH = this.screenHeight / 2 / mainScale;
        this.panelBackground.clear();
        this.panelBackground.rect(-halfW, -halfH, this.screenWidth / mainScale, this.screenHeight / mainScale);
        this.panelBackground.fill({ color: 0x000000, alpha: this.panelBackgroundAlpha });
        const aspectRatio = this.screenWidth / this.screenHeight;
        const isPortrait = aspectRatio <= this.portraitThreshold;
        if (this.bankSprite) {
            const contentW = this.bankSprite.width;
            const contentH = this.bankSprite.height;
            if (isPortrait) {
                const availableWidth = this.screenWidth * (1 - this.portraitHorizontalMargin);
                const availableWidthLocal = availableWidth / mainScale;
                const contentScale = availableWidthLocal / contentW;
                this.contentContainer.scale.set(contentScale);
            } else {
                const availableHeight = this.screenHeight * (1 - this.landscapeVerticalMargin);
                const availableHeightLocal = availableHeight / mainScale;
                const contentScale = availableHeightLocal / contentH;
                this.contentContainer.scale.set(contentScale);
            }
        }
        if (this.textComponent) {
            this.textComponent.x = this.textX;
            this.textComponent.y = this.textY;
        }
        const nw = this.notificationsMainContainerWidth;
        const nh = this.notificationsMainContainerHeight;
        this.notificationsMainContainer.pivot.set(0, 0);
        this.notificationsMainContainer.x = this.notificationsMainContainerX;
        this.notificationsMainContainer.y = this.notificationsMainContainerY;
        this.notificationsMask.clear();
        this.notificationsMask.rect(-nw / 2, -nh / 2, nw, nh);
        this.notificationsMask.fill({ color: 0xffffff, alpha: 1 });
        this.notificationsMainContainerBackground.clear();
        this.notificationsMainContainerBackground.rect(-nw / 2, -nh / 2, nw, nh);
        this.notificationsMainContainerBackground.fill({ color: 0x000000, alpha: 0 });
        const ncw = this.notificationContainerWidth;
        const nch = this.notificationContainerHeight;
        const rowHeight = nch + this.notificationGapY;
        const isSpawning = this.notificationSpawnTicker != null;
        for (let i = 0; i < this.notificationSlots.length; i++) {
            const slot = this.notificationSlots[i];
            const n = this.getNotificationConfig(i);
            slot.container.pivot.set(0, 0);
            if (!isSpawning) {
                slot.container.x = this.notificationContainerSpawnX;
                if (!this.hasSpawnedSecondNotification) {
                    slot.container.y = this.notificationContainerSpawnY;
                    slot.container.visible = i === 0;
                    slot.container.scale.set(i === 0 ? 1 : 0);
                } else if (!this.hasSpawnedThirdNotification) {
                    slot.container.visible = i <= 1;
                    slot.container.scale.set(1);
                    slot.container.y = this.notificationContainerSpawnY + (2 - 1 - i) * rowHeight;
                } else if (!this.hasSpawnedFourthNotification) {
                    slot.container.visible = i <= 2;
                    slot.container.scale.set(1);
                    slot.container.y = this.notificationContainerSpawnY + (3 - 1 - i) * rowHeight;
                } else if (!this.hasSpawnedFifthNotification) {
                    slot.container.visible = i <= 3;
                    slot.container.scale.set(1);
                    slot.container.y = this.notificationContainerSpawnY + (4 - 1 - i) * rowHeight;
                } else {
                    slot.container.visible = true;
                    slot.container.scale.set(1);
                    slot.container.y = this.notificationContainerSpawnY + (NUM_NOTIFICATIONS - 1 - i) * rowHeight;
                }
            }
            const radius = nch / 2;
            const circleCenterX = -ncw / 2 + n.image.circleMarginX + radius;
            const circleCenterY = 0;
            slot.circleImageContainer.x = circleCenterX;
            slot.circleImageContainer.y = circleCenterY;
            slot.circleImageContainer.scale.set(this.notificationCircleImageScale);
            slot.circleImageMask.x = circleCenterX;
            slot.circleImageMask.y = circleCenterY;
            slot.circleImageMask.clear();
            slot.circleImageMask.circle(0, 0, radius);
            slot.circleImageMask.fill({ color: 0xffffff, alpha: 1 });
            slot.circleImagePlaceholder.clear();
            slot.circleImagePlaceholder.circle(0, 0, radius);
            slot.circleImagePlaceholder.fill({ color: 0xe0e0e0, alpha: 0 });
            if (slot.circleImageSprite) {
                slot.circleImageSprite.anchor.set(0.5, 0.5);
                slot.circleImageSprite.x = 0;
                slot.circleImageSprite.y = 0;
                const scale = nch / Math.max(slot.circleImageSprite.width, slot.circleImageSprite.height);
                slot.circleImageSprite.scale.set(scale);
            }
            const titleBaseX = circleCenterX + radius + n.title.marginX;
            slot.titleText.text = n.title.text;
            slot.titleText.x = titleBaseX + n.title.x;
            slot.titleText.y = 0 + n.title.y;
            slot.titleText.style.fontSize = n.title.fontSize;
            slot.titleText.style.fontWeight = n.title.fontWeight as PIXI.TextStyle['fontWeight'];
            slot.timeText.text = n.time.text;
            slot.timeText.x = titleBaseX + n.time.x;
            slot.timeText.y = 0 + n.time.y;
            slot.timeText.style.fontSize = n.time.fontSize;
            slot.timeText.style.fontWeight = n.time.fontWeight as PIXI.TextStyle['fontWeight'];
            const amountBaseX = ncw / 2 - n.amount.marginX;
            slot.amountText.text = n.amount.text;
            slot.amountText.x = amountBaseX + n.amount.x;
            slot.amountText.y = 0 + n.amount.y;
            slot.amountText.style.fontSize = n.amount.fontSize;
            slot.amountText.style.fontWeight = n.amount.fontWeight as PIXI.TextStyle['fontWeight'];
            slot.amountText.style.fill = n.amount.color;
            slot.container.setChildIndex(slot.circleImageContainer, slot.container.children.length - 1);
        }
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
        if (this.bankSprite) {
            const w = this.bankSprite.width;
            const h = this.bankSprite.height;
            const contentDebug = new PIXI.Graphics();
            contentDebug.rect(-w / 2, -h / 2, w, h);
            contentDebug.fill({ color: 0x00ff00, alpha: 0.25 });
            this.contentContainer.addChildAt(contentDebug, 0);
            this.debugOverlays.push({ container: this.contentContainer, graphics: contentDebug });
        }
        const nw = this.notificationsMainContainerWidth;
        const nh = this.notificationsMainContainerHeight;
        const notifDebug = new PIXI.Graphics();
        notifDebug.rect(-nw / 2, -nh / 2, nw, nh);
        notifDebug.fill({ color: 0x0000ff, alpha: 0.25 });
        this.notificationsMainContainer.addChild(notifDebug);
        this.debugOverlays.push({ container: this.notificationsMainContainer, graphics: notifDebug });
        const ncw = this.notificationContainerWidth;
        const nch = this.notificationContainerHeight;
        for (const slot of this.notificationSlots) {
            const ncDebug = new PIXI.Graphics();
            ncDebug.rect(-ncw / 2, -nch / 2, ncw, nch);
            ncDebug.fill({ color: 0xffff00, alpha: 0.2 });
            slot.container.addChild(ncDebug);
            this.debugOverlays.push({ container: slot.container, graphics: ncDebug });
        }
    }

    public getContainer(): PIXI.Container {
        return this.container;
    }

    public activate(): void {
        this.container.visible = true;
        this.isDisabled = false;
        this.startAppearAnimation();
        setTimeout(() => {
            this.spawnSecondNotification();
        }, this.notificationSecondSpawnDelay);
        setTimeout(() => {
            this.spawnThirdNotification();
        }, this.notificationThirdSpawnDelay);
        setTimeout(() => {
            this.spawnFourthNotification();
        }, this.notificationFourthSpawnDelay);
        setTimeout(() => {
            this.spawnFifthNotification();
        }, this.notificationFifthSpawnDelay);
        setTimeout(() => {
            this.packshotPanel?.activate?.();
            this.container.visible = false;
            this.isDisabled = true;
        }, this.packshotPanelActivateDelay);
    }

    private startAppearAnimation(): void {
        const mainScale = this.container.scale.x || 1;
        const startY = this.screenHeight / mainScale;
        this.contentContainer.y = startY;
        const endY = 0;
        if (this.appearAnimationDuration <= 0) {
            this.contentContainer.y = endY;
            this.startTextValueAnimation();
            return;
        }
        const startTime = Date.now();
        if (this.appearTicker) {
            this.app.ticker.remove(this.appearTicker);
        }
        this.appearTicker = (ticker: PIXI.Ticker) => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / this.appearAnimationDuration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            this.contentContainer.y = startY + (endY - startY) * easeOut;
            if (progress >= 1) {
                this.contentContainer.y = endY;
                if (this.appearTicker) {
                    this.app.ticker.remove(this.appearTicker);
                    this.appearTicker = null;
                }
                this.startTextValueAnimation();
            }
        };
        this.app.ticker.add(this.appearTicker);
    }

    public spawnSecondNotification(): void {
        if (this.hasSpawnedSecondNotification || this.notificationSlots.length < 2) return;
        const slot0 = this.notificationSlots[0];
        const slot1 = this.notificationSlots[1];
        const rowHeight = this.notificationContainerHeight + this.notificationGapY;
        const startY = this.notificationContainerSpawnY;
        const endY0 = startY + rowHeight;
        slot1.container.visible = true;
        slot1.container.x = this.notificationContainerSpawnX;
        slot1.container.y = startY;
        slot1.container.scale.set(0);
        slot0.container.x = this.notificationContainerSpawnX;
        slot0.container.y = startY;
        const startTime = Date.now();
        const duration = this.notificationSpawnAnimationDuration;
        if (this.notificationSpawnTicker) {
            this.app.ticker.remove(this.notificationSpawnTicker);
        }
        this.notificationSpawnTicker = (ticker: PIXI.Ticker) => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            slot1.container.scale.set(easeOut);
            slot0.container.y = startY + (endY0 - startY) * easeOut;
            if (progress >= 1) {
                if (this.notificationSpawnTicker) {
                    this.app.ticker.remove(this.notificationSpawnTicker);
                    this.notificationSpawnTicker = null;
                }
                this.hasSpawnedSecondNotification = true;
                slot0.container.y = endY0;
                slot1.container.scale.set(1);
            }
        };
        this.app.ticker.add(this.notificationSpawnTicker);
    }

    public spawnThirdNotification(): void {
        if (this.hasSpawnedThirdNotification || this.notificationSlots.length < 3 || !this.hasSpawnedSecondNotification) return;
        this.audioManager?.playNotifSound?.();
        const slot0 = this.notificationSlots[0];
        const slot1 = this.notificationSlots[1];
        const slot2 = this.notificationSlots[2];
        const rowHeight = this.notificationContainerHeight + this.notificationGapY;
        const startY = this.notificationContainerSpawnY;
        const endY0 = startY + 2 * rowHeight;
        const endY1 = startY + rowHeight;
        slot2.container.visible = true;
        slot2.container.x = this.notificationContainerSpawnX;
        slot2.container.y = startY;
        slot2.container.scale.set(0);
        slot0.container.x = this.notificationContainerSpawnX;
        slot1.container.x = this.notificationContainerSpawnX;
        const startY0 = startY + rowHeight;
        const startY1 = startY;
        const startTime = Date.now();
        const duration = this.notificationSpawnAnimationDuration;
        if (this.notificationSpawnTicker) {
            this.app.ticker.remove(this.notificationSpawnTicker);
        }
        this.notificationSpawnTicker = (ticker: PIXI.Ticker) => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            slot2.container.scale.set(easeOut);
            slot0.container.y = startY0 + (endY0 - startY0) * easeOut;
            slot1.container.y = startY1 + (endY1 - startY1) * easeOut;
            if (progress >= 1) {
                if (this.notificationSpawnTicker) {
                    this.app.ticker.remove(this.notificationSpawnTicker);
                    this.notificationSpawnTicker = null;
                }
                this.hasSpawnedThirdNotification = true;
                slot0.container.y = endY0;
                slot1.container.y = endY1;
                slot2.container.scale.set(1);
            }
        };
        this.app.ticker.add(this.notificationSpawnTicker);
    }

    public spawnFourthNotification(): void {
        if (this.hasSpawnedFourthNotification || this.notificationSlots.length < 4 || !this.hasSpawnedThirdNotification) return;
        this.audioManager?.playNotifSound?.();
        const rowHeight = this.notificationContainerHeight + this.notificationGapY;
        const startY = this.notificationContainerSpawnY;
        const slots = this.notificationSlots;
        const slot3 = slots[3];
        slot3.container.visible = true;
        slot3.container.x = this.notificationContainerSpawnX;
        slot3.container.y = startY;
        slot3.container.scale.set(0);
        for (let j = 0; j < 3; j++) {
            slots[j].container.x = this.notificationContainerSpawnX;
        }
        const startTime = Date.now();
        const duration = this.notificationSpawnAnimationDuration;
        if (this.notificationSpawnTicker) {
            this.app.ticker.remove(this.notificationSpawnTicker);
        }
        this.notificationSpawnTicker = (ticker: PIXI.Ticker) => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            slot3.container.scale.set(easeOut);
            for (let j = 0; j < 3; j++) {
                const startYj = startY + (3 - 1 - j) * rowHeight;
                const endYj = startY + (4 - 1 - j) * rowHeight;
                slots[j].container.y = startYj + (endYj - startYj) * easeOut;
            }
            if (progress >= 1) {
                if (this.notificationSpawnTicker) {
                    this.app.ticker.remove(this.notificationSpawnTicker);
                    this.notificationSpawnTicker = null;
                }
                this.hasSpawnedFourthNotification = true;
                for (let j = 0; j < 3; j++) {
                    slots[j].container.y = startY + (4 - 1 - j) * rowHeight;
                }
                slot3.container.scale.set(1);
            }
        };
        this.app.ticker.add(this.notificationSpawnTicker);
    }

    public spawnFifthNotification(): void {
        if (this.hasSpawnedFifthNotification || this.notificationSlots.length < 5 || !this.hasSpawnedFourthNotification) return;
        this.audioManager?.playNotifSound?.();
        const rowHeight = this.notificationContainerHeight + this.notificationGapY;
        const startY = this.notificationContainerSpawnY;
        const slots = this.notificationSlots;
        const slot4 = slots[4];
        slot4.container.visible = true;
        slot4.container.x = this.notificationContainerSpawnX;
        slot4.container.y = startY;
        slot4.container.scale.set(0);
        for (let j = 0; j < 4; j++) {
            slots[j].container.x = this.notificationContainerSpawnX;
        }
        const startTime = Date.now();
        const duration = this.notificationSpawnAnimationDuration;
        if (this.notificationSpawnTicker) {
            this.app.ticker.remove(this.notificationSpawnTicker);
        }
        this.notificationSpawnTicker = (ticker: PIXI.Ticker) => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            slot4.container.scale.set(easeOut);
            for (let j = 0; j < 4; j++) {
                const startYj = startY + (4 - 1 - j) * rowHeight;
                const endYj = startY + (5 - 1 - j) * rowHeight;
                slots[j].container.y = startYj + (endYj - startYj) * easeOut;
            }
            if (progress >= 1) {
                if (this.notificationSpawnTicker) {
                    this.app.ticker.remove(this.notificationSpawnTicker);
                    this.notificationSpawnTicker = null;
                }
                this.hasSpawnedFifthNotification = true;
                for (let j = 0; j < 4; j++) {
                    slots[j].container.y = startY + (5 - 1 - j) * rowHeight;
                }
                slot4.container.scale.set(1);
            }
        };
        this.app.ticker.add(this.notificationSpawnTicker);
    }

    private startTextValueAnimation(): void {
        if (!this.textComponent) return;
        const startValue = 0;
        const startTime = Date.now();
        if (this.textAnimationTicker) {
            this.app.ticker.remove(this.textAnimationTicker);
        }
        this.textAnimationTicker = (ticker: PIXI.Ticker) => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / this.textAnimationDuration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const value = startValue + (this.textAnimationEndValue - startValue) * easeOut;
            this.textComponent!.text = this.formatCurrency(value);
            if (progress >= 1) {
                this.textComponent!.text = this.formatCurrency(this.textAnimationEndValue);
                if (this.textAnimationTicker) {
                    this.app.ticker.remove(this.textAnimationTicker);
                    this.textAnimationTicker = null;
                }
            }
        };
        this.app.ticker.add(this.textAnimationTicker);
    }

    public show(): void {}

    public hide(): void {}

    public isPanelDisabled(): boolean {
        return this.isDisabled;
    }

    public updateTextStyle(): void {}
}
