import * as PIXI from 'pixi.js';
import envImage from 'assets/world/Env.jpg';
import secretImage from 'assets/world/secret.png';
import lukBodyImage from 'assets/world/luk body.png';
import lukGoldBodyImage from 'assets/world/luk gold body.png';
import lukGoldFullImage from 'assets/world/luk gold full;.png';
import barikImage from 'assets/world/Barik.png';
import carTaxiImage from 'assets/world/cars/car taxi.png';
import carIcecreamImage from 'assets/world/cars/Car icecream.png';
import carFireImage from 'assets/world/cars/Car fire.png';
import carGreenImage from 'assets/world/cars/car green.png';
import carPolicImage from 'assets/world/cars/car polic.png';
// Import hatch_anim frames
import hatchAnim1 from 'assets/world/hatch_anim/Elements And Transitions 36.mov Comp 1_00275.webp';
import hatchAnim2 from 'assets/world/hatch_anim/Elements And Transitions 36.mov Comp 1_00277.webp';
import hatchAnim3 from 'assets/world/hatch_anim/Elements And Transitions 36.mov Comp 1_00279.webp';
import hatchAnim4 from 'assets/world/hatch_anim/Elements And Transitions 36.mov Comp 1_00281.webp';
import hatchAnim5 from 'assets/world/hatch_anim/Elements And Transitions 36.mov Comp 1_00295.webp';
import hatchAnim6 from 'assets/world/hatch_anim/Elements And Transitions 36.mov Comp 1_00298.webp';
import lentImage from 'assets/world/strips_anim/lent.png';
import stolbImage from 'assets/world/strips_anim/stolb.png';

export class RoadPoint {
    public x: number = 0;
    public y: number = 0;

    constructor(x: number = 0, y: number = 0) {
        this.x = x;
        this.y = y;
    }
}

export class Car {
    public sprite: PIXI.Sprite;
    public roadPointIndex: number;
    public speed: number;
    private tickerCallback: (() => void) | null = null;
    private app: PIXI.Application;
    public stopY: number | null = null; // Y position to stop at (if Barik is active)
    private startY: number;
    private endY: number;
    private startTime: number = 0;
    private isStopped: boolean = false;
    public spawnTime: number; // Timestamp when car was spawned

    constructor(texture: PIXI.Texture, roadPointIndex: number, speed: number, x: number, startY: number, endY: number, app: PIXI.Application, onComplete: () => void, stopY?: number) {
        this.roadPointIndex = roadPointIndex;
        this.speed = speed;
        this.app = app;
        this.stopY = stopY !== undefined ? stopY : null;
        this.startY = startY;
        this.endY = endY;
        this.spawnTime = Date.now(); // Record spawn time
        
        this.sprite = new PIXI.Sprite(texture);
        this.sprite.anchor.set(0.5, 0.5);
        this.sprite.x = x;
        this.sprite.y = startY;
        
        // Determine actual end position (stop before road point if Barik is active)
        const actualEndY = this.stopY !== null ? this.stopY : endY;
        
        // Animate car moving down
        this.startTime = Date.now();
        const distance = actualEndY - startY;
        const durationMs = Math.abs(distance / speed); // Duration based on distance and speed
        
        this.tickerCallback = () => {
            if (this.isStopped) {
                return; // Car is stopped, don't move
            }
            
            const elapsed = Date.now() - this.startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            
            // Linear movement
            const currentY = startY + (distance * progress);
            this.sprite.y = currentY;
            
            // When Barik is active: stop at stop line and stay visible (don't despawn)
            if (this.stopY !== null && currentY >= this.stopY) {
                this.isStopped = true;
                this.sprite.y = this.stopY;
                if (this.tickerCallback) {
                    this.app.ticker.remove(this.tickerCallback);
                    this.tickerCallback = null;
                }
                // Don't call onComplete - car stays on screen
                return;
            }
            
            // When animation completes (reached end), call onComplete (car despawns)
            if (progress >= 1) {
                this.sprite.y = actualEndY; // Ensure exact final position
                if (this.tickerCallback) {
                    this.app.ticker.remove(this.tickerCallback);
                    this.tickerCallback = null;
                }
                onComplete();
            }
        };
        
        this.app.ticker.add(this.tickerCallback);
    }

    /**
     * Stop the car at a position and keep it on screen (e.g. when Barik is placed and car already passed stop line)
     */
    public stopAtPosition(y: number): void {
        this.isStopped = true;
        this.stopY = y;
        this.sprite.y = y;
        if (this.tickerCallback) {
            this.app.ticker.remove(this.tickerCallback);
            this.tickerCallback = null;
        }
    }

    public destroy(): void {
        if (this.tickerCallback) {
            this.app.ticker.remove(this.tickerCallback);
            this.tickerCallback = null;
        }
        if (this.sprite && this.sprite.parent) {
            this.sprite.parent.removeChild(this.sprite);
        }
    }
}

export class Hatch {
    public textContent: string = '';
    public scale: number = 1.0;
    public textScale: number = 1.0;
    public textColor: number = 0x000000;
    public textOutlineWidth: number = 0;
    public textOutlineColor: number = 0xffffff;
    public container: PIXI.Container;
    public sprite: PIXI.Sprite;
    public text: PIXI.Text;
    public animationSprite: PIXI.Sprite | null = null; // Animation sprite for 6th hatch
    private animationTextures: PIXI.Texture[] = []; // Animation frames
    private animationFrameIndex: number = 0;
    private animationTicker: (() => void) | null = null;
    private app: PIXI.Application | null = null;
    private animationSpeed: number = 0.15; // Animation speed (frames per tick)

    constructor(texture: PIXI.Texture, textContent: string = '', scale: number = 1.0, textScale: number = 1.0, textColor: number = 0x000000, textOutlineWidth: number = 0, textOutlineColor: number = 0xffffff) {
        this.textContent = textContent;
        this.scale = scale;
        this.textScale = textScale;
        this.textColor = textColor;
        this.textOutlineWidth = textOutlineWidth;
        this.textOutlineColor = textOutlineColor;
        
        // Create container for hatch
        this.container = new PIXI.Container();
        
        // Create sprite from texture
        this.sprite = new PIXI.Sprite(texture);
        this.sprite.anchor.set(0.5, 0.5);
        this.container.addChild(this.sprite);
        
        // Create text style with outline
        const textStyle = new PIXI.TextStyle({
            fontFamily: 'Arial',
            fontSize: 24,
            fill: textColor,
            align: 'center',
            stroke: textOutlineColor,
            strokeThickness: textOutlineWidth
        } as any);

        // Create text with style
        this.text = new PIXI.Text(textContent, textStyle);
        this.text.anchor.set(0.5, 0.5);
        this.text.scale.set(textScale);
        this.container.addChild(this.text);
    }

    public setTextContent(content: string): void {
        this.textContent = content;
        this.text.text = content;
    }

    public setScale(scale: number): void {
        this.scale = scale;
        // Note: Scale is applied by World.updateHatches() along with environment scale
    }

    public setTextScale(scale: number): void {
        this.textScale = scale;
        this.text.scale.set(scale);
    }

    public setTextColor(color: number): void {
        this.textColor = color;
        if (this.text.style) {
            (this.text.style as any).fill = color;
        }
    }

