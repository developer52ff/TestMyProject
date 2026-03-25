import * as PIXI from 'pixi.js';

// Import walk_anim_base frames
import walkBase1 from 'assets/player/walk_anim_base/walk.mp4 Comp 1_00003.png';
import walkBase2 from 'assets/player/walk_anim_base/walk.mp4 Comp 1_00006.png';
import walkBase3 from 'assets/player/walk_anim_base/walk.mp4 Comp 1_00009.png';
import walkBase4 from 'assets/player/walk_anim_base/walk.mp4 Comp 1_00012.png';
import walkBase5 from 'assets/player/walk_anim_base/walk.mp4 Comp 1_00015.png';
import walkBase6 from 'assets/player/walk_anim_base/walk.mp4 Comp 1_00024.png';
import walkBase7 from 'assets/player/walk_anim_base/walk.mp4 Comp 1_00026.png';

// Import idle_anim_costume frames
import idle1 from 'assets/player/idle_anim_costume/stop.mp4 Comp 1_00000.png';
import idle2 from 'assets/player/idle_anim_costume/stop.mp4 Comp 1_00002.png';
import idle3 from 'assets/player/idle_anim_costume/stop.mp4 Comp 1_00004.png';
import idle4 from 'assets/player/idle_anim_costume/stop.mp4 Comp 1_00006.png';
import idle5 from 'assets/player/idle_anim_costume/stop.mp4 Comp 1_00008.png';
import idle6 from 'assets/player/idle_anim_costume/stop.mp4 Comp 1_00010.png';
import idle7 from 'assets/player/idle_anim_costume/stop.mp4 Comp 1_00012.png';
import idle8 from 'assets/player/idle_anim_costume/stop.mp4 Comp 1_00014.png';

// Import look_anim frames (from compressed folder, 15 frames)
import look1 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00041.webp';
import look2 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00044.webp';
import look3 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00047.webp';
import look4 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00050.webp';
import look5 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00053.webp';
import look6 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00056.webp';
import look7 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00059.webp';
import look8 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00062.webp';
import look9 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00087.webp';
import look10 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00090.webp';
import look11 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00093.webp';
import look12 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00096.webp';
import look13 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00099.webp';
import look14 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00102.webp';
import look15 from 'assets/player/look_anim/compressed/loook.mp4 Comp 1_00105.webp';

// Import walk_anim_costume frames
import walkCostume1 from 'assets/player/walk_anim_costume/jump.mp4 Comp 1_00002.png';
import walkCostume2 from 'assets/player/walk_anim_costume/jump.mp4 Comp 1_00004.png';
import walkCostume3 from 'assets/player/walk_anim_costume/jump.mp4 Comp 1_00006.png';
import walkCostume4 from 'assets/player/walk_anim_costume/jump.mp4 Comp 1_00008.png';
import walkCostume5 from 'assets/player/walk_anim_costume/jump.mp4 Comp 1_00010.png';
import walkCostume6 from 'assets/player/walk_anim_costume/jump.mp4 Comp 1_00012.png';

// Import win_anim_costume frames from win_anim_costume folder
import win1 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00000.webp';
import win2 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00003.webp';
import win3 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00006.webp';
import win4 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00009.webp';
import win5 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00012.webp';
import win6 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00015.webp';
import win7 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00018.webp';
import win8 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00021.webp';
import win9 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00024.webp';
import win10 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00027.webp';
import win11 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00030.webp';
import win12 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00033.webp';
import win13 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00036.webp';
import win14 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00039.webp';
import win15 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00042.webp';
import win16 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00045.webp';
import win17 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00048.webp';
import win18 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00051.webp';
import win19 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00054.webp';
import win20 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00057.webp';
import win21 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00060.webp';
import win22 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00063.webp';
import win23 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00066.webp';
import win24 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00069.webp';
import win25 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00072.webp';
import win26 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00075.webp';
import win27 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00078.webp';
import win28 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00081.webp';
import win29 from 'assets/player/win_anim_costume/e8d53814-42be-40c4-9dc6-4f630be40241.mp4 Comp 1_00084.webp';

import confetiImage from 'assets/player/confeti.png';

// Import blow_anim frames (13 frames, on top of player when start panel closes)
import blow1 from 'assets/player/blow_anim/frame_00_delay-0.08s.png';
import blow2 from 'assets/player/blow_anim/frame_02_delay-0.08s.png';
import blow3 from 'assets/player/blow_anim/frame_04_delay-0.08s.png';
import blow4 from 'assets/player/blow_anim/frame_06_delay-0.08s.png';
import blow5 from 'assets/player/blow_anim/frame_08_delay-0.08s.png';
import blow6 from 'assets/player/blow_anim/frame_10_delay-0.08s.png';
import blow7 from 'assets/player/blow_anim/frame_12_delay-0.08s.png';
import blow8 from 'assets/player/blow_anim/frame_14_delay-0.08s.png';
import blow9 from 'assets/player/blow_anim/frame_16_delay-0.08s.png';
import blow10 from 'assets/player/blow_anim/frame_18_delay-0.08s.png';
import blow11 from 'assets/player/blow_anim/frame_20_delay-0.08s.png';
import blow12 from 'assets/player/blow_anim/frame_22_delay-0.08s.png';
import blow13 from 'assets/player/blow_anim/frame_24_delay-0.08s.png';

