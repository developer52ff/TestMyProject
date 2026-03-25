import * as PIXI from 'pixi.js';

export class Camera {
    private container: PIXI.Container;
    private app: PIXI.Application;
    private screenWidth: number;
    private screenHeight: number;
    private target: PIXI.Container | null = null;
    private closeUpLandscape: number = 1.0; // 1.0 = normal, > 1.0 = zoomed in, < 1.0 = zoomed out
    private closeUpPortrait: number = 0.7; // 1.0 = normal, > 1.0 = zoomed in, < 1.0 = zoomed out
    private followSpeed: number = 0.1; // Smooth following speed (0-1, higher = faster)
    private portraitOffsetY: number = -100; // Y offset for portrait mode (negative = move camera up, positive = move camera down)
    private currentX: number = 0;
    private currentY: number = 0;
    private updateTicker: ((ticker: PIXI.Ticker) => void) | null = null;
    private isFollowingEnabled: boolean = true; // Flag to temporarily disable following
    
    // Startup animation timing controls
    private startupAnimationMoveRightDuration: number = 1000; // Duration to move to right edge (ms)
    private startupAnimationReturnDuration: number = 1000; // Duration to move back to player (ms)
    private startupAnimationDelayBeforeReturn: number = 500; // Delay before moving back (ms)
    
    // Camera borders (in world coordinates, relative to camera container)
    private minX: number = -Infinity;
    private maxX: number = Infinity;
    private minY: number = -Infinity;
    private maxY: number = Infinity;
    private bordersEnabled: boolean = false;
    
    // Stored world bounds for recalculating borders when zoom/screen changes
    private storedWorldBounds: { minX: number; maxX: number; minY: number; maxY: number } | null = null;
    
    // Track previous orientation to detect orientation changes
    private previousOrientation: 'landscape' | 'portrait' | null = null;

    constructor(app: PIXI.Application, screenWidth: number, screenHeight: number) {
        this.app = app;
        this.screenWidth = screenWidth;
        this.screenHeight = screenHeight;
        this.container = new PIXI.Container();
        
        // Initialize orientation tracking
        this.previousOrientation = screenWidth > screenHeight ? 'landscape' : 'portrait';
        
        // Center the camera container initially
        this.container.x = this.screenWidth / 2;
        this.container.y = this.screenHeight / 2;
        this.currentX = this.container.x;
        this.currentY = this.container.y;
        
        // Add container to stage (should be at the bottom, before UI)
        this.app.stage.addChildAt(this.container, 0);
        
        // Start update loop
        this.startUpdate();
    }

    /**
     * Set the target container to follow (typically the player)
     */
    public setTarget(target: PIXI.Container): void {
        this.target = target;
    }

    /**
     * Get the current close-up/zoom level based on orientation
     * @returns The close-up value (1.0 = normal, > 1.0 = zoomed in, < 1.0 = zoomed out)
     */
    public getCloseUp(): number {
        return this.getCurrentCloseUp();
    }

    /**
     * Get the current close-up based on screen orientation
     * @returns The close-up value for current orientation
     */
    private getCurrentCloseUp(): number {
        const isLandscape = this.screenWidth > this.screenHeight;
        return isLandscape ? this.closeUpLandscape : this.closeUpPortrait;
    }

    /**
     * Set the close-up/zoom level for current orientation
     * @param value The close-up value (1.0 = normal, > 1.0 = zoomed in, < 1.0 = zoomed out)
     */
    public setCloseUp(value: number): void {
        const isLandscape = this.screenWidth > this.screenHeight;
        if (isLandscape) {
            this.closeUpLandscape = Math.max(0.1, Math.min(5.0, value));
        } else {
            this.closeUpPortrait = Math.max(0.1, Math.min(5.0, value));
        }
        this.updateScale();
        // Recalculate borders if they were set from world bounds
        this.recalculateBorders();
    }

    /**
     * Get the close-up/zoom level for landscape orientation
     * @returns The close-up value for landscape (1.0 = normal, > 1.0 = zoomed in, < 1.0 = zoomed out)
     */
    public getCloseUpLandscape(): number {
        return this.closeUpLandscape;
    }