    public setTextOutline(width: number, color: number): void {
        this.textOutlineWidth = width;
        this.textOutlineColor = color;
        if (this.text.style) {
            (this.text.style as any).stroke = color;
            (this.text.style as any).strokeThickness = width;
        }
    }

    public setTexture(texture: PIXI.Texture): void {
        this.sprite.texture = texture;
    }

    /**
     * Animate sprite transition by scaling down on x-axis, switching texture, then scaling back up
     * When animation starts, the text is scaled down on x-axis in sync and then removed.
     * @param newTexture - The new texture to switch to
     * @param app - PIXI Application for ticker access
     * @param duration - Animation duration in milliseconds (default: 300ms)
     */
    public animateTextureTransition(newTexture: PIXI.Texture, app: PIXI.Application, duration: number = 300): void {
        const originalScaleX = this.sprite.scale.x;
        const originalTextScaleX = this.text.scale.x;
        const halfDuration = duration / 2;
        let startTime = Date.now();
        let phase: 'scaleDown' | 'scaleUp' = 'scaleDown';

        const tickerCallback = () => {
            const elapsed = Date.now() - startTime;
            
            if (phase === 'scaleDown') {
                // Scale down phase
                const progress = Math.min(elapsed / halfDuration, 1);
                const currentScaleX = originalScaleX * (1 - progress);
                this.sprite.scale.x = currentScaleX;
                
                // Animate text scaling down on x-axis in sync with hatch, then remove it
                this.text.scale.x = originalTextScaleX * (1 - progress);
                if (progress >= 1) {
                    if (this.text.parent) {
                        this.text.parent.removeChild(this.text);
                    }
                }
                
                // When scale down completes, switch texture and start scale up
                if (progress >= 1) {
                    this.sprite.texture = newTexture;
                    phase = 'scaleUp';
                    startTime = Date.now();
                }
            } else {
                // Scale up phase
                const progress = Math.min(elapsed / halfDuration, 1);
                const currentScaleX = originalScaleX * progress;
                this.sprite.scale.x = currentScaleX;
                
                // When scale up completes, remove ticker
                if (progress >= 1) {
                    this.sprite.scale.x = originalScaleX; // Ensure exact original scale
                    app.ticker.remove(tickerCallback);
                }
            }
        };

        app.ticker.add(tickerCallback);
    }

    /**
     * Set up animation for the hatch (used for 6th hatch)
     * @param textures - Array of animation frame textures
     * @param app - PIXI Application for ticker access
     * @param scale - Scale for the animation sprite
     */
    public setupAnimation(textures: PIXI.Texture[], app: PIXI.Application, scale: number = 1.0): void {
        this.animationTextures = textures;
        this.app = app;
        
        if (textures.length === 0) return;
        
        // Create animation sprite
        this.animationSprite = new PIXI.Sprite(textures[0]);
        this.animationSprite.anchor.set(0.5, 0.5);
        this.animationSprite.visible = true;
        this.animationSprite.scale.set(scale);
        // Add animation sprite after the hatch sprite but before the text
        // This ensures it's visible on top of the hatch sprite
        this.container.addChildAt(this.animationSprite, 1);
        
        // Start animation
        this.startAnimation();
    }

    /**
     * Start playing the animation
     */
    private startAnimation(): void {
        if (!this.animationSprite || this.animationTextures.length === 0 || !this.app) return;
        
        let frameCounter = 0;
        
        this.animationTicker = () => {
            frameCounter += this.animationSpeed;
            this.animationFrameIndex = Math.floor(frameCounter) % this.animationTextures.length;
            this.animationSprite!.texture = this.animationTextures[this.animationFrameIndex];
        };
        
        this.app.ticker.add(this.animationTicker);
    }

    /**
     * Stop and remove the animation
     */
    public removeAnimation(): void {
        if (this.animationTicker && this.app) {
            this.app.ticker.remove(this.animationTicker);
            this.animationTicker = null;
        }
        
        if (this.animationSprite) {
            if (this.animationSprite.parent) {
                this.animationSprite.parent.removeChild(this.animationSprite);
            }
            this.animationSprite = null;
        }
        
        this.animationTextures = [];
        this.animationFrameIndex = 0;
    }

    /**
     * Update animation sprite scale to match hatch scale
     */
    public updateAnimationScale(scale: number): void {
        if (this.animationSprite) {
            this.animationSprite.scale.set(scale);
        }
    }
}

export class World {
    private container: PIXI.Container;
    private envSprite: PIXI.Sprite;
    private app: PIXI.Application;
    private screenWidth: number;
    private screenHeight: number;
    
    // Road points (relative to environment texture, in original texture coordinates)
    public roadPoints: RoadPoint[] = [
        new RoadPoint(355, 420),
        new RoadPoint(495, 420),
        new RoadPoint(637, 420),
        new RoadPoint(779, 420),
        new RoadPoint(923, 420),
        new RoadPoint(1062, 420),
        new RoadPoint(1199, 420)
    ];
    
    // Start and end points (relative to environment texture, in original texture coordinates)
    public startPoint: RoadPoint = new RoadPoint(210, 420);
    public endPoint: RoadPoint   = new RoadPoint(1320, 420);
    
    // Secret sprite control (relative to environment texture, in original texture coordinates)
    public secretX: number = 1460;
    public secretY: number = 390;
    public secretWidth: number = 120; // Width in texture coordinates
    public secretHeight: number = 120; // Height in texture coordinates
    
    // Debug flag
    public debugMode: boolean = false;
    
    /** When true, draw debug color overlay on all tracked containers (main container and strips container) */
    public debugContainersColor: boolean = false;
    
    // Debug circles for road points (red)
    private debugCircles: PIXI.Graphics[] = [];
    
    // Debug circles for start and end points (green)
    private startDebugCircle: PIXI.Graphics | null = null;
    private endDebugCircle: PIXI.Graphics | null = null;
    
    // Secret sprite
    private secretSprite: PIXI.Sprite | null = null;
    
    // Gold full texture for activated hatches
    private lukGoldFullTexture: PIXI.Texture | null = null;
    
    // Barik texture
    private barikTexture: PIXI.Texture | null = null;
    
    // Barik final Y positions (relative to environment texture, in original texture coordinates)
    // One for each road point (7 values)
    public barikFinalYPositions: number[] = [300, 300, 300, 300, 300, 300, 300];
    
    // Barik animation duration
    public barikAnimationDuration: number = 500; // Duration in milliseconds
    
    // Barik scale (multiplied with environment scale)
    public barikScale: number = 0.4;
    
    // Car textures
    private carTextures: PIXI.Texture[] = [];
    
    // Car control fields
    public carScale: number = 0.8; // Scale for cars (relative to environment)
    public carSpeed: number = 1.5; // Visual speed in screen pixels per millisecond (constant across screen sizes)
    public carSpawnDelayMin: number = 1000; // Minimum delay before respawning (milliseconds)
    public carSpawnDelayMax: number = 3000; // Maximum delay before respawning (milliseconds)
    /** Distance in texture coordinates that the car stops above the road point when Barik is active (larger = stop line higher) */
    public carStopOffsetFromBarik: number = 200;
    
    // Car management (one spawner per road point)
    private carSpawners: Array<{
        roadPointIndex: number;
        currentCar: Car | null;
        spawnTimeout: number | null;
    }> = [];
    
