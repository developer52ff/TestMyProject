import { sdk } from '@smoud/playable-sdk';
import * as PIXI from 'pixi.js';
import { UI } from './components/UI';
import { StartPanel } from './components/panels/StartPanel';
import { ScratcherPanel } from './components/panels/ScratcherPanel';
import { BankPanel } from './components/panels/BankPanel';
import { PackshotPanel } from './components/panels/PackshotPanel';
import { WinPanel } from './components/panels/WinPanel';
import { Player } from './components/Player';
import { World } from './components/World';
import { Camera } from './components/Camera';
import { AudioManager } from './components/AudioManager';
import { Language } from './localization';

export class Game {
  private app: PIXI.Application;
  private world: World;
  private ui: UI;
  private startPanel: StartPanel;
  private scratcherPanel: ScratcherPanel;
  private bankPanel: BankPanel;
  private packshotPanel: PackshotPanel;
  private winPanel: WinPanel;
  private player: Player;
  private camera: Camera;
  private audioManager: AudioManager;
  private previousScreenWidth: number = 0;
  private previousScreenHeight: number = 0;
  public language: Language = 'NL';
  private disclaimerText: PIXI.Text;
  
  // Disclaimer text control fields
  public disclaimerTextVisible: boolean = true;
  public disclaimerTextFontSize: number = 56;
  public disclaimerTextFontColor: number = 0xFFFFFF; // White
  public disclaimerTextFontWeight: string = 'normal'; // 'normal', 'bold', or numeric like '700'
  public disclaimerTextOutlineWidth: number = 6;
  public disclaimerTextOutlineColor: number = 0x000000; // Black
  public disclaimerTextBottomMarginLandscape: number = 10;
  public disclaimerTextBottomMarginPortrait: number = 10;