export type PlayerAnimation = 'walk_anim_base' | 'idle_anim_costume' | 'look_anim' | 'walk_anim_costume' | 'win_anim_costume';

export interface AnimationProperties {
    speed: number; // Animation speed (lower = faster)
    loop: boolean; // Whether the animation should loop
    scale: number; // Scale multiplier for this animation (relative to environment scale)
    anchorX: number; // Anchor point X (0-1, default 0.5 = center)
    anchorY: number; // Anchor point Y (0-1, default 0.5 = center)
}

export class Player {
    private container: PIXI.Container;
    private sprite: PIXI.AnimatedSprite;
    private app: PIXI.Application;
    private animationTextures: {
        walk_anim_base: PIXI.Texture[];
        idle_anim_costume: PIXI.Texture[];
        look_anim: PIXI.Texture[];
        walk_anim_costume: PIXI.Texture[];
        win_anim_costume: PIXI.Texture[];
    } = {
        walk_anim_base: [],
        idle_anim_costume: [],
        look_anim: [],
        walk_anim_costume: [],
        win_anim_costume: []
    };
    private currentAnimation: PlayerAnimation = 'walk_anim_base';
    
    // Animation properties for each animation type
    public animationProperties: {
        walk_anim_base: AnimationProperties;
        idle_anim_costume: AnimationProperties;
        look_anim: AnimationProperties;
        walk_anim_costume: AnimationProperties;
        win_anim_costume: AnimationProperties;
    } = {
        walk_anim_base:     { speed: 0.3, loop: true , scale: 0.7, anchorX: 0.5, anchorY: 0.5 },
        idle_anim_costume:  { speed: 0.2, loop: true , scale: 0.6, anchorX: 0.5, anchorY: 0.5 },
        look_anim:          { speed: 0.3, loop: true , scale: 0.7  , anchorX: 0.5, anchorY: 0.5 },
        walk_anim_costume:  { speed: 0.2, loop: false, scale: 0.6, anchorX: 0.5, anchorY: 0.5 },
        win_anim_costume:   { speed: 0.2, loop: true , scale: 0.8  , anchorX: 0.25, anchorY: 0.58 }
    };
    
    private ui: any = null; // Reference to UI component
    private world: any = null; // Reference to World component
    private walkAnimationTimeout: number | null = null; // Timeout for walk animation completion
    public walkAnimationDuration: number = 500; // Time in milliseconds before switching to idle after walk_anim_costume
    private movementBlockedTicker: (() => void) | null = null; // Ticker to check if movement should be re-enabled
    
    // Position offset (applied to calculated position)
    public offsetX: number = 0;
    public offsetY: number = -30;
    
    // Initial position before startPoint (relative to startPoint in texture coordinates)
    public initialPositionX: number = -100; // Position before startPoint (negative = left of startPoint)
    public initialPositionY: number = 0; // Same Y as startPoint by default
    public moveToStartPointDuration: number = 1000; // Duration in milliseconds to move to startPoint
    private moveToStartPointTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    
    // Road point tracking
    private currentRoadPointIndex: number = -1; // -1 = at startPoint, 0-6 = at roadPoint, 7+ = past all roadPoints
    private movementTicker: ((ticker: PIXI.Ticker) => void) | null = null; // Ticker for movement animation
    public moveToRoadPointDuration: number = 1000; // Duration in milliseconds to move to next roadPoint
    
    // WinPanel reference and wait duration (shown when reaching end point; WinPanel then dismisses and can activate BankPanel)
    private winPanel: any = null; // Reference to WinPanel component
    public waitBeforeWinPanelDuration: number = 3000; // Duration in milliseconds to wait before activating WinPanel (default 3 seconds)
    
    // StartPanel reference and wait duration
    private startPanel: any = null; // Reference to StartPanel component
    public waitBeforeStartPanelDuration: number = 3000; // Duration in milliseconds to wait before activating StartPanel (default 3 seconds)
    
    // Confetti sprite (shown when player reaches end)
    private confettiSprite: PIXI.Sprite | null = null;
    private confetiTexture: PIXI.Texture | null = null;
    public confettiScale: number = 1.3; // Target scale for confetti appear animation
    public confettiAnimationDuration: number = 1000; // Total duration in ms (first half: scale up, second half: fade out)
    private confettiTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    
    // Blow animation (on top of player, plays when start panel closes)
    private blowAnimSprite: PIXI.AnimatedSprite | null = null;
    private blowAnimTextures: PIXI.Texture[] = [];
    public blowAnimScaleMultiplier: number = 0.6; // Scale for blow animation (fixed size on all screens)
    public blowAnimSpeed: number = 0.4; // Animation speed
    