    // Track active Barik sprites per road point
    private activeBariks: Map<number, PIXI.Sprite> = new Map();
    
    // Player movement restriction monitoring
    private playerMovementCheckTicker: (() => void) | null = null;
    
    // Track road point player is moving to (to prevent car spawning)
    private playerTargetRoadPointIndex: number | null = null;
    
    // Strips container (2 lent + 2 stolb sprites); lent2 and stolb2 are in stripsForegroundContainer so they can render on top of the player
    private stripsContainer: PIXI.Container | null = null;
    private stripsForegroundContainer: PIXI.Container | null = null;
    private stripSprites: PIXI.Sprite[] = [];

    /** Scale of the whole strips container (e.g. 0.5 = half size) */
    public stripsContainerScale: number = 0.5;
    /** Position of the strips container (same space as world container) */
    public stripsContainerX: number = 510;
    public stripsContainerY: number = 0;
    /** Lent 1: position, scale, anchor (0–1), rotation (degrees) */
    public lent1X: number = 0;
    public lent1Y: number = -150;
    public lent1Scale: number = 1;
    public lent1AnchorX: number = 0.5;
    public lent1AnchorY: number = 0.1;
    public lent1Rotation: number = 0; // degrees
    public lent1ZIndex: number = 3;
    /** Lent 2 */
    public lent2X: number = 0;
    public lent2Y: number = 50;
    public lent2Scale: number = 1;
    public lent2AnchorX: number = 0.5;
    public lent2AnchorY: number = 0.1;
    public lent2Rotation: number = 180; // degrees
    public lent2ZIndex: number = 2;
    /** Stolb 1 */
    public stolb1X: number = 0;
    public stolb1Y: number = -100;
    public stolb1Scale: number = 1;
    public stolb1AnchorX: number = 0.5;
    public stolb1AnchorY: number = 0.5;
    public stolb1ZIndex: number = 1;
    /** Stolb 2 */
    public stolb2X: number = 0;
    public stolb2Y: number = 100;
    public stolb2Scale: number = 1;
    public stolb2AnchorX: number = 0.5;
    public stolb2AnchorY: number = 0.5;
    public stolb2ZIndex: number = 4;

    /** Margin added to player x when checking strips trigger: animation when (playerX + margin) > stripsX */
    public stripsTriggerMargin: number = 20;
    /** Strips animation: step1 duration (rotate to -90°), step2 duration (rotate back with bounce), overshoot 0–1 */
    public stripsStep1DurationMs: number = 400;
    public stripsStep2DurationMs: number = 500;
    public stripsPendulumOvershoot: number = 0.12;
    
    // Strips animation state (private)
    private stripsAnimationTicker: (() => void) | null = null;
    private stripsAnimationStartTime: number = 0;
    private stripsAnimationPhase: 'step1' | 'step2' = 'step1';
    private stripsLent1RestDeg: number = 0;
    private stripsLent2RestDeg: number = 180;
    private stripsAnimationTriggeredByPlayer: boolean = false;
    
    // Debug graphics for container bounds (when debugContainersColor is on)
    private debugContainerGraphics: Map<PIXI.Container, PIXI.Graphics> = new Map();
    
    // Hatches (one for each road point)
    public hatches: Hatch[] = [];
    public hatchTextContents: string[] = ['56€', '106€', '506€', '1006€', '1606€', 'BONUS', '2006€']; // Text content for each hatch
    public hatchScale: number = 0.6; // Scale for all hatches
    public hatchAnimationScale: number = 4.0; // Scale for 6th hatch animation (relative to hatch scale)
    
    // Text properties for hatches
    public hatchTextScale: number = 1.8; // Text scale for all hatches
    public hatchTextColor: number = 0xffffff; // Text color for all hatches
    public hatchTextOutlineWidth: number = 2; // Text outline width for all hatches
    public hatchTextOutlineColor: number = 0x000000; // Text outline color for all hatches

    constructor(app: PIXI.Application, screenWidth: number, screenHeight: number) {
        this.app = app;
        this.screenWidth = screenWidth;
        this.screenHeight = screenHeight;
        this.container = new PIXI.Container();
        
        // Add container to stage (should be at the bottom layer)
        this.app.stage.addChildAt(this.container, 0);
    }

    public init(): Promise<void> {
        // Load textures using imported images
        return Promise.all([
            PIXI.Assets.load(envImage),
            PIXI.Assets.load(secretImage),
            PIXI.Assets.load(lukBodyImage),
            PIXI.Assets.load(lukGoldBodyImage),
            PIXI.Assets.load(lukGoldFullImage),
            PIXI.Assets.load(barikImage),
            PIXI.Assets.load(carTaxiImage),
            PIXI.Assets.load(carIcecreamImage),
            PIXI.Assets.load(carFireImage),
            PIXI.Assets.load(carGreenImage),
            PIXI.Assets.load(carPolicImage),
            // Load hatch animation frames
            PIXI.Assets.load(hatchAnim1),
            PIXI.Assets.load(hatchAnim2),
            PIXI.Assets.load(hatchAnim3),
            PIXI.Assets.load(hatchAnim4),
            PIXI.Assets.load(hatchAnim5),
            PIXI.Assets.load(hatchAnim6),
            PIXI.Assets.load(lentImage),
            PIXI.Assets.load(stolbImage)
        ]).then(([envTexture, secretTexture, lukBodyTexture, lukGoldBodyTexture, lukGoldFullTexture, barikTexture, carTaxiTexture, carIcecreamTexture, carFireTexture, carGreenTexture, carPolicTexture, hatchAnim1Tex, hatchAnim2Tex, hatchAnim3Tex, hatchAnim4Tex, hatchAnim5Tex, hatchAnim6Tex, lentTexture, stolbTexture]) => {
            // Store gold full texture for later use
            this.lukGoldFullTexture = lukGoldFullTexture;
            
            // Store Barik texture for later use
            this.barikTexture = barikTexture;
            
            // Store car textures
            this.carTextures = [
                carTaxiTexture,
                carIcecreamTexture,
                carFireTexture,
                carGreenTexture,
                carPolicTexture
            ];
            
            // Create environment sprite
            this.envSprite = new PIXI.Sprite(envTexture);
            this.envSprite.anchor.set(0.5, 0.5);
            this.envSprite.sortableChildren = true; // Enable z-index sorting for children
            
            // Add sprite to container
            this.container.addChild(this.envSprite);

            // Create secret sprite
            this.secretSprite = new PIXI.Sprite(secretTexture);
            this.secretSprite.anchor.set(0.5, 0.5);
            this.container.addChild(this.secretSprite);

            // Create hatches
            this.createHatches(lukBodyTexture, lukGoldBodyTexture);

            // Set up animation for 6th hatch (index 5)
            const hatchAnimTextures = [hatchAnim1Tex, hatchAnim2Tex, hatchAnim3Tex, hatchAnim4Tex, hatchAnim5Tex, hatchAnim6Tex];
            if (this.hatches[5]) {
                // Calculate animation scale: hatch scale * animation scale multiplier
                const animationScale = this.hatchScale * this.hatchAnimationScale;
                this.hatches[5].setupAnimation(hatchAnimTextures, this.app, animationScale);
            }

            // Initialize car spawners for each road point
            this.initializeCarSpawners();

            // Create debug circles
            this.createDebugCircles();

            // Create strips container with 2 lent + 2 stolb sprites
            this.createStripsContainer(lentTexture, stolbTexture);

            // Apply debug container color if enabled
            this.updateDebugContainersColor();

            // Initial positioning and scaling
            this.updateLayout();
        });
    }