    /**
     * Set the close-up/zoom level for landscape orientation
     * @param value The close-up value (1.0 = normal, > 1.0 = zoomed in, < 1.0 = zoomed out)
     */
    public setCloseUpLandscape(value: number): void {
        this.closeUpLandscape = Math.max(0.1, Math.min(5.0, value));
        // Update scale if currently in landscape
        if (this.screenWidth > this.screenHeight) {
            this.updateScale();
            this.recalculateBorders();
        }
    }

    /**
     * Get the close-up/zoom level for portrait orientation
     * @returns The close-up value for portrait (1.0 = normal, > 1.0 = zoomed in, < 1.0 = zoomed out)
     */
    public getCloseUpPortrait(): number {
        return this.closeUpPortrait;
    }

    /**
     * Set the close-up/zoom level for portrait orientation
     * @param value The close-up value (1.0 = normal, > 1.0 = zoomed in, < 1.0 = zoomed out)
     */
    public setCloseUpPortrait(value: number): void {
        this.closeUpPortrait = Math.max(0.1, Math.min(5.0, value));
        // Update scale if currently in portrait
        if (this.screenWidth <= this.screenHeight) {
            this.updateScale();
            this.recalculateBorders();
        }
    }

    /**
     * Get the portrait Y offset (how much to move camera up in portrait mode)
     * @returns The Y offset (negative = move camera up, positive = move camera down)
     */
    public getPortraitOffsetY(): number {
        return this.portraitOffsetY;
    }

    /**
     * Set the portrait Y offset (how much to move camera up in portrait mode)
     * @param offsetY The Y offset (negative = move camera up, positive = move camera down)
     */
    public setPortraitOffsetY(offsetY: number): void {
        this.portraitOffsetY = offsetY;
        // Recalculate borders to account for new offset
        if (this.bordersEnabled) {
            this.recalculateBorders();
        }
        // Update camera position if currently in portrait
        if (this.screenWidth <= this.screenHeight && this.target) {
            this.updateForOrientation();
        }
    }

    /**
     * Get the follow speed
     * @returns The follow speed (0-1, higher = faster)
     */
    public getFollowSpeed(): number {
        return this.followSpeed;
    }

    /**
     * Set the follow speed
     * @param speed The follow speed (0-1, higher = faster)
     */
    public setFollowSpeed(speed: number): void {
        this.followSpeed = Math.max(0, Math.min(1, speed));
    }

    /**
     * Set camera borders to limit movement
     * @param minX Minimum X position (in world coordinates relative to camera container)
     * @param maxX Maximum X position (in world coordinates relative to camera container)
     * @param minY Minimum Y position (in world coordinates relative to camera container)
     * @param maxY Maximum Y position (in world coordinates relative to camera container)
     */
    public setBorders(minX: number, maxX: number, minY: number, maxY: number): void {
        this.minX = minX;
        this.maxX = maxX;
        this.minY = minY;
        this.maxY = maxY;
        this.bordersEnabled = true;
    }

    /**
     * Disable camera borders
     */
    public disableBorders(): void {
        this.bordersEnabled = false;
    }

    /**
     * Enable camera borders (if they were previously set)
     */
    public enableBorders(): void {
        this.bordersEnabled = true;
    }

    /**
     * Get camera border values
     */
    public getBorders(): { minX: number; maxX: number; minY: number; maxY: number; enabled: boolean } {
        return {
            minX: this.minX,
            maxX: this.maxX,
            minY: this.minY,
            maxY: this.maxY,
            enabled: this.bordersEnabled
        };
    }

