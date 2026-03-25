import bgmAudio from 'assets/sound/bgm.mp3';
import wowSoundEffect from 'assets/sound/anime-wow-sound-effect.mp3';
import pointSoundEffect from 'assets/sound/point.mp3';
import winSoundEffect from 'assets/sound/win.mp3';
import notifSoundEffect from 'assets/sound/notif.mp3';

export class AudioManager {
  private bgm: HTMLAudioElement | null = null;
  private volume: number = 0.3; // Volume range: 0.0 to 1.0
  private hasStarted: boolean = false;
  private userInteractionHandler: (() => void) | null = null;

  /**
   * Initialize the audio manager and start playing background music
   */
  public init(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        // Create audio element for background music
        this.bgm = new Audio(bgmAudio);
        this.bgm.loop = true;
        this.bgm.volume = this.volume;
        
        // Set up event listeners
        this.bgm.addEventListener('canplaythrough', () => {
          // Try to start playing when ready
          this.bgm?.play()
            .then(() => {
              this.hasStarted = true;
              this.removeUserInteractionListener();
            })
            .catch((error) => {
              // Audio autoplay is blocked by browser policy
              // Set up listener for user interaction to start audio
              this.setupUserInteractionListener();
            });
          resolve();
        });

        this.bgm.addEventListener('error', (error) => {
          console.error('Error loading background music:', error);
          reject(error);
        });

        // Preload the audio
        this.bgm.load();
      } catch (error) {
        console.error('Error initializing AudioManager:', error);
        reject(error);
      }
    });
  }

  /**
   * Set the volume (0.0 to 1.0)
   */
  public setVolume(volume: number): void {
    // Clamp volume between 0 and 1
    this.volume = Math.max(0, Math.min(1, volume));
    
    // Update background music volume
    if (this.bgm) {
      this.bgm.volume = this.volume;
    }
  }

  /**
   * Get the current volume (0.0 to 1.0)
   */
  public getVolume(): number {
    return this.volume;
  }

  /**
   * Play the background music
   */
  public playBGM(): void {
    if (this.bgm) {
      this.bgm.play()
        .then(() => {
          this.hasStarted = true;
          this.removeUserInteractionListener();
        })
        .catch((error) => {
          console.warn('Could not play background music:', error);
          // If manual play fails, set up interaction listener
          if (!this.hasStarted) {
            this.setupUserInteractionListener();
          }
        });
    }
  }

  /**
   * Pause the background music
   */
  public pauseBGM(): void {
    if (this.bgm) {
      this.bgm.pause();
    }
  }

  /**
   * Stop the background music
   */
  public stopBGM(): void {
    if (this.bgm) {
      this.bgm.pause();
      this.bgm.currentTime = 0;
    }
  }

  /**
   * Resume the background music
   */
  public resumeBGM(): void {
    if (this.bgm) {
      this.bgm.play()
        .then(() => {
          this.hasStarted = true;
          this.removeUserInteractionListener();
        })
        .catch((error) => {
          console.warn('Could not resume background music:', error);
        });
    }
  }

  /**
   * Set up listener for user interaction to start audio playback
   */
  private setupUserInteractionListener(): void {
    if (this.userInteractionHandler || this.hasStarted) {
      return; // Already set up or already started
    }

    this.userInteractionHandler = () => {
      if (!this.hasStarted && this.bgm) {
        this.bgm.play()
          .then(() => {
            this.hasStarted = true;
            this.removeUserInteractionListener();
          })
          .catch((error) => {
            console.warn('Could not start audio on user interaction:', error);
          });
      }
    };

    // Listen for various user interaction events
    const events = ['click', 'touchstart', 'keydown', 'mousedown'];
    events.forEach(event => {
      document.addEventListener(event, this.userInteractionHandler!, { once: false, passive: true });
    });
  }

  /**
   * Remove user interaction listener (called after audio starts)
   */
  private removeUserInteractionListener(): void {
    if (this.userInteractionHandler) {
      const events = ['click', 'touchstart', 'keydown', 'mousedown'];
      events.forEach(event => {
        document.removeEventListener(event, this.userInteractionHandler!);
      });
      this.userInteractionHandler = null;
    }
  }

  /**
   * Play a sound effect
   */
  public playSoundEffect(audioPath: string, volume: number = 1.0): void {
    try {
      const audio = new Audio(audioPath);
      audio.volume = Math.max(0, Math.min(1, volume));
      audio.play().catch((error) => {
        console.warn('Could not play sound effect:', error);
      });
    } catch (error) {
      console.warn('Error creating sound effect:', error);
    }
  }

  /**
   * Play the "wow" sound effect
   */
  public playWowSound(): void {
    this.playSoundEffect(wowSoundEffect, 1.0);
  }

  /**
   * Play the "point" sound effect
   */
  public playPointSound(): void {
    this.playSoundEffect(pointSoundEffect, 1.0);
  }

  /**
   * Play the "win" sound effect
   */
  public playWinSound(): void {
    this.playSoundEffect(winSoundEffect, 1.0);
  }

  /**
   * Play the "notif" sound effect
   */
  public playNotifSound(): void {
    this.playSoundEffect(notifSoundEffect, 1.0);
  }
}