    private createStripsContainer(lentTexture: PIXI.Texture, stolbTexture: PIXI.Texture): void {
        this.stripsContainer = new PIXI.Container();
        this.stripsContainer.sortableChildren = true;
        this.stripsForegroundContainer = new PIXI.Container();
        this.stripsForegroundContainer.sortableChildren = true;
        this.stripSprites = [];

        const lent1 = new PIXI.Sprite(lentTexture);
        this.stripsContainer.addChild(lent1);
        this.stripSprites.push(lent1);

        const lent2 = new PIXI.Sprite(lentTexture);
        this.stripsForegroundContainer.addChild(lent2);
        this.stripSprites.push(lent2);

        const stolb1 = new PIXI.Sprite(stolbTexture);
        this.stripsContainer.addChild(stolb1);
        this.stripSprites.push(stolb1);

        const stolb2 = new PIXI.Sprite(stolbTexture);
        this.stripsForegroundContainer.addChild(stolb2);
        this.stripSprites.push(stolb2);

        this.container.addChild(this.stripsContainer);
        this.applyStripsLayout();
    }

    /** Applies stripsContainerScale, position, and each strip sprite position, scale, and anchor from public fields. Position and scale are multiplied by environment scale. */
    private applyStripsLayout(): void {
        if (!this.stripsContainer || !this.stripsForegroundContainer || this.stripSprites.length < 4) return;
        const envScale = this.getEnvironmentScale();
        const stripsX = this.stripsContainerX * envScale;
        const stripsY = this.stripsContainerY * envScale;
        const stripsScale = this.stripsContainerScale * envScale;
        this.stripsContainer.position.set(stripsX, stripsY);
        this.stripsContainer.scale.set(stripsScale);
        this.stripsForegroundContainer.position.set(stripsX, stripsY);
        this.stripsForegroundContainer.scale.set(stripsScale);
        const [lent1, lent2, stolb1, stolb2] = this.stripSprites;
        lent1.position.set(this.lent1X, this.lent1Y);
        lent1.scale.set(this.lent1Scale);
        lent1.anchor.set(this.lent1AnchorX, this.lent1AnchorY);
        if (this.stripsAnimationTicker === null) {
            lent1.rotation = (this.lent1Rotation * Math.PI) / 180;
        }
        lent1.zIndex = this.lent1ZIndex;
        lent2.position.set(this.lent2X, this.lent2Y);
        lent2.scale.set(this.lent2Scale);
        lent2.anchor.set(this.lent2AnchorX, this.lent2AnchorY);
        if (this.stripsAnimationTicker === null) {
            lent2.rotation = (this.lent2Rotation * Math.PI) / 180;
        }
        lent2.zIndex = this.lent2ZIndex;
        stolb1.position.set(this.stolb1X, this.stolb1Y);
        stolb1.scale.set(this.stolb1Scale);
        stolb1.anchor.set(this.stolb1AnchorX, this.stolb1AnchorY);
        stolb1.zIndex = this.stolb1ZIndex;
        stolb2.position.set(this.stolb2X, this.stolb2Y);
        stolb2.scale.set(this.stolb2Scale);
        stolb2.anchor.set(this.stolb2AnchorX, this.stolb2AnchorY);
        stolb2.zIndex = this.stolb2ZIndex;
    }

    /**
     * Plays the strips animation: step1 both lents rotate to -90°, step2 both rotate to 0° with pendulum bounce.
     * Safe to call again while running (restarts).
     */
    public playStripsAnimation(): void {
        if (!this.stripsContainer || this.stripSprites.length < 4) return;
        if (this.stripsAnimationTicker) {
            this.app.ticker.remove(this.stripsAnimationTicker);
            this.stripsAnimationTicker = null;
        }
        this.stripsLent1RestDeg = this.lent1Rotation;
        this.stripsLent2RestDeg = this.lent2Rotation;
        this.stripsAnimationPhase = 'step1';
        this.stripsAnimationStartTime = Date.now();
        const [lent1, lent2] = this.stripSprites;
        const toRad = (deg: number) => (deg * Math.PI) / 180;
        const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
        const step1Dur = this.stripsStep1DurationMs;
        const step2Dur = this.stripsStep2DurationMs;
        const overshoot = 1 + this.stripsPendulumOvershoot;

        this.stripsAnimationTicker = () => {
            const elapsed = Date.now() - this.stripsAnimationStartTime;
            if (this.stripsAnimationPhase === 'step1') {
                const progress = Math.min(elapsed / step1Dur, 1);
                const eased = easeInOut(progress);
                const lent1Deg = this.stripsLent1RestDeg + (-90 - this.stripsLent1RestDeg) * eased;
                const lent2Deg = this.stripsLent2RestDeg + (-90 - this.stripsLent2RestDeg) * eased;
                lent1.rotation = toRad(lent1Deg);
                lent2.rotation = toRad(lent2Deg);
                if (progress >= 1) {
                    this.stripsAnimationPhase = 'step2';
                    this.stripsAnimationStartTime = Date.now();
                }
            } else {
                const step2Elapsed = Date.now() - this.stripsAnimationStartTime;
                const progress = Math.min(step2Elapsed / step2Dur, 1);
                const overshootEnd = 0.65;
                const f = progress <= overshootEnd
                    ? (progress / overshootEnd) * overshoot
                    : overshoot + (1 - overshoot) * ((progress - overshootEnd) / (1 - overshootEnd));
                // Step 2: both lents go to 0° (from -90°) with pendulum bounce
                const step2TargetDeg = 0;
                const lent1Deg = -90 + (step2TargetDeg - (-90)) * f;
                const lent2Deg = -90 + (step2TargetDeg - (-90)) * f;
                lent1.rotation = toRad(lent1Deg);
                lent2.rotation = toRad(lent2Deg);
                if (progress >= 1) {
                    lent1.rotation = toRad(step2TargetDeg);
                    lent2.rotation = toRad(step2TargetDeg);
                    if (this.stripsAnimationTicker) {
                        this.app.ticker.remove(this.stripsAnimationTicker);
                        this.stripsAnimationTicker = null;
                    }
                }
            }
        };
        this.app.ticker.add(this.stripsAnimationTicker);
    }

    /** Strips container X in the same coordinate space as the world container (for comparison with player x). */
    public getStripsWorldX(): number {
        return this.container.x + (this.stripsContainer?.x ?? 0);
    }

    /** Container with lent2 and stolb2 only; add to camera after the player so they render on top. */
    public getStripsForegroundContainer(): PIXI.Container | null {
        return this.stripsForegroundContainer;
    }

