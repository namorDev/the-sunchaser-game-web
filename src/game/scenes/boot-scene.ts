import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor(
    private readonly onReady: (start: () => void) => void,
    private readonly onAssetError: () => void,
  ) {
    super('boot');
  }

  preload(): void {
    this.load.image('sol', `${import.meta.env.BASE_URL}assets/sol.png`);
  }

  create(): void {
    if (!this.textures.exists('sol')) {
      this.onAssetError();
      return;
    }

    this.onReady(() => {
      this.add.image(this.scale.width / 2, this.scale.height / 2, 'sol').setScale(3);
    });
  }
}