  constructor(width: number, height: number) {
    // Create PIXI application
    this.app = new PIXI.Application();
    
    // Initialize previous screen dimensions
    this.previousScreenWidth = width;
    this.previousScreenHeight = height;

    this.app
      .init({
        width,
        height,
        backgroundColor: 0x1c1c1c,
        resolution: 1.5,
        autoDensity: true
      })
      .then(() => {
        document.body.appendChild(this.app.canvas);

        // Initialize AudioManager and start background music
        this.audioManager = new AudioManager();
        this.audioManager.init().catch((error) => {
          console.warn('AudioManager initialization failed:', error);
        });

        // Initialize Camera first (needed to wrap world and player)
        this.camera = new Camera(this.app, width, height);

        // Initialize World component (background layer)
        this.world = new World(this.app, width, height);
        this.world.init().then(() => {
          // Move world container into camera container
          const worldContainer = this.world.getContainer();
          this.app.stage.removeChild(worldContainer);
          this.camera.getContainer().addChild(worldContainer);
          
          // Set camera borders based on world bounds to prevent going too far
          const worldBounds = this.world.getWorldBounds();
          this.camera.setBordersFromWorldBounds(
            worldBounds.minX,
            worldBounds.maxX,
            worldBounds.minY,
            worldBounds.maxY
          );
          
          // Update camera scale for initial orientation (portrait/landscape)
          this.camera.updateScale();
          
          // Ensure camera is at the bottom (index 0) after moving world
          const cameraContainer = this.camera.getContainer();
          this.app.stage.setChildIndex(cameraContainer, 0);

          // Initialize UI component
          this.ui = new UI(this.app, width, height, this.language);
          this.ui.init().then(() => {
            // Ensure camera renders behind UI (move camera to index 0)
            const cameraContainer = this.camera.getContainer();
            this.app.stage.setChildIndex(cameraContainer, 0);
            
            // Initialize PackshotPanel component first (needed for BankPanel)
            this.packshotPanel = new PackshotPanel(this.app, width, height, this.ui);
            this.packshotPanel.init().then(() => {
              // Activate PackshotPanel at the start of the game
              // this.packshotPanel.activate();
            });
            
            // Initialize BankPanel component (needed for Player)
            this.bankPanel = new BankPanel(this.app, width, height, this.ui, this.packshotPanel, this.audioManager);
            this.bankPanel.init();
            // Bank panel appears at the start of the game
            // this.bankPanel.activate();
            
            // Initialize StartPanel component first (needed for Player)
            this.startPanel = new StartPanel(this.app, width, height, this.ui);
            this.startPanel.init();
            // Panel is inactive by default
            
            // Initialize ScratcherPanel component (needed for Player)
            this.scratcherPanel = new ScratcherPanel(this.app, width, height, this.ui, this.audioManager);
            this.scratcherPanel.init();
            // ScratcherPanel is inactive by default
            
            // Initialize WinPanel component (after BankPanel so dismiss can activate it)
            this.winPanel = new WinPanel(this.app, width, height, this.language);
            this.winPanel.setOnDismissCallback(() => {
              this.bankPanel.activate();
            });
            this.winPanel.init().then(() => {
              // this.winPanel.activate();
            });
            
            // Initialize Player component
            this.player = new Player(this.app, this.ui, this.world, this.winPanel, this.startPanel, this.scratcherPanel, this.audioManager);
            this.player.init().then(() => {
              // Player position and scale are set from world in init()
              
              // Move player container into camera container
              const playerContainer = this.player.getContainer();
              this.app.stage.removeChild(playerContainer);
              this.camera.getContainer().addChild(playerContainer);

              // Add strips foreground (lent2, stolb2) after player so they render on top
              const stripsForeground = this.world.getStripsForegroundContainer();
              if (stripsForeground) {
                this.camera.getContainer().addChild(stripsForeground);
              }
              
              // Set camera to follow player
              this.camera.setTarget(playerContainer);

              // Trigger strips animation when player x goes past strips x; keep strips foreground aligned with world
              this.app.ticker.add(() => {
                if (this.player && this.world) {
                  this.world.tryTriggerStripsAnimation(this.player.getContainer().x);
                  this.world.updateStripsForegroundTransform(this.world.getContainer().x, this.world.getContainer().y);
                }
              });
              
              // Update camera scale and position for initial orientation
              // This ensures camera is properly set up for portrait/landscape on startup
              this.camera.updateForOrientation();
              
              // Perform startup animation: move to right edge and back
              // Use requestAnimationFrame to ensure camera position is set before animation
              requestAnimationFrame(() => {
                setTimeout(() => {
                  this.camera.performStartupAnimation();
                }, 100); // Small delay to ensure everything is initialized
              });
              
              // Ensure camera renders behind UI by moving it to index 0 again
                this.app.stage.setChildIndex(cameraContainer, 0);
              });
              
              // Set up StartPanel close callback to enable green button, change animation, play blow animation
              if (this.startPanel && this.startPanel.setOnCloseCallback) {
                  this.startPanel.setOnCloseCallback(() => {
                      // Change player animation to idle_anim_costume
                      if (this.player && this.player.setAnimation) {
                          this.player.setAnimation('idle_anim_costume');
                      }
                      // Play blow animation on top of player
                      if (this.player && this.player.playBlowAnimation) {
                          this.player.playBlowAnimation();
                      }
                      
                      if (this.ui && this.ui.enableGreenButton) {
                          this.ui.enableGreenButton();
                          // Re-setup green button handler
                          if (this.player && this.player.setupGreenButtonHandler) {
                              setTimeout(() => {
                                  this.player.setupGreenButtonHandler();
                              }, 0);
                          }
                      }
                  });
              }
              
              // Set up ScratcherPanel close callback to enable green button and update balance
              if (this.scratcherPanel && this.scratcherPanel.setOnCloseCallback) {
                  this.scratcherPanel.setOnCloseCallback(() => {
                      // Update balance for road point 6
                      if (this.player && this.player.updateBalanceAfterScratcherPanel) {
                          this.player.updateBalanceAfterScratcherPanel();
                      }
                      
                      if (this.ui && this.ui.enableGreenButton) {
                          this.ui.enableGreenButton();
                          // Re-setup green button handler
                          if (this.player && this.player.setupGreenButtonHandler) {
                              setTimeout(() => {
                                  this.player.setupGreenButtonHandler();
                              }, 0);
                          }
                      }
                  });
              }
              
              // Create disclaimer text last so it renders on top of everything
              this.createDisclaimerText(width, height);
            
          });
        });
      });
  }

  private createDisclaimerText(width: number, height: number): void {
    // Create disclaimer text
    this.disclaimerText = new PIXI.Text({
      text: 'For illustrative purposes only',
      style: {
        fontSize: this.disclaimerTextFontSize,
        fill: this.disclaimerTextFontColor,
        fontWeight: this.disclaimerTextFontWeight,
        align: 'center',
        stroke: this.disclaimerTextOutlineWidth > 0 ? {
          color: this.disclaimerTextOutlineColor,
          width: this.disclaimerTextOutlineWidth
        } : undefined
      } as any
    });
    this.disclaimerText.anchor.set(0.5, 1); // Bottom center anchor
    
    // Add to stage last so it renders on top of everything
    this.app.stage.addChild(this.disclaimerText);
    
    // Initial positioning
    this.updateDisclaimerTextPosition(width, height);
  }