    /** Call each frame when strips foreground is in camera space so it stays aligned with the world. Position and scale are relative to environment scale. */
    public updateStripsForegroundTransform(worldContainerX: number, worldContainerY: number): void {
        if (!this.stripsForegroundContainer) return;
        const envScale = this.getEnvironmentScale();
        const stripsX = this.stripsContainerX * envScale;
        const stripsY = this.stripsContainerY * envScale;
        const stripsScale = this.stripsContainerScale * envScale;
        this.stripsForegroundContainer.position.set(worldContainerX + stripsX, worldContainerY + stripsY);
        this.stripsForegroundContainer.scale.set(stripsScale);
    }

    /** If (player x + margin) has gone past strips x, triggers the strips animation once. Call every frame from game loop. */
    public tryTriggerStripsAnimation(playerWorldX: number): void {
        if (this.stripsAnimationTriggeredByPlayer) return;
        if (playerWorldX + this.stripsTriggerMargin > this.getStripsWorldX()) {
            this.stripsAnimationTriggeredByPlayer = true;
            this.playStripsAnimation();
        }
    }

    private updateDebugContainersColor(): void {
        const containersToDebug: PIXI.Container[] = [this.container];
        if (this.stripsContainer) {
            containersToDebug.push(this.stripsContainer);
        }
        if (this.stripsForegroundContainer) {
            containersToDebug.push(this.stripsForegroundContainer);
        }

        if (this.debugContainersColor) {
            for (const cont of containersToDebug) {
                this.addDebugColorToContainer(cont);
            }
        } else {
            for (const cont of containersToDebug) {
                this.removeDebugColorFromContainer(cont);
            }
        }
    }

    private addDebugColorToContainer(cont: PIXI.Container): void {
        if (this.debugContainerGraphics.has(cont)) return;
        const bounds = cont.getLocalBounds();
        const g = new PIXI.Graphics();
        g.rect(bounds.x, bounds.y, bounds.width, bounds.height);
        g.fill({ color: 0xff00ff, alpha: 0.25 });
        g.zIndex = 10000;
        cont.addChild(g);
        this.debugContainerGraphics.set(cont, g);
    }

    private removeDebugColorFromContainer(cont: PIXI.Container): void {
        const g = this.debugContainerGraphics.get(cont);
        if (g && g.parent) {
            g.parent.removeChild(g);
        }
        this.debugContainerGraphics.delete(cont);
    }

    /** Set whether to show debug color on all containers. Call after init. */
    public setDebugContainersColor(enabled: boolean): void {
        this.debugContainersColor = enabled;
        this.updateDebugContainersColor();
    }

    private initializeCarSpawners(): void {
        // Create a spawner for each road point
        for (let i = 0; i < this.roadPoints.length; i++) {
            this.carSpawners.push({
                roadPointIndex: i,
                currentCar: null,
                spawnTimeout: null
            });
        }
        
        // Start spawning cars for all road points
        for (let i = 0; i < this.carSpawners.length; i++) {
            this.scheduleCarSpawn(i);
        }
    }

    private scheduleCarSpawn(roadPointIndex: number): void {
        const spawner = this.carSpawners[roadPointIndex];
        if (!spawner) return;
        
        // Clear any existing timeout
        if (spawner.spawnTimeout !== null) {
            clearTimeout(spawner.spawnTimeout);
        }
        
        // Calculate random delay
        const delay = this.carSpawnDelayMin + Math.random() * (this.carSpawnDelayMax - this.carSpawnDelayMin);
        
        spawner.spawnTimeout = window.setTimeout(() => {
            this.spawnCarAtRoadPoint(roadPointIndex);
        }, delay);
    }

    private spawnCarAtRoadPoint(roadPointIndex: number, forceSpawnWithBarik: boolean = false): void {
        if (roadPointIndex < 0 || roadPointIndex >= this.roadPoints.length || !this.envSprite || this.carTextures.length === 0) {
            return;
        }

        // Don't spawn cars if player is moving to this road point
        if (this.playerTargetRoadPointIndex === roadPointIndex) {
            // Schedule next spawn check (will check again later)
            this.scheduleCarSpawn(roadPointIndex);
            return;
        }

        // Don't spawn cars if Barik is active at this road point (unless force spawn for "one more car" when Barik placed)
        if (!forceSpawnWithBarik && this.activeBariks.has(roadPointIndex)) {
            // Schedule next spawn check (will check again later)
            this.scheduleCarSpawn(roadPointIndex);
            return;
        }

        const spawner = this.carSpawners[roadPointIndex];
        if (!spawner || spawner.currentCar !== null) {
            // Already has a car, schedule next spawn
            this.scheduleCarSpawn(roadPointIndex);
            return;
        }

        const roadPoint = this.roadPoints[roadPointIndex];
        
        // Get environment texture center offset
        const envCenterX = this.envSprite.texture.width / 2;
        const envCenterY = this.envSprite.texture.height / 2;
        
        // Calculate positions relative to environment sprite (in texture coordinates)
        const relativeX = roadPoint.x - envCenterX;
        
        // Start position: above the environment (in texture coordinates)
        const startRelativeY = -envCenterY - 200;
        
        // End position: below the environment (in texture coordinates)
        const endRelativeY = envCenterY + 200;
        
        // Check if Barik is active - if so, stop car before the road point
        let stopY: number | undefined = undefined;
        if (this.activeBariks.has(roadPointIndex)) {
            const roadPointRelativeY = roadPoint.y - envCenterY;
            stopY = roadPointRelativeY - this.carStopOffsetFromBarik;
        }
        
        // Pick random car texture
        const randomTexture = this.carTextures[Math.floor(Math.random() * this.carTextures.length)];
        
        // Use speed in texture space so visual speed is constant across screen sizes.
        // Car moves in envSprite local coords; visual speed = textureSpeed * envScale.
        // So textureSpeed = carSpeed / envScale gives constant visual speed.
        const envScale = this.getEnvironmentScale();
        const scaledSpeed = this.carSpeed / envScale;
        
        // Create car
        const car = new Car(
            randomTexture,
            roadPointIndex,
            scaledSpeed,
            relativeX,
            startRelativeY,
            endRelativeY,
            this.app,
            () => {
                // Car despawned callback
                spawner.currentCar = null;
                car.destroy();
                // Schedule next spawn with random delay (only if Barik is not active)
                if (!this.activeBariks.has(roadPointIndex)) {
                    this.scheduleCarSpawn(roadPointIndex);
                }
            },
            stopY
        );
        
        // Set car scale
        car.sprite.scale.set(this.carScale);
        
        // Set car z-index (above hatches, below Barik)
        car.sprite.zIndex = 1;
        
        // Add car as child of environment sprite
        this.envSprite.addChild(car.sprite);
        
        // Store reference to current car
        spawner.currentCar = car;
    }

    private createHatches(lukBodyTexture: PIXI.Texture, lukGoldBodyTexture: PIXI.Texture): void {
        // Create 7 hatches, one for each road point
        for (let i = 0; i < 7; i++) {
            // Use gold texture for 6th hatch (index 5), regular texture for others
            const texture = i === 5 ? lukGoldBodyTexture : lukBodyTexture;
            
            const hatch = new Hatch(
                texture,
                this.hatchTextContents[i] || '',
                this.hatchScale,
                this.hatchTextScale,
                this.hatchTextColor,
                this.hatchTextOutlineWidth,
                this.hatchTextOutlineColor
            );
            this.hatches.push(hatch);
            hatch.container.zIndex = 0; // Hatches at bottom
            this.envSprite.addChild(hatch.container); // Add hatches as children of environment sprite
        }
    }