    /**
     * Calculate and set camera borders based on world bounds
     * This prevents the camera from showing empty space beyond the world edges
     * @param worldMinX Minimum X of world in world coordinates
     * @param worldMaxX Maximum X of world in world coordinates
     * @param worldMinY Minimum Y of world in world coordinates
     * @param worldMaxY Maximum Y of world in world coordinates
     */
    public setBordersFromWorldBounds(worldMinX: number, worldMaxX: number, worldMinY: number, worldMaxY: number): void {
        // Store world bounds for later recalculation
        this.storedWorldBounds = { minX: worldMinX, maxX: worldMaxX, minY: worldMinY, maxY: worldMaxY };
        // Calculate screen dimensions in world space (accounting for zoom)
        const closeUp = this.getCurrentCloseUp();
        const screenWidthWorld = this.screenWidth / closeUp;
        const screenHeightWorld = this.screenHeight / closeUp;
        
        // Calculate world dimensions
        const worldWidth = worldMaxX - worldMinX;
        const worldHeight = worldMaxY - worldMinY;
        const worldCenterX = (worldMinX + worldMaxX) / 2;
        const worldCenterY = (worldMinY + worldMaxY) / 2;
        
        // Calculate camera borders
        // Camera position formula: screenX = cameraX + worldX * closeUp
        // To center world point wx on screen: cameraX = screenWidth/2 - wx * closeUp
        
        // Only set borders if world is larger than screen (otherwise no need for borders)
        if (worldWidth > screenWidthWorld) {
            // Calculate camera X when left edge of world is at left edge of screen
            // screenX = 0 when worldX = worldMinX
            // 0 = cameraX + worldMinX * closeUp
            // cameraX = -worldMinX * closeUp
            // But we want to center it, so: cameraX = screenWidth/2 - worldMinX * closeUp
            // However, we need to account for the screen width in world space
            const halfScreenWidthWorld = screenWidthWorld / 2;
            
            // Minimum camera X: when world right edge reaches screen right edge
            // We want worldMaxX to be at most at screenWidth/closeUp from camera center
            this.minX = this.screenWidth / 2 - (worldMaxX - halfScreenWidthWorld) * closeUp;
            
            // Maximum camera X: when world left edge reaches screen left edge
            this.maxX = this.screenWidth / 2 - (worldMinX + halfScreenWidthWorld) * closeUp;
        } else {
            // World is smaller than screen, center it (no movement allowed)
            this.minX = this.screenWidth / 2 - worldCenterX * closeUp;
            this.maxX = this.minX;
        }
        
        if (worldHeight > screenHeightWorld) {
            const halfScreenHeightWorld = screenHeightWorld / 2;
            this.minY = this.screenHeight / 2 - (worldMaxY - halfScreenHeightWorld) * closeUp;
            this.maxY = this.screenHeight / 2 - (worldMinY + halfScreenHeightWorld) * closeUp;
        } else {
            // World is smaller than screen, center it (no movement allowed)
            this.minY = this.screenHeight / 2 - worldCenterY * closeUp;
            this.maxY = this.minY;
        }
        
        // Adjust borders to account for portrait offset if in portrait mode
        const isLandscape = this.screenWidth > this.screenHeight;
        if (!isLandscape) {
            this.minY += this.portraitOffsetY;
            this.maxY += this.portraitOffsetY;
        }
        
        this.bordersEnabled = true;
    }

    /**
     * Recalculate borders from stored world bounds (useful when zoom or screen size changes)
     */
    private recalculateBorders(): void {
        if (this.storedWorldBounds && this.bordersEnabled) {
            this.setBordersFromWorldBounds(
                this.storedWorldBounds.minX,
                this.storedWorldBounds.maxX,
                this.storedWorldBounds.minY,
                this.storedWorldBounds.maxY
            );
        }
    }

    /**
     * Get the camera container (used to add world and player to it)
     */
    public getContainer(): PIXI.Container {
        return this.container;
    }

