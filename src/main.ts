import Phaser from 'phaser';
import { BootScene } from './game/scenes/boot-scene';
import './style.css';

const status = document.querySelector<HTMLParagraphElement>('#status')!;
const startButton = document.querySelector<HTMLButtonElement>('#start')!;

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: 960,
  height: 540,
  backgroundColor: '#dceca9',
  pixelArt: true,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [
    new BootScene(
      (start) => {
        status.textContent = 'Ready to start.';
        startButton.disabled = false;
        startButton.addEventListener('click', () => {
          start();
          startButton.disabled = true;
          status.textContent = 'Sol is ready for a walk.';
        }, { once: true });
      },
      () => {
        status.textContent = 'Sol’s sprite could not load. Refresh the page to try again.';
      },
    ),
  ],
});