    // ScratcherPanel reference
    private scratcherPanel: any = null; // Reference to ScratcherPanel component
    private pendingBalanceForRoadPoint6: number | null = null; // Balance to update when ScratcherPanel closes
    private audioManager: any = null; // Reference to AudioManager component

    constructor(app: PIXI.Application, ui?: any, world?: any, winPanel?: any, startPanel?: any, scratcherPanel?: any, audioManager?: any) {
        this.app = app;
        this.ui = ui || null;
        this.world = world || null;
        this.winPanel = winPanel || null;
        this.startPanel = startPanel || null;
        this.scratcherPanel = scratcherPanel || null;
        this.audioManager = audioManager || null;
        this.container = new PIXI.Container();
        
        // Create a placeholder sprite that will be replaced after loading
        this.sprite = new PIXI.AnimatedSprite([PIXI.Texture.EMPTY]);
        this.sprite.anchor.set(0.5, 0.5);
        
        this.container.addChild(this.sprite);
        this.app.stage.addChild(this.container);
    }

    public init(): Promise<void> {
        // Load all textures
        return Promise.all([
            // Load walk_anim_base
            PIXI.Assets.load(walkBase1),
            PIXI.Assets.load(walkBase2),
            PIXI.Assets.load(walkBase3),
            PIXI.Assets.load(walkBase4),
            PIXI.Assets.load(walkBase5),
            PIXI.Assets.load(walkBase6),
            PIXI.Assets.load(walkBase7),
            
            // Load idle_anim_costume
            PIXI.Assets.load(idle1),
            PIXI.Assets.load(idle2),
            PIXI.Assets.load(idle3),
            PIXI.Assets.load(idle4),
            PIXI.Assets.load(idle5),
            PIXI.Assets.load(idle6),
            PIXI.Assets.load(idle7),
            PIXI.Assets.load(idle8),
            
            // Load look_anim
            PIXI.Assets.load(look1),
            PIXI.Assets.load(look2),
            PIXI.Assets.load(look3),
            PIXI.Assets.load(look4),
            PIXI.Assets.load(look5),
            PIXI.Assets.load(look6),
            PIXI.Assets.load(look7),
            PIXI.Assets.load(look8),
            PIXI.Assets.load(look9),
            PIXI.Assets.load(look10),
            PIXI.Assets.load(look11),
            PIXI.Assets.load(look12),
            PIXI.Assets.load(look13),
            PIXI.Assets.load(look14),
            PIXI.Assets.load(look15),
            
            // Load walk_anim_costume
            PIXI.Assets.load(walkCostume1),
            PIXI.Assets.load(walkCostume2),
            PIXI.Assets.load(walkCostume3),
            PIXI.Assets.load(walkCostume4),
            PIXI.Assets.load(walkCostume5),
            PIXI.Assets.load(walkCostume6),
            
            // Load win_anim_costume (29 frames from win_anim_costume folder)
            PIXI.Assets.load(win1),
            PIXI.Assets.load(win2),
            PIXI.Assets.load(win3),
            PIXI.Assets.load(win4),
            PIXI.Assets.load(win5),
            PIXI.Assets.load(win6),
            PIXI.Assets.load(win7),
            PIXI.Assets.load(win8),
            PIXI.Assets.load(win9),
            PIXI.Assets.load(win10),
            PIXI.Assets.load(win11),
            PIXI.Assets.load(win12),
            PIXI.Assets.load(win13),
            PIXI.Assets.load(win14),
            PIXI.Assets.load(win15),
            PIXI.Assets.load(win16),
            PIXI.Assets.load(win17),
            PIXI.Assets.load(win18),
            PIXI.Assets.load(win19),
            PIXI.Assets.load(win20),
            PIXI.Assets.load(win21),
            PIXI.Assets.load(win22),
            PIXI.Assets.load(win23),
            PIXI.Assets.load(win24),
            PIXI.Assets.load(win25),
            PIXI.Assets.load(win26),
            PIXI.Assets.load(win27),
            PIXI.Assets.load(win28),
            PIXI.Assets.load(win29),
            PIXI.Assets.load(confetiImage),
            // Load blow_anim (13 frames)
            PIXI.Assets.load(blow1),
            PIXI.Assets.load(blow2),
            PIXI.Assets.load(blow3),
            PIXI.Assets.load(blow4),
            PIXI.Assets.load(blow5),
            PIXI.Assets.load(blow6),
            PIXI.Assets.load(blow7),
            PIXI.Assets.load(blow8),
            PIXI.Assets.load(blow9),
            PIXI.Assets.load(blow10),
            PIXI.Assets.load(blow11),
            PIXI.Assets.load(blow12),
            PIXI.Assets.load(blow13)
        ]).then(([
            // walk_anim_base
            wb1, wb2, wb3, wb4, wb5, wb6, wb7,
            // idle_anim_costume
            i1, i2, i3, i4, i5, i6, i7, i8,
            // look_anim (15 frames)
            l1, l2, l3, l4, l5, l6, l7, l8, l9, l10, l11, l12, l13, l14, l15,
            // walk_anim_costume
            wc1, wc2, wc3, wc4, wc5, wc6,
            // win_anim_costume (29 frames)
            win1Tex, win2Tex, win3Tex, win4Tex, win5Tex, win6Tex, win7Tex, win8Tex, win9Tex, win10Tex,
            win11Tex, win12Tex, win13Tex, win14Tex, win15Tex, win16Tex, win17Tex, win18Tex, win19Tex, win20Tex,
            win21Tex, win22Tex, win23Tex, win24Tex, win25Tex, win26Tex, win27Tex, win28Tex, win29Tex,
            confetiTex,
            // blow_anim (13 frames)
            blow1Tex, blow2Tex, blow3Tex, blow4Tex, blow5Tex, blow6Tex, blow7Tex, blow8Tex, blow9Tex,
            blow10Tex, blow11Tex, blow12Tex, blow13Tex
        ]) => {
            this.confetiTexture = confetiTex;
            this.blowAnimTextures = [blow1Tex, blow2Tex, blow3Tex, blow4Tex, blow5Tex, blow6Tex, blow7Tex, blow8Tex, blow9Tex, blow10Tex, blow11Tex, blow12Tex, blow13Tex];
            // Create blow animation sprite on top of player
            this.blowAnimSprite = new PIXI.AnimatedSprite(this.blowAnimTextures);
            this.blowAnimSprite.anchor.set(0.5, 0.5);
            this.blowAnimSprite.x = 0;
            this.blowAnimSprite.y = 0;
            this.blowAnimSprite.animationSpeed = this.blowAnimSpeed;
            this.blowAnimSprite.loop = false;
            this.blowAnimSprite.visible = false;
            this.container.addChild(this.blowAnimSprite); // On top (added last)
            // Store animation textures
            this.animationTextures.walk_anim_base = [wb1, wb2, wb3, wb4, wb5, wb6, wb7];
            this.animationTextures.idle_anim_costume = [i1, i2, i3, i4, i5, i6, i7, i8];
            this.animationTextures.look_anim = [l1, l2, l3, l4, l5, l6, l7, l8, l9, l10, l11, l12, l13, l14, l15];
            this.animationTextures.walk_anim_costume = [wc1, wc2, wc3, wc4, wc5, wc6];
            this.animationTextures.win_anim_costume = [
                win1Tex, win2Tex, win3Tex, win4Tex, win5Tex, win6Tex, win7Tex, win8Tex, win9Tex, win10Tex,
                win11Tex, win12Tex, win13Tex, win14Tex, win15Tex, win16Tex, win17Tex, win18Tex, win19Tex, win20Tex,
                win21Tex, win22Tex, win23Tex, win24Tex, win25Tex, win26Tex, win27Tex, win28Tex, win29Tex
            ];
            
            // Set initial animation to walk_anim_base
            this.setAnimation('walk_anim_base');
            
            // Disable green button when player appears
            if (this.ui && this.ui.disableGreenButton) {
                this.ui.disableGreenButton();
            }
            
            // Update scale from world
            this.updateScaleFromWorld();
            
            // Start at initial position and animate to startPoint
            this.startAtInitialPositionAndMoveToStartPoint();
            
            // Switch to look_anim after move animation completes
            setTimeout(() => {
                this.setAnimation('look_anim');
            }, this.moveToStartPointDuration);
            
            // Activate StartPanel after wait duration
            setTimeout(() => {
                if (this.startPanel && this.startPanel.activate) {
                    this.startPanel.activate();
                }
            }, this.waitBeforeStartPanelDuration);
            
            // Set up green button click handler (will be enabled when StartPanel closes)
            this.setupGreenButtonHandler();
        });
    }
    