    private createDebugCircles(): void {
        // Create 7 red circles for road points
        for (let i = 0; i < 7; i++) {
            const circle = new PIXI.Graphics();
            circle.circle(0, 0, 10); // 10 pixel radius
            circle.fill(0xff0000); // Red color
            circle.visible = this.debugMode;
            this.debugCircles.push(circle);
            this.container.addChild(circle);
        }
        
        // Create green circle for start point
        this.startDebugCircle = new PIXI.Graphics();
        this.startDebugCircle.circle(0, 0, 10); // 10 pixel radius
        this.startDebugCircle.fill(0x00ff00); // Green color
        this.startDebugCircle.visible = this.debugMode;
        this.container.addChild(this.startDebugCircle);
        
        // Create green circle for end point
        this.endDebugCircle = new PIXI.Graphics();
        this.endDebugCircle.circle(0, 0, 10); // 10 pixel radius
        this.endDebugCircle.fill(0x00ff00); // Green color
        this.endDebugCircle.visible = this.debugMode;
        this.container.addChild(this.endDebugCircle);
    }

    private updateLayout(): void {
        if (!this.envSprite) return;

        // Position sprite at origin (0, 0) relative to world container
        // Since anchor is 0.5, 0.5, this centers the sprite at the origin
        this.envSprite.x = 0;
        this.envSprite.y = 0;

        // Calculate scale to fit screen (cover entire screen)
        const scaleX = this.screenWidth / this.envSprite.texture.width;
        const scaleY = this.screenHeight / this.envSprite.texture.height;
        
        // Use the larger scale to ensure the sprite covers the entire screen
        // Add extra scale to account for camera movement (20% buffer)
        const baseScale = Math.max(scaleX, scaleY);
        const scale = baseScale * 1.2; // 20% larger to prevent blank spaces when camera moves
        
        this.envSprite.scale.set(scale);
        
        // Update secret sprite position and size
        this.updateSecretSprite(scale);
        
        // Update hatches positions
        this.updateHatches(scale);
        
        // Update debug circles positions
        this.updateDebugCircles(scale);

        // Apply strips container and sprite layout from fields
        this.applyStripsLayout();
    }

    private updateHatches(envScale: number): void {
        if (!this.envSprite) return;

        // Get environment texture center offset (since anchor is 0.5, 0.5)
        const envCenterX = this.envSprite.texture.width / 2;
        const envCenterY = this.envSprite.texture.height / 2;

        // Update each hatch position based on road points
        for (let i = 0; i < this.hatches.length && i < this.roadPoints.length; i++) {
            const hatch = this.hatches[i];
            const roadPoint = this.roadPoints[i];
            
            // Convert road point from texture coordinates to relative coordinates
            // Since hatches are now children of envSprite, use relative coordinates directly
            const relativeX = roadPoint.x - envCenterX;
            const relativeY = roadPoint.y - envCenterY;
            
            // Position relative to environment sprite (in texture coordinates)
            hatch.container.x = relativeX;
            hatch.container.y = relativeY;
            
            // Apply hatch scale (envSprite already applies its scale to children)
            hatch.container.scale.set(this.hatchScale);
            
            // Update animation sprite scale for 6th hatch
            if (i === 5 && hatch.animationSprite) {
                // Calculate animation scale: hatch scale * animation scale multiplier
                const animationScale = this.hatchScale * this.hatchAnimationScale;
                hatch.updateAnimationScale(animationScale);
            }
        }
    }

    private updateSecretSprite(envScale: number): void {
        if (!this.envSprite || !this.secretSprite) return;

        // Get environment texture center offset (since anchor is 0.5, 0.5)
        const envCenterX = this.envSprite.texture.width / 2;
        const envCenterY = this.envSprite.texture.height / 2;

        // Convert secret position from texture coordinates to world coordinates
        const relativeX = this.secretX - envCenterX;
        const relativeY = this.secretY - envCenterY;
        
        // Position relative to environment sprite
        this.secretSprite.x = this.envSprite.x + (relativeX * envScale);
        this.secretSprite.y = this.envSprite.y + (relativeY * envScale);
        
        // Calculate scale based on desired width and height in texture coordinates
        const scaleX = (this.secretWidth * envScale) / this.secretSprite.texture.width;
        const scaleY = (this.secretHeight * envScale) / this.secretSprite.texture.height;
        
        // Use uniform scale to maintain aspect ratio, or use different scales if needed
        // For now, use the average to maintain aspect ratio better
        const secretScale = (scaleX + scaleY) / 2;
        this.secretSprite.scale.set(secretScale);
    }