    /**
     * Resize the camera for new screen dimensions
     */
    public resize(width: number, height: number): void {
        const oldWidth = this.screenWidth;
        const oldHeight = this.screenHeight;
        const wasLandscape = oldWidth > oldHeight;
        
        this.screenWidth = width;
        this.screenHeight = height;
        
        const isLandscape = width > height;
        const orientationChanged = this.previousOrientation !== null && 
            ((wasLandscape && !isLandscape) || (!wasLandscape && isLandscape));
        
        this.previousOrientation = isLandscape ? 'landscape' : 'portrait';
        
        // If orientation changed, recalculate camera position based on target
        // Otherwise, just scale proportionally
        if (orientationChanged && this.target) {
            // Recalculate camera position to follow target with new screen dimensions
            const targetLocalX = this.target.x;
            const targetLocalY = this.target.y;
            const closeUp = this.getCurrentCloseUp();
            
            this.currentX = this.screenWidth / 2 - (targetLocalX * closeUp);
            this.currentY = this.screenHeight / 2 - (targetLocalY * closeUp);
            
            // Apply portrait offset if in portrait mode (move camera up)
            const isLandscape = width > height;
            if (!isLandscape) {
                this.currentY += this.portraitOffsetY;
            }
            
            // Apply borders if enabled (they will clamp the position)
            if (this.bordersEnabled) {
                this.currentX = Math.max(this.minX, Math.min(this.maxX, this.currentX));
                this.currentY = Math.max(this.minY, Math.min(this.maxY, this.currentY));
            }
            
            this.container.x = this.currentX;
            this.container.y = this.currentY;
        } else if (oldWidth > 0 && oldHeight > 0) {
            // No orientation change, just scale proportionally to maintain view
            const scaleX = width / oldWidth;
            const scaleY = height / oldHeight;
            this.currentX = this.currentX * scaleX;
            this.currentY = this.currentY * scaleY;
            this.container.x = this.currentX;
            this.container.y = this.currentY;
        }
        
        // Update scale
        this.updateScale();
        
        // Recalculate borders if they were set from world bounds
        this.recalculateBorders();
        
        // After recalculating borders, ensure camera position is still valid
        if (this.bordersEnabled) {
            this.currentX = Math.max(this.minX, Math.min(this.maxX, this.currentX));
            this.currentY = Math.max(this.minY, Math.min(this.maxY, this.currentY));
            this.container.x = this.currentX;
            this.container.y = this.currentY;
        }
    }

    /**
     * Update the camera scale based on close-up value for current orientation
     */
    public updateScale(): void {
        const closeUp = this.getCurrentCloseUp();
        this.container.scale.set(closeUp);
    }

    /**
     * Update camera for current orientation (scale and position)
     * Useful when initializing or when orientation changes
     */
    public updateForOrientation(): void {
        // Update scale to use correct closeUp for current orientation
        this.updateScale();
        
        // Recalculate borders if they were set from world bounds (this will adjust for portrait offset)
        this.recalculateBorders();
        
        // If target is set, recalculate camera position to center it
        if (this.target) {
            const targetLocalX = this.target.x;
            const targetLocalY = this.target.y;
            const closeUp = this.getCurrentCloseUp();
            
            this.currentX = this.screenWidth / 2 - (targetLocalX * closeUp);
            this.currentY = this.screenHeight / 2 - (targetLocalY * closeUp);
            
            // Apply portrait offset if in portrait mode (move camera up)
            const isLandscape = this.screenWidth > this.screenHeight;
            if (!isLandscape) {
                this.currentY += this.portraitOffsetY;
            }
            
            // Apply borders if enabled (borders are already adjusted for portrait offset)
            if (this.bordersEnabled) {
                this.currentX = Math.max(this.minX, Math.min(this.maxX, this.currentX));
                this.currentY = Math.max(this.minY, Math.min(this.maxY, this.currentY));
            }
            
            // Update camera container position
            this.container.x = this.currentX;
            this.container.y = this.currentY;
        } else {
            // Even without target, apply portrait offset to initial position if in portrait
            const isLandscape = this.screenWidth > this.screenHeight;
            if (!isLandscape) {
                this.currentY += this.portraitOffsetY;
                this.container.y = this.currentY;
            }
        }
    }

    /**
     * Start the update loop that follows the target
     */
    private startUpdate(): void {
        if (this.updateTicker) {
            return; // Already started
        }

        this.updateTicker = (ticker: PIXI.Ticker) => {
            this.update();
        };

        this.app.ticker.add(this.updateTicker);
    }

    /**
     * Stop the update loop
     */
    public stopUpdate(): void {
        if (this.updateTicker) {
            this.app.ticker.remove(this.updateTicker);
            this.updateTicker = null;
        }
    }