    private startAtInitialPositionAndMoveToStartPoint(): void {
        if (!this.world) {
            // If no world, just use default position
            this.updatePositionFromWorld();
            return;
        }
        
        // Calculate initial position in world coordinates
        const initialWorldPos = this.world.textureToWorldCoordinates(
            this.world.startPoint.x + this.initialPositionX,
            this.world.startPoint.y + this.initialPositionY
        );
        
        // Calculate target position (startPoint) in world coordinates
        const targetWorldPos = this.world.textureToWorldCoordinates(
            this.world.startPoint.x,
            this.world.startPoint.y
        );
        
        // Apply offset to both positions
        const startX = initialWorldPos.x + this.offsetX;
        const startY = initialWorldPos.y + this.offsetY;
        const targetX = targetWorldPos.x + this.offsetX;
        const targetY = targetWorldPos.y + this.offsetY;
        
        // Set initial position
        this.container.x = startX;
        this.container.y = startY;
        
        // Calculate movement distance
        const deltaX = targetX - startX;
        const deltaY = targetY - startY;
        
        // Calculate movement per frame
        const durationMs = this.moveToStartPointDuration;
        const startTime = Date.now();
        
        // Create ticker function for smooth animation
        this.moveToStartPointTicker = (ticker: PIXI.Ticker) => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / durationMs, 1); // Clamp to 0-1
            