    private updateDebugCircles(envScale: number): void {
        if (!this.envSprite) return;

        // Get environment texture center offset (since anchor is 0.5, 0.5)
        const envCenterX = this.envSprite.texture.width / 2;
        const envCenterY = this.envSprite.texture.height / 2;

        // Update each road point debug circle position (red circles)
        for (let i = 0; i < this.debugCircles.length && i < this.roadPoints.length; i++) {
            const point = this.roadPoints[i];
            const circle = this.debugCircles[i];
            
            // Convert road point from texture coordinates to world coordinates
            // Road points are relative to texture, so we offset from center
            const relativeX = point.x - envCenterX;
            const relativeY = point.y - envCenterY;
            
            // Scale and position relative to environment sprite
            circle.x = this.envSprite.x + (relativeX * envScale);
            circle.y = this.envSprite.y + (relativeY * envScale);
            
            // Scale circle size with environment
            circle.scale.set(envScale);
            
            // Update visibility based on debug mode
            circle.visible = this.debugMode;
        }
        
        // Update start point debug circle (green)
        if (this.startDebugCircle) {
            const relativeX = this.startPoint.x - envCenterX;
            const relativeY = this.startPoint.y - envCenterY;
            this.startDebugCircle.x = this.envSprite.x + (relativeX * envScale);
            this.startDebugCircle.y = this.envSprite.y + (relativeY * envScale);
            this.startDebugCircle.scale.set(envScale);
            this.startDebugCircle.visible = this.debugMode;
        }
        
        // Update end point debug circle (green)
        if (this.endDebugCircle) {
            const relativeX = this.endPoint.x - envCenterX;
            const relativeY = this.endPoint.y - envCenterY;
            this.endDebugCircle.x = this.envSprite.x + (relativeX * envScale);
            this.endDebugCircle.y = this.envSprite.y + (relativeY * envScale);
            this.endDebugCircle.scale.set(envScale);
            this.endDebugCircle.visible = this.debugMode;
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

    public setDebugMode(enabled: boolean): void {
        this.debugMode = enabled;
        // Update all debug circles visibility
        this.debugCircles.forEach(circle => {
            circle.visible = enabled;
        });
        if (this.startDebugCircle) {
            this.startDebugCircle.visible = enabled;
        }
        if (this.endDebugCircle) {
            this.endDebugCircle.visible = enabled;
        }
        // Update positions in case layout needs refresh
        if (this.envSprite) {
            const scaleX = this.screenWidth / this.envSprite.texture.width;
            const scaleY = this.screenHeight / this.envSprite.texture.height;
            const scale = Math.max(scaleX, scaleY);
            this.updateDebugCircles(scale);
        }
    }

    public toggleDebugMode(): void {
        this.setDebugMode(!this.debugMode);
    }

    public getRoadPoint(index: number): RoadPoint | null {
        if (index >= 1 && index <= this.roadPoints.length) {
            return this.roadPoints[index - 1];
        }
        return null;
    }

    public setRoadPoint(index: number, x: number, y: number): void {
        if (index >= 1 && index <= this.roadPoints.length) {
            const point = this.roadPoints[index - 1];
            point.x = x;
            point.y = y;
            
            // Update debug circles if layout is already set
            if (this.envSprite) {
                const scaleX = this.screenWidth / this.envSprite.texture.width;
                const scaleY = this.screenHeight / this.envSprite.texture.height;
                const scale = Math.max(scaleX, scaleY);
                this.updateDebugCircles(scale);
            }
        }
    }

    public getAllRoadPoints(): RoadPoint[] {
        return this.roadPoints;
    }

    public setStartPoint(x: number, y: number): void {
        this.startPoint.x = x;
        this.startPoint.y = y;
        
        // Update debug circle if layout is already set
        if (this.envSprite) {
            const scaleX = this.screenWidth / this.envSprite.texture.width;
            const scaleY = this.screenHeight / this.envSprite.texture.height;
            const scale = Math.max(scaleX, scaleY);
            this.updateDebugCircles(scale);
        }
    }

    public setEndPoint(x: number, y: number): void {
        this.endPoint.x = x;
        this.endPoint.y = y;
        
        // Update debug circle if layout is already set
        if (this.envSprite) {
            const scaleX = this.screenWidth / this.envSprite.texture.width;
            const scaleY = this.screenHeight / this.envSprite.texture.height;
            const scale = Math.max(scaleX, scaleY);
            this.updateDebugCircles(scale);
        }
    }

    public setSecretPosition(x: number, y: number): void {
        this.secretX = x;
        this.secretY = y;
        
        // Update secret sprite if layout is already set
        if (this.envSprite) {
            const scaleX = this.screenWidth / this.envSprite.texture.width;
            const scaleY = this.screenHeight / this.envSprite.texture.height;
            const scale = Math.max(scaleX, scaleY);
            this.updateSecretSprite(scale);
        }
    }

    public setSecretSize(width: number, height: number): void {
        this.secretWidth = width;
        this.secretHeight = height;
        
        // Update secret sprite if layout is already set
        if (this.envSprite) {
            const scaleX = this.screenWidth / this.envSprite.texture.width;
            const scaleY = this.screenHeight / this.envSprite.texture.height;
            const scale = Math.max(scaleX, scaleY);
            this.updateSecretSprite(scale);
        }
    }

    public removeSecret(): void {
        if (!this.secretSprite) return;
        if (this.secretSprite.parent) {
            this.secretSprite.parent.removeChild(this.secretSprite);
        }
        this.secretSprite = null;
    }

    public setHatchTextContent(index: number, content: string): void {
        if (index >= 0 && index < this.hatchTextContents.length) {
            this.hatchTextContents[index] = content;
            if (this.hatches[index]) {
                this.hatches[index].setTextContent(content);
            }
        }
    }

    public setHatchScale(scale: number): void {
        this.hatchScale = scale;
        // Update all hatches scale property
        this.hatches.forEach(hatch => {
            hatch.scale = scale;
        });
        // Update positions and scale if layout is already set
        if (this.envSprite) {
            const scaleX = this.screenWidth / this.envSprite.texture.width;
            const scaleY = this.screenHeight / this.envSprite.texture.height;
            const baseScale = Math.max(scaleX, scaleY);
            const envScale = baseScale * 1.2;
            this.updateHatches(envScale);
        }
    }

    public setHatchTextScale(scale: number): void {
        this.hatchTextScale = scale;
        // Update all hatches text scale
        this.hatches.forEach(hatch => {
            hatch.setTextScale(scale);
        });
    }

    public setHatchTextColor(color: number): void {
        this.hatchTextColor = color;
        // Update all hatches text color
        this.hatches.forEach(hatch => {
            hatch.setTextColor(color);
        });
    }

    public setHatchTextOutline(width: number, color: number): void {
        this.hatchTextOutlineWidth = width;
        this.hatchTextOutlineColor = color;
        // Update all hatches text outline
        this.hatches.forEach(hatch => {
            hatch.setTextOutline(width, color);
        });
    }

    public getHatch(index: number): Hatch | null {
        if (index >= 0 && index < this.hatches.length) {
            return this.hatches[index];
        }
        return null;
    }

    /**
     * Activate a hatch by changing its texture to "luk gold full.png" with animation
     * Called when the player steps on a hatch
     * @param index - The index of the hatch to activate (0-6)
     * @param animationDuration - Duration of the transition animation in milliseconds (default: 300ms)
     */
    public activateHatch(index: number, animationDuration: number = 300): void {
        if (index >= 0 && index < this.hatches.length && this.lukGoldFullTexture) {
            // If it's the 6th hatch (index 5), remove the animation first
            if (index === 5) {
                this.hatches[index].removeAnimation();
            }
            
            this.hatches[index].animateTextureTransition(this.lukGoldFullTexture, this.app, animationDuration);
        }
        
        // Spawn Barik at the road point
        this.spawnBarikAtRoadPoint(index);
    }

    /**
     * Spawn Barik at a road point
     * Barik starts from the top (outside screen) at the road point's x position
     * and animates down to the final Y position
     * @param roadPointIndex - The index of the road point (0-6)
     */
    private spawnBarikAtRoadPoint(roadPointIndex: number): void {
        if (roadPointIndex < 0 || roadPointIndex >= this.roadPoints.length || !this.barikTexture || !this.envSprite) {
            return;
        }

        const roadPoint = this.roadPoints[roadPointIndex];
        
        // Get environment texture center offset (since anchor is 0.5, 0.5)
        const envCenterX = this.envSprite.texture.width / 2;
        const envCenterY = this.envSprite.texture.height / 2;
        
        // Calculate positions relative to environment sprite (in texture coordinates)
        // Since envSprite is at (0, 0) with anchor 0.5, 0.5, we use relative coordinates
        const relativeX = roadPoint.x - envCenterX;
        const finalYTexture = this.barikFinalYPositions[roadPointIndex];
        const relativeY = finalYTexture - envCenterY;
        
        // Start position: above the environment (in texture coordinates)
        // Start 200 pixels above the top of the environment texture
        const startRelativeY = -envCenterY - 200;
        
        // Create Barik sprite
        const barikSprite = new PIXI.Sprite(this.barikTexture);
        barikSprite.anchor.set(0.5, 0.5);
        barikSprite.x = relativeX; // Position relative to environment sprite
        barikSprite.y = startRelativeY; // Start above the environment
        barikSprite.scale.set(this.barikScale); // Scale relative to environment (envSprite already has its scale)
        barikSprite.zIndex = 2; // Barik on top (above cars and hatches)
        this.envSprite.addChild(barikSprite); // Add as child of environment sprite
        
        // Track active Barik for this road point
        this.activeBariks.set(roadPointIndex, barikSprite);
        
        // Stop any existing cars at this road point
        const spawner = this.carSpawners[roadPointIndex];
        if (spawner && spawner.currentCar) {
            // Stop the car before the road point
            const roadPointRelativeY = roadPoint.y - envCenterY;
            const stopY = roadPointRelativeY - this.carStopOffsetFromBarik;
            
            // Update car's stop position (if it hasn't passed yet), or stop it in place (don't destroy)
            if (spawner.currentCar.sprite.y < stopY) {
                // Car hasn't reached stop line yet, update its destination so it stops there
                spawner.currentCar.stopY = stopY;
            } else {
                // Car already passed stop line: stop it at the stop line and keep it visible
                spawner.currentCar.stopAtPosition(stopY);
            }
        }
        
        // Cancel any scheduled car spawns for this road point
        if (spawner && spawner.spawnTimeout !== null) {
            clearTimeout(spawner.spawnTimeout);
            spawner.spawnTimeout = null;
        }
        
        // If there was no car at this road point, spawn one more (it will stop before Barik)
        if (spawner && spawner.currentCar === null) {
            this.spawnCarAtRoadPoint(roadPointIndex, true);
        }
        
        // Animate Barik moving down
        const startTime = Date.now();
        const durationMs = this.barikAnimationDuration;
        const startY = startRelativeY;
        const deltaY = relativeY - startY;
        
        const tickerCallback = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            
            // Use easing function (ease-out for smooth deceleration)
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            
            // Calculate current Y position (relative to environment sprite)
            const currentY = startY + (deltaY * easedProgress);
            barikSprite.y = currentY;
            
            // When animation completes, remove ticker
            if (progress >= 1) {
                barikSprite.y = relativeY; // Ensure exact final position
                this.app.ticker.remove(tickerCallback);
            }
        };
        
        this.app.ticker.add(tickerCallback);
    }

    public getEnvironmentScale(): number {
        if (!this.envSprite) return 1;
        // Return the actual scale applied to the sprite (includes the 1.2 buffer)
        return this.envSprite.scale.x;
    }

    public textureToWorldCoordinates(textureX: number, textureY: number): { x: number; y: number } {
        if (!this.envSprite) {
            return { x: textureX, y: textureY };
        }

        const envScale = this.getEnvironmentScale();
        const envCenterX = this.envSprite.texture.width / 2;
        const envCenterY = this.envSprite.texture.height / 2;

        const relativeX = textureX - envCenterX;
        const relativeY = textureY - envCenterY;

        // Since envSprite is now at (0, 0) relative to world container,
        // we just need to scale the relative coordinates
        return {
            x: this.envSprite.x + (relativeX * envScale),
            y: this.envSprite.y + (relativeY * envScale)
        };
    }

    /**
     * Get world bounds in world coordinates (relative to world container)
     * Returns the bounding box of the environment sprite
     */
    public getWorldBounds(): { minX: number; maxX: number; minY: number; maxY: number; width: number; height: number } {
        if (!this.envSprite) {
            return { minX: 0, maxX: 0, minY: 0, maxY: 0, width: 0, height: 0 };
        }

        const envScale = this.getEnvironmentScale();
        const halfWidth = (this.envSprite.texture.width * envScale) / 2;
        const halfHeight = (this.envSprite.texture.height * envScale) / 2;

        // Since envSprite is centered at (0, 0) with anchor 0.5, 0.5
        return {
            minX: -halfWidth,
            maxX: halfWidth,
            minY: -halfHeight,
            maxY: halfHeight,
            width: halfWidth * 2,
            height: halfHeight * 2
        };
    }

    /**
     * Check if a car exists at a specific road point
     * @param roadPointIndex - The index of the road point to check (0-6)
     * @returns The car if it exists, null otherwise
     */
    public getCarAtRoadPoint(roadPointIndex: number): Car | null {
        if (roadPointIndex < 0 || roadPointIndex >= this.carSpawners.length) {
            return null;
        }
        const spawner = this.carSpawners[roadPointIndex];
        return spawner !== undefined && spawner.currentCar !== null ? spawner.currentCar : null;
    }

    /**
     * Check if player can move to the next road point (no car blocking)
     * @param currentRoadPointIndex - The current road point index (-1 for start, 0-6 for road points)
     * @param playerY - Player's Y position in world coordinates
     * @returns true if player can move, false if blocked by car
     */
    public canPlayerMoveToNextRoadPoint(currentRoadPointIndex: number, playerY: number): boolean {
        // Calculate next road point index
        const nextRoadPointIndex = currentRoadPointIndex + 1;
        
        // Check if next road point is valid
        if (nextRoadPointIndex < 0 || nextRoadPointIndex >= this.roadPoints.length) {
            return true; // Can move (end point or invalid)
        }
        
        // Check if car exists at next road point
        const car = this.getCarAtRoadPoint(nextRoadPointIndex);
        if (!car) {
            return true; // No car, can move
        }
        
        // Convert coordinates for comparison
        if (!this.envSprite) {
            return true;
        }
        
        const envScale = this.getEnvironmentScale();
        
        // Car Y is in texture coordinates relative to envSprite (since it's a child of envSprite)
        // Player Y is in world container coordinates
        // Convert car Y to world coordinates for comparison
        const carWorldY = this.envSprite.y + (car.sprite.y * envScale);
        
        // Player can move if car is below player's Y position
        return carWorldY > playerY;
    }

    /**
     * Start monitoring car positions to enable player movement when cars pass
     * @param playerCallback - Callback to call when movement should be re-enabled
     */
    public startPlayerMovementMonitoring(playerCallback: () => void): void {
        // Stop existing monitoring if any
        this.stopPlayerMovementMonitoring();
        
        this.playerMovementCheckTicker = () => {
            // This will be called by Player to check if movement should be enabled
            // The actual check is done in canPlayerMoveToNextRoadPoint
        };
    }

    /**
     * Stop monitoring car positions
     */
    public stopPlayerMovementMonitoring(): void {
        if (this.playerMovementCheckTicker) {
            this.app.ticker.remove(this.playerMovementCheckTicker);
            this.playerMovementCheckTicker = null;
        }
    }

    /**
     * Notify that player is starting to move to a road point
     * Prevents car spawning on that road point and deletes recently spawned cars
     * @param targetRoadPointIndex - The road point index the player is moving to
     */
    public notifyPlayerMovingToRoadPoint(targetRoadPointIndex: number): void {
        // Set target road point to prevent spawning
        this.playerTargetRoadPointIndex = targetRoadPointIndex;
        
        // Check if there's a car at this road point that was spawned recently (within 0.05 seconds)
        const spawner = this.carSpawners[targetRoadPointIndex];
        if (spawner && spawner.currentCar) {
            const car = spawner.currentCar;
            const timeSinceSpawn = Date.now() - car.spawnTime;
            
            if (timeSinceSpawn < 50) { // 0.05 seconds = 50 milliseconds
                // Delete the recently spawned car
                car.destroy();
                spawner.currentCar = null;
                
                // Cancel any scheduled spawns
                if (spawner.spawnTimeout !== null) {
                    clearTimeout(spawner.spawnTimeout);
                    spawner.spawnTimeout = null;
                }
            }
        }
    }

    /**
     * Clear player target road point (called when player reaches destination)
     */
    public clearPlayerTargetRoadPoint(): void {
        this.playerTargetRoadPointIndex = null;
    }
}