    /**
     * Update camera position to follow target
     */
    private update(): void {
        if (!this.target || !this.isFollowingEnabled) {
            return;
        }

        // Get target's local position relative to camera container
        // Since target is a child of camera container, we use its local position
        const targetLocalX = this.target.x;
        const targetLocalY = this.target.y;
        const closeUp = this.getCurrentCloseUp();

        // Calculate desired camera position to center target on screen
        // When camera is at (cx, cy) and scaled by closeUp, target's screen position is:
        // screenX = cx + targetLocalX * closeUp
        // To center: screenX = screenWidth / 2
        // Therefore: cx = screenWidth / 2 - targetLocalX * closeUp
        let desiredX = this.screenWidth / 2 - (targetLocalX * closeUp);
        let desiredY = this.screenHeight / 2 - (targetLocalY * closeUp);
        
        // Apply portrait offset if in portrait mode (move camera up)
        const isLandscape = this.screenWidth > this.screenHeight;
        if (!isLandscape) {
            desiredY += this.portraitOffsetY;
        }

        // Apply borders if enabled
        if (this.bordersEnabled) {
            desiredX = Math.max(this.minX, Math.min(this.maxX, desiredX));
            desiredY = Math.max(this.minY, Math.min(this.maxY, desiredY));
        }

        // Smooth interpolation for following
        this.currentX += (desiredX - this.currentX) * this.followSpeed;
        this.currentY += (desiredY - this.currentY) * this.followSpeed;

        // Clamp final position to borders (in case interpolation went outside)
        if (this.bordersEnabled) {
            this.currentX = Math.max(this.minX, Math.min(this.maxX, this.currentX));
            this.currentY = Math.max(this.minY, Math.min(this.maxY, this.currentY));
        }

        // Update camera container position
        this.container.x = this.currentX;
        this.container.y = this.currentY;
    }

    /**
     * Immediately snap the camera to the target (no smoothing)
     */
    public snapToTarget(): void {
        if (!this.target) {
            return;
        }

        const targetLocalX = this.target.x;
        const targetLocalY = this.target.y;
        const closeUp = this.getCurrentCloseUp();

        this.currentX = this.screenWidth / 2 - (targetLocalX * closeUp);
        this.currentY = this.screenHeight / 2 - (targetLocalY * closeUp);
        
        // Apply portrait offset if in portrait mode (move camera up)
        const isLandscape = this.screenWidth > this.screenHeight;
        if (!isLandscape) {
            this.currentY += this.portraitOffsetY;
        }

        // Apply borders if enabled
        if (this.bordersEnabled) {
            this.currentX = Math.max(this.minX, Math.min(this.maxX, this.currentX));
            this.currentY = Math.max(this.minY, Math.min(this.maxY, this.currentY));
        }

        this.container.x = this.currentX;
        this.container.y = this.currentY;
    }

    /**
     * Temporarily disable camera following
     */
    public disableFollowing(): void {
        this.isFollowingEnabled = false;
    }

    /**
     * Enable camera following
     */
    public enableFollowing(): void {
        this.isFollowingEnabled = true;
    }

    /**
     * Animate camera to a specific X position
     * @param targetX Target X position
     * @param duration Duration in milliseconds
     * @param onComplete Callback when animation completes
     */
    public animateToX(targetX: number, duration: number, onComplete?: () => void): void {
        const startX = this.currentX;
        const startTime = Date.now();
        
        console.log(`animateToX: Starting from ${startX} to ${targetX} over ${duration}ms`);
        
        // Store reference to callback for cleanup
        let tickerCallback: (() => void) | null = null;
        
        tickerCallback = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Use easing function (ease-in-out for smooth animation)
            const easedProgress = progress < 0.5
                ? 2 * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;
            
            // Calculate new position
            let newX = startX + (targetX - startX) * easedProgress;
            
            // Don't clamp during animation - allow movement to target
            // Only clamp at the very end if needed
            this.currentX = newX;
            this.container.x = this.currentX;
            
            if (progress >= 1) {
                // Final position - apply borders if needed
                if (this.bordersEnabled) {
                    this.currentX = Math.max(this.minX, Math.min(this.maxX, targetX));
                } else {
                    this.currentX = targetX;
                }
                this.container.x = this.currentX;
                
                console.log(`animateToX: Completed, final position ${this.currentX}`);
                
                // Remove ticker callback
                if (tickerCallback) {
                    this.app.ticker.remove(tickerCallback);
                    tickerCallback = null;
                }
                
                if (onComplete) {
                    onComplete();
                }
            }
        };
        