            // Use easing function (ease-out for smooth deceleration)
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            
            // Calculate current position
            const currentX = startX + (deltaX * easedProgress);
            const currentY = startY + (deltaY * easedProgress);
            
            // Update position
            this.container.x = currentX;
            this.container.y = currentY;
            
            // Remove ticker when animation completes
            if (progress >= 1) {
                this.app.ticker.remove(this.moveToStartPointTicker!);
                this.moveToStartPointTicker = null;
            }
        };
        
        // Add ticker to animate movement
        this.app.ticker.add(this.moveToStartPointTicker);
    }
    
    public setupGreenButtonHandler(): void {
        if (!this.ui) {
            console.warn('UI not available');
            return;
        }
        
        const greenButton = this.ui.getGreenButton();
        if (!greenButton) {
            console.warn('Green button not available');
            return;
        }
        
        // Remove existing pointerup listener to replace it with our logic
        greenButton.removeAllListeners('pointerup');
        
        // Add click handler that preserves scale animation and triggers walk animation
        greenButton.on('pointerup', () => {
            // Only trigger if button is enabled
            if (greenButton.eventMode === 'static') {
                // Reset scale (preserve UI's scale animation behavior)
                const originalScale = greenButton.scale.x / 0.9;
                greenButton.scale.set(originalScale);
                
                // Trigger walk animation
                this.playWalkAnimation();
            }
        });
    }
    
    private playWalkAnimation(): void {
        if (!this.world) {
            console.warn('World not available for movement');
            return;
        }
        
        // Clear any existing timeout or movement ticker
        if (this.walkAnimationTimeout !== null) {
            clearTimeout(this.walkAnimationTimeout);
            this.walkAnimationTimeout = null;
        }
        if (this.movementTicker !== null) {
            this.app.ticker.remove(this.movementTicker);
            this.movementTicker = null;
        }
        
        // Stop movement blocked monitoring (if any)
        this.stopMovementBlockedMonitoring();
        
        // Check if player can move (no car blocking next road point)
        const playerY = this.container.y;
        if (!this.world.canPlayerMoveToNextRoadPoint(this.currentRoadPointIndex, playerY)) {
            // Car is blocking, start monitoring for when car passes
            this.startMovementBlockedMonitoring();
            return;
        }
        
        // Disable green button
        if (this.ui && this.ui.disableGreenButton) {
            this.ui.disableGreenButton();
        }
        
        // Switch to walk_anim_costume
        this.setAnimation('walk_anim_costume');
        
        // Determine next target
        const roadPoints = this.world.getAllRoadPoints();
        let targetPoint: { x: number; y: number } | null = null;
        let isEndPoint = false;
        
        if (this.currentRoadPointIndex < roadPoints.length - 1) {
            // Move to next roadPoint
            this.currentRoadPointIndex++;
            const nextRoadPoint = roadPoints[this.currentRoadPointIndex];
            
            // Notify world that player is moving to this road point (prevents car spawning)
            if (this.world && this.world.notifyPlayerMovingToRoadPoint) {
                this.world.notifyPlayerMovingToRoadPoint(this.currentRoadPointIndex);
            }
            
            targetPoint = this.world.textureToWorldCoordinates(nextRoadPoint.x, nextRoadPoint.y);
        } else if (this.currentRoadPointIndex < roadPoints.length) {
            // All roadPoints done, move to endPoint
            this.currentRoadPointIndex = roadPoints.length + 1; // Mark as past all points
            targetPoint = this.world.textureToWorldCoordinates(
                this.world.endPoint.x,
                this.world.endPoint.y
            );
            isEndPoint = true;
        } else {
            // Already at end, just play win animation and keep button disabled
            this.setAnimation('win_anim_costume');
            return;
        }
        
        if (!targetPoint) {
            return;
        }
        
        // Apply offset to target
        const targetX = targetPoint.x + this.offsetX;
        const targetY = targetPoint.y + this.offsetY;
        
        // Get current position
        const startX = this.container.x;
        const startY = this.container.y;
        
        // Calculate movement distance
        const deltaX = targetX - startX;
        const deltaY = targetY - startY;
        
        // Start movement animation
        const durationMs = this.moveToRoadPointDuration;
        const startTime = Date.now();
        
        this.movementTicker = (ticker: PIXI.Ticker) => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            
            // Use easing function (ease-out for smooth deceleration)
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            
            // Calculate current position
            const currentX = startX + (deltaX * easedProgress);
            const currentY = startY + (deltaY * easedProgress);
            
            // Update position
            this.container.x = currentX;
            this.container.y = currentY;
            
            // When movement completes
            if (progress >= 1) {
                this.app.ticker.remove(this.movementTicker!);
                this.movementTicker = null;
                
                // Clear player target road point (player reached destination)
                if (this.world && this.world.clearPlayerTargetRoadPoint) {
                    this.world.clearPlayerTargetRoadPoint();
                }
                
                // If reached endPoint, play win animation and activate WinPanel after wait
                if (isEndPoint) {
                    // Play wow sound effect when reaching end point
                    if (this.audioManager && this.audioManager.playWowSound) {
                        this.audioManager.playWowSound();
                    }
                    
                    // Remove secret when reaching end point
                    if (this.world && this.world.removeSecret) {
                        this.world.removeSecret();
                    }

                    this.setAnimation('win_anim_costume');
                    // Keep button disabled when at end
                    
                    // Show confetti sprite behind player with scale + fade animation
                    this.playConfettiAnimation();
                    
                    // Update balance to final balance (last in newBalances array, index 7)
                    if (this.ui && this.ui.getMoneyManager && this.ui.animateBalanceUpdate) {
                        const moneyManager = this.ui.getMoneyManager();
                        const finalBalance = moneyManager.getNewBalance(7); // Index 7 is the end point balance
                        this.ui.animateBalanceUpdate(finalBalance);
                    }
                    
                    // Spawn coins at player position (use index 7 for end point)
                    this.spawnCoinsAtPlayerPosition(7);
                    
                    // Wait for specified duration then activate WinPanel (WinPanel can then dismiss and activate BankPanel)
                    setTimeout(() => {
                        if (this.winPanel && this.winPanel.activate) {
                            this.winPanel.activate();
                        }
                    }, this.waitBeforeWinPanelDuration);
                } else {
                    // Play point sound when player steps on a road point
                    if (this.audioManager && this.audioManager.playPointSound) {
                        this.audioManager.playPointSound();
                    }
                    
                    // Check if we're at the 6th road point (index 5)
                    if (this.currentRoadPointIndex === 5) {
                        // Activate the hatch the player just stepped on (spawns Barik)
                        if (this.world && this.world.activateHatch) {
                            this.world.activateHatch(this.currentRoadPointIndex);
                        }
                        
                        // At 6th road point, activate ScratcherPanel
                        // Store the balance to update when ScratcherPanel closes
                        if (this.ui && this.ui.getMoneyManager) {
                            const moneyManager = this.ui.getMoneyManager();
                            this.pendingBalanceForRoadPoint6 = moneyManager.getNewBalance(5);
                        }
                        
                        if (this.scratcherPanel && this.scratcherPanel.activate) {
                            this.scratcherPanel.activate();
                        }
                        // Button stays disabled (ScratcherPanel will handle re-enabling via callback)
                    } else {
                        // Activate the hatch the player just stepped on
                        if (this.world && this.world.activateHatch) {
                            this.world.activateHatch(this.currentRoadPointIndex);
                        }
                        
                        // Update balance for this road point
                        if (this.ui && this.ui.getMoneyManager && this.ui.animateBalanceUpdate) {
                            const moneyManager = this.ui.getMoneyManager();
                            const newBalance = moneyManager.getNewBalance(this.currentRoadPointIndex);
                            this.ui.animateBalanceUpdate(newBalance);
                        }
                        
                        // Spawn coins at player position (use current road point index)
                        this.spawnCoinsAtPlayerPosition(this.currentRoadPointIndex);
                        
                        // Switch to idle animation
                        this.setAnimation('idle_anim_costume');
                        
                        // Enable green button
                        if (this.ui && this.ui.enableGreenButton) {
                            this.ui.enableGreenButton();
                            setTimeout(() => {
                                this.setupGreenButtonHandler();
                            }, 0);
                        }
                    }
                }
            }
        };
        
        // Add ticker to animate movement
        this.app.ticker.add(this.movementTicker);
    }

    private playConfettiAnimation(): void {
        if (!this.confetiTexture) return;

        // Remove existing confetti and ticker
        if (this.confettiTicker) {
            this.app.ticker.remove(this.confettiTicker);
            this.confettiTicker = null;
        }
        if (this.confettiSprite && this.confettiSprite.parent) {
            this.container.removeChild(this.confettiSprite);
            this.confettiSprite.destroy();
            this.confettiSprite = null;
        }

        // Create confetti sprite behind player
        this.confettiSprite = new PIXI.Sprite(this.confetiTexture);
        this.confettiSprite.anchor.set(0.5, 0.5);
        this.confettiSprite.x = 0;
        this.confettiSprite.y = 0;
        this.confettiSprite.scale.set(0);
        this.confettiSprite.alpha = 1;

        // Add behind player (index 0 so it renders under the main sprite)
        this.container.addChildAt(this.confettiSprite, 0);

        const duration = this.confettiAnimationDuration;
        const targetScale = this.confettiScale;
        const startTime = Date.now();

        this.confettiTicker = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            if (progress <= 0.5) {
                // First half: scale from 0 to confettiScale
                const scaleProgress = progress / 0.5;
                const eased = 1 - Math.pow(1 - scaleProgress, 2); // ease-out
                const scale = targetScale * eased;
                if (this.confettiSprite) this.confettiSprite.scale.set(scale);
            } else {
                // Second half: fade out (alpha 1 -> 0)
                const fadeProgress = (progress - 0.5) / 0.5;
                const alpha = 1 - fadeProgress;
                if (this.confettiSprite) this.confettiSprite.alpha = alpha;
            }

            if (progress >= 1) {
                this.app.ticker.remove(this.confettiTicker!);
                this.confettiTicker = null;
                if (this.confettiSprite && this.confettiSprite.parent) {
                    this.container.removeChild(this.confettiSprite);
                    this.confettiSprite.destroy();
                    this.confettiSprite = null;
                }
            }
        };

        this.app.ticker.add(this.confettiTicker);
    }

    /**
     * Play blow animation on top of player (called when start panel closes).
     * Scale is relative to screen size.
     */
    public playBlowAnimation(): void {
        if (!this.blowAnimSprite || this.blowAnimTextures.length === 0) return;

        // Fixed scale (same size on all screen sizes)
        this.blowAnimSprite.scale.set(this.blowAnimScaleMultiplier);

        this.blowAnimSprite.animationSpeed = this.blowAnimSpeed;
        this.blowAnimSprite.loop = false;
        this.blowAnimSprite.visible = true;
        this.blowAnimSprite.gotoAndPlay(0);

        this.blowAnimSprite.onComplete = () => {
            this.blowAnimSprite!.onComplete = undefined;
            if (this.blowAnimSprite) this.blowAnimSprite.visible = false;
        };
    }

    public setAnimation(animation: PlayerAnimation): void {
        const textures = this.animationTextures[animation];
        
        if (!textures || textures.length === 0) {
            console.warn(`Animation "${animation}" not loaded yet`);
            return;
        }
        
        // Clear walk animation timeout if switching away from walk_anim_costume
        if (this.currentAnimation === 'walk_anim_costume' && animation !== 'walk_anim_costume') {
            if (this.walkAnimationTimeout !== null) {
                clearTimeout(this.walkAnimationTimeout);
                this.walkAnimationTimeout = null;
            }
        }
        
        // Stop current animation
        if (this.sprite.playing) {
            this.sprite.stop();
        }
        
        // Update textures
        this.sprite.textures = textures;
        this.currentAnimation = animation;
        
        // Get animation properties
        const properties = this.animationProperties[animation];
        
        // Set animation speed
        this.sprite.animationSpeed = properties.speed;
        
        // Set loop property
        this.sprite.loop = properties.loop;
        
        // Apply animation scale (relative to environment scale)
        this.applyAnimationScale(properties.scale);
        
        // Apply animation anchor point
        this.sprite.anchor.set(properties.anchorX, properties.anchorY);
        
        // Play animation
        this.sprite.play();
    }
    
    private applyAnimationScale(scaleMultiplier: number): void {
        if (!this.world) {
            // If no world, use the scale multiplier directly
            this.container.scale.set(scaleMultiplier);
            return;
        }
        
        // Get environment scale
        const envScale = this.world.getEnvironmentScale();
        
        // Apply animation scale relative to environment scale
        this.container.scale.set(envScale * scaleMultiplier);
    }

    public getAnimation(): PlayerAnimation {
        return this.currentAnimation;
    }

    public setPosition(x: number, y: number): void {
        // Apply offset to position
        this.container.x = x + this.offsetX;
        this.container.y = y + this.offsetY;
    }
    
    public setOffset(x: number, y: number): void {
        this.offsetX = x;
        this.offsetY = y;
        // Update position to apply new offset
        this.updatePositionFromWorld();
    }

    public setScale(scale: number): void {
        this.container.scale.set(scale);
    }

    public updatePositionFromWorld(): void {
        if (!this.world) {
            console.warn('World not available for position update');
            return;
        }

        // Get world coordinates for startPoint
        const worldPos = this.world.textureToWorldCoordinates(
            this.world.startPoint.x,
            this.world.startPoint.y
        );

        // Set player position to world startPoint
        this.setPosition(worldPos.x, worldPos.y);
    }

    public updateScaleFromWorld(): void {
        if (!this.world) {
            console.warn('World not available for scale update');
            return;
        }

        // Get current animation properties
        const properties = this.animationProperties[this.currentAnimation];
        
        // Apply animation scale (which is relative to environment scale)
        this.applyAnimationScale(properties.scale);
    }

    public updateFromWorld(): void {
        this.updatePositionFromWorld();
        this.updateScaleFromWorld();
    }

    /**
     * Get the current road point index
     * @returns -1 = at startPoint, 0-6 = at roadPoint, 7+ = past all roadPoints (at endPoint)
     */
    public getCurrentRoadPointIndex(): number {
        return this.currentRoadPointIndex;
    }

    /**
     * Update balance when ScratcherPanel closes (for road point 6)
     */
    public updateBalanceAfterScratcherPanel(): void {
        if (this.pendingBalanceForRoadPoint6 !== null && this.ui && this.ui.animateBalanceUpdate) {
            this.ui.animateBalanceUpdate(this.pendingBalanceForRoadPoint6);
            this.pendingBalanceForRoadPoint6 = null;
            
            // Spawn coins at player position (use index 5 for road point 6)
            this.spawnCoinsAtPlayerPosition(5);
        }
    }

    /**
     * Get player's screen position and spawn coins
     * @param roadPointIndex Optional road point index to determine coin count (0-7)
     */
    private spawnCoinsAtPlayerPosition(roadPointIndex?: number): void {
        if (!this.ui || !this.ui.spawnCoins) {
            return;
        }

        // Get player's global position (screen coordinates)
        const globalPos = this.container.getGlobalPosition();
        
        // Get coin count from array if road point index is provided
        let coinCount: number | undefined = undefined;
        if (roadPointIndex !== undefined && this.ui.coinCountsPerStep) {
            if (roadPointIndex >= 0 && roadPointIndex < this.ui.coinCountsPerStep.length) {
                coinCount = this.ui.coinCountsPerStep[roadPointIndex];
            }
        }
        
        this.ui.spawnCoins(globalPos.x, globalPos.y, coinCount);
    }

    /**
     * Position the player at the current road point based on currentRoadPointIndex
     * This is useful when orientation changes and we need to reposition the player
     */
    public positionAtCurrentRoadPoint(): void {
        if (!this.world) {
            console.warn('World not available for positioning');
            return;
        }

        const roadPoints = this.world.getAllRoadPoints();
        let targetPoint: { x: number; y: number } | null = null;

        if (this.currentRoadPointIndex === -1) {
            // At startPoint
            targetPoint = this.world.textureToWorldCoordinates(
                this.world.startPoint.x,
                this.world.startPoint.y
            );
        } else if (this.currentRoadPointIndex >= 0 && this.currentRoadPointIndex < roadPoints.length) {
            // At a specific roadPoint
            const roadPoint = roadPoints[this.currentRoadPointIndex];
            targetPoint = this.world.textureToWorldCoordinates(roadPoint.x, roadPoint.y);
        } else if (this.currentRoadPointIndex >= roadPoints.length) {
            // Past all roadPoints, at endPoint
            targetPoint = this.world.textureToWorldCoordinates(
                this.world.endPoint.x,
                this.world.endPoint.y
            );
        }

        if (targetPoint) {
            // Apply offset and set position
            this.setPosition(targetPoint.x, targetPoint.y);
        }
    }

    public getContainer(): PIXI.Container {
        return this.container;
    }

    public setAnimationSpeed(animation: PlayerAnimation, speed: number): void {
        this.animationProperties[animation].speed = speed;
        if (this.sprite && this.currentAnimation === animation) {
            this.sprite.animationSpeed = speed;
        }
    }

    public setAnimationLoop(animation: PlayerAnimation, loop: boolean): void {
        this.animationProperties[animation].loop = loop;
        if (this.sprite && this.currentAnimation === animation) {
            this.sprite.loop = loop;
        }
    }

    public setAnimationScale(animation: PlayerAnimation, scale: number): void {
        this.animationProperties[animation].scale = scale;
        if (this.sprite && this.currentAnimation === animation) {
            this.applyAnimationScale(scale);
        }
    }

    public setAnimationAnchor(animation: PlayerAnimation, anchorX: number, anchorY: number): void {
        this.animationProperties[animation].anchorX = anchorX;
        this.animationProperties[animation].anchorY = anchorY;
        if (this.sprite && this.currentAnimation === animation) {
            this.sprite.anchor.set(anchorX, anchorY);
        }
    }

    public getAnimationProperties(animation: PlayerAnimation): AnimationProperties {
        return this.animationProperties[animation];
    }

    public play(): void {
        if (this.sprite) {
            this.sprite.play();
        }
    }

    public stop(): void {
        if (this.sprite) {
            this.sprite.stop();
        }
    }

    private startMovementBlockedMonitoring(): void {
        // Stop existing monitoring if any
        this.stopMovementBlockedMonitoring();
        
        this.movementBlockedTicker = () => {
            if (!this.world) return;
            
            const playerY = this.container.y;
            // Check if player can now move (car has passed below)
            if (this.world.canPlayerMoveToNextRoadPoint(this.currentRoadPointIndex, playerY)) {
                // Car has passed, stop monitoring and re-enable button
                this.stopMovementBlockedMonitoring();
                if (this.ui && this.ui.enableGreenButton) {
                    this.ui.enableGreenButton();
                    setTimeout(() => {
                        this.setupGreenButtonHandler();
                    }, 0);
                }
            }
        };
        
        this.app.ticker.add(this.movementBlockedTicker);
    }

    private stopMovementBlockedMonitoring(): void {
        if (this.movementBlockedTicker) {
            this.app.ticker.remove(this.movementBlockedTicker);
            this.movementBlockedTicker = null;
        }
    }
}