  private updateDisclaimerTextPosition(width: number, height: number): void {
    if (!this.disclaimerText) {
      return;
    }

    // Set visibility
    this.disclaimerText.visible = this.disclaimerTextVisible;

    if (this.disclaimerTextVisible) {
      // Calculate scale based on screen width
      // Use a reference width for scaling (e.g., 1920 for landscape, 1080 for portrait)
      const isLandscape = width > height;
      const referenceWidth = isLandscape ? 1920 : 1080;
      const scale = width / referenceWidth;

      // Scale bottom margin
      const bottomMargin = (isLandscape
        ? this.disclaimerTextBottomMarginLandscape
        : this.disclaimerTextBottomMarginPortrait) * scale;

      // Position at bottom center with scaled margin
      this.disclaimerText.x = width / 2;
      this.disclaimerText.y = height - bottomMargin;

      // Scale font size
      const scaledFontSize = this.disclaimerTextFontSize * scale;

      // Update font properties
      this.disclaimerText.style.fontSize = scaledFontSize;
      this.disclaimerText.style.fill = this.disclaimerTextFontColor;
      (this.disclaimerText.style as any).fontWeight = this.disclaimerTextFontWeight;

      // Scale outline width
      const scaledOutlineWidth = this.disclaimerTextOutlineWidth * scale;

      // Update outline
      if (scaledOutlineWidth > 0) {
        (this.disclaimerText.style as any).stroke = {
          color: this.disclaimerTextOutlineColor,
          width: scaledOutlineWidth
        };
      } else {
        (this.disclaimerText.style as any).stroke = undefined;
      }
    }
  }

  public create(): void {
    // Set up interaction listener
    sdk.on('interaction', (count: number) => {
      console.log(`Interaction count: ${count}`);

      if (sdk.interactions >= 10) {
        sdk.finish();
      }
    });

    sdk.start();
  }

  public resize(width: number, height: number): void {
    // Detect orientation change
    const wasLandscape = this.previousScreenWidth > this.previousScreenHeight;
    const isLandscape = width > height;
    const orientationChanged = this.previousScreenWidth > 0 && this.previousScreenHeight > 0 &&
      ((wasLandscape && !isLandscape) || (!wasLandscape && isLandscape));
    
    // Update previous dimensions
    this.previousScreenWidth = width;
    this.previousScreenHeight = height;

    // Resize the application
    this.app.renderer.resize(width, height);

    // Resize World component first (needed for camera border recalculation)
    if (this.world) {
      this.world.resize(width, height);
      
      // Update camera borders after world resize (world bounds may have changed)
      if (this.camera) {
        const worldBounds = this.world.getWorldBounds();
        this.camera.setBordersFromWorldBounds(
          worldBounds.minX,
          worldBounds.maxX,
          worldBounds.minY,
          worldBounds.maxY
        );
      }
    }

    // Resize Camera component (after world so borders are updated)
    if (this.camera) {
      this.camera.resize(width, height);
    }

    // Resize UI component
    if (this.ui) {
      this.ui.resize(width, height);
    }

    // Resize Player component
    if (this.player) {
      if (orientationChanged) {
        // Orientation changed: reposition player at their current road point
        this.player.positionAtCurrentRoadPoint();
      }
      
      // Always update scale to match new world scale
      this.player.updateScaleFromWorld();
    }

    // Resize StartPanel component
    if (this.startPanel) {
      this.startPanel.resize(width, height);
    }

    // Resize ScratcherPanel component
    if (this.scratcherPanel) {
      this.scratcherPanel.resize(width, height);
    }

    // Resize BankPanel component
    if (this.bankPanel) {
      this.bankPanel.resize(width, height);
    }

    // Resize WinPanel component
    if (this.winPanel) {
      this.winPanel.resize(width, height);
    }

    // Resize PackshotPanel component
    if (this.packshotPanel) {
      this.packshotPanel.resize(width, height);
    }

    // Update disclaimer text position
    this.updateDisclaimerTextPosition(width, height);

    // Calculate scale based on screen dimensions
    const scaleX = width / 320;
    const scaleY = height / 480;
    const scale = Math.min(scaleX, scaleY); // Use smaller scale to fit both dimensions
  }

  public pause(): void {
    console.log('Game paused');
    if (this.audioManager) {
      this.audioManager.pauseBGM();
    }
  }

  public resume(): void {
    console.log('Game resumed');
    if (this.audioManager) {
      this.audioManager.resumeBGM();
    }
  }

  public volume(value: number): void {
    console.log(`Volume changed to: ${value}`);
    if (this.audioManager) {
      this.audioManager.setVolume(value);
    }
  }

  public finish(): void {
    console.log('Game finished');
  }

  /**
   * Get the camera instance (useful for adjusting close-up, follow speed, etc.)
   */
  public getCamera(): Camera {
    return this.camera;
  }
}