        this.app.ticker.add(tickerCallback);
    }

    /**
     * Get the duration for moving to the right edge during startup animation
     * @returns Duration in milliseconds
     */
    public getStartupAnimationMoveRightDuration(): number {
        return this.startupAnimationMoveRightDuration;
    }

    /**
     * Set the duration for moving to the right edge during startup animation
     * @param duration Duration in milliseconds
     */
    public setStartupAnimationMoveRightDuration(duration: number): void {
        this.startupAnimationMoveRightDuration = Math.max(0, duration);
    }

    /**
     * Get the delay before moving back to player during startup animation
     * @returns Delay in milliseconds
     */
    public getStartupAnimationDelayBeforeReturn(): number {
        return this.startupAnimationDelayBeforeReturn;
    }

    /**
     * Set the delay before moving back to player during startup animation
     * @param delay Delay in milliseconds
     */
    public setStartupAnimationDelayBeforeReturn(delay: number): void {
        this.startupAnimationDelayBeforeReturn = Math.max(0, delay);
    }

    /**
     * Get the duration for moving back to player during startup animation
     * @returns Duration in milliseconds
     */
    public getStartupAnimationReturnDuration(): number {
        return this.startupAnimationReturnDuration;
    }

    /**
     * Set the duration for moving back to player during startup animation
     * @param duration Duration in milliseconds
     */
    public setStartupAnimationReturnDuration(duration: number): void {
        this.startupAnimationReturnDuration = Math.max(0, duration);
    }

    /**
     * Perform startup animation: move to right edge, then back to player
     */
    public performStartupAnimation(): void {
        if (!this.target || !this.bordersEnabled) {
            console.warn('Camera startup animation: target or borders not available');
            return;
        }

        // Disable following
        this.disableFollowing();

        // Store player position for return
        const targetLocalX = this.target.x;
        const targetLocalY = this.target.y;
        const closeUp = this.getCurrentCloseUp();
        
        // Calculate player-centered X and Y position
        let playerX = this.screenWidth / 2 - (targetLocalX * closeUp);
        const isLandscape = this.screenWidth > this.screenHeight;
        let playerY = this.screenHeight / 2 - (targetLocalY * closeUp);
        if (!isLandscape) {
            playerY += this.portraitOffsetY;
        }
        
        // Apply borders to player position
        if (this.bordersEnabled) {
            playerX = Math.max(this.minX, Math.min(this.maxX, playerX));
            playerY = Math.max(this.minY, Math.min(this.maxY, playerY));
        }

        // Ensure Y is set correctly
        this.currentY = playerY;
        this.container.y = this.currentY;

        // Check if we can actually move (maxX should be different from current position)
        const startX = this.currentX;
        let targetX = this.maxX;
        
        console.log(`Camera borders: minX=${this.minX}, maxX=${this.maxX}, currentX=${startX}`);
        
        // If maxX equals minX, the world is smaller than screen - use a fixed offset instead
        if (Math.abs(this.maxX - this.minX) < 1) {
            // World is smaller than screen, move by a fixed amount (e.g., 200 pixels)
            targetX = startX + 200;
            console.log('Camera: World smaller than screen, using fixed offset');
        } else if (this.maxX <= startX) {
            // maxX is not to the right, check if minX is to the left
            if (this.minX < startX) {
                // Move to left edge instead
                targetX = this.minX;
                console.log('Camera: maxX not to the right, moving to minX instead');
            } else {
                // Both edges are to the right of current position, use maxX
                console.log('Camera: maxX is to the left, but using it anyway');
            }
        }

        // Only animate if there's a meaningful difference
        if (Math.abs(targetX - startX) < 1) {
            console.warn('Camera: No movement needed, target equals current position');
            this.enableFollowing();
            return;
        }

        console.log(`Camera animation: Moving from ${startX} to ${targetX}, then back to ${playerX}`);

        // Move to right edge (targetX) - maintain Y position
        this.animateToX(targetX, this.startupAnimationMoveRightDuration, () => {
            // Wait for delay before moving back
            setTimeout(() => {
                // Move back to player
                this.animateToX(playerX, this.startupAnimationReturnDuration, () => {
                    // Ensure final Y position is correct
                    this.currentY = playerY;
                    this.container.y = this.currentY;
                    // Re-enable following
                    this.enableFollowing();
                    console.log('Camera animation: Complete, following re-enabled');
                });
            }, this.startupAnimationDelayBeforeReturn);
        });
    }
}

