/**
 * Authentic Multi-Channel Audio Pool
 * Strictly plays assets/select.mp3 for ALL clicks/confirms/AOA cues and assets/hover.mp3 for hover.
 */
const SELECT_POOL_SIZE = 6;
const HOVER_POOL_SIZE = 4;

class P3AudioEngine {
  private selectPool: HTMLAudioElement[] = [];
  private hoverPool: HTMLAudioElement[] = [];
  private bgm: HTMLAudioElement | null = null;
  private selectIdx = 0;
  private hoverIdx = 0;
  private bgmOn = false;
  private initialized = false;

  private ensureInit() {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;

    const base = import.meta.env.BASE_URL;
    this.selectPool = Array.from({ length: SELECT_POOL_SIZE }, () => {
      const a = new Audio(`${base}assets/select.mp3`);
      a.preload = 'auto';
      a.volume = 0.65;
      return a;
    });

    this.hoverPool = Array.from({ length: HOVER_POOL_SIZE }, () => {
      const a = new Audio(`${base}assets/hover.mp3`);
      a.preload = 'auto';
      a.volume = 0.42;
      return a;
    });

    this.bgm = new Audio(`${base}assets/lobby.mp3`);
    this.bgm.loop = true;
    this.bgm.preload = 'auto';
    this.bgm.volume = 0.4;
  }

  public playSelect() {
    this.ensureInit();
    try {
      const sfx = this.selectPool[this.selectIdx];
      this.selectIdx = (this.selectIdx + 1) % SELECT_POOL_SIZE;
      sfx.currentTime = 0;
      sfx.volume = 0.65;
      void sfx.play().catch(() => {});
    } catch {
      // Ignore autoplay blocks prior to gesture
    }
  }

  public playHover() {
    this.ensureInit();
    try {
      const sfx = this.hoverPool[this.hoverIdx];
      this.hoverIdx = (this.hoverIdx + 1) % HOVER_POOL_SIZE;
      sfx.currentTime = 0;
      sfx.volume = 0.42;
      void sfx.play().catch(() => {});
    } catch {
      // Ignore autoplay blocks
    }
  }

  public async toggleBgm(): Promise<boolean> {
    this.ensureInit();
    if (!this.bgm) return false;
    if (this.bgmOn) {
      this.bgm.pause();
      this.bgmOn = false;
      return false;
    }
    try {
      await this.bgm.play();
      this.bgmOn = true;
      return true;
    } catch {
      this.bgmOn = false;
      return false;
    }
  }

  public isBgmPlaying(): boolean {
    return this.bgmOn;
  }
}

export const p3Audio = new P3AudioEngine();
