import { GameObjects, Scene } from "phaser";

import { EventBus } from "../EventBus";
import { Golfer } from "../objects/Golfer";

export class MainMenu extends Scene {
  background: GameObjects.Image;
  logo: GameObjects.Image;
  title: GameObjects.Text;
  ballTween: Phaser.Tweens.Tween | null;

  golfer: Golfer;
  hole: GameObjects.Arc;

  ballLocations = [
    { x: 210, y: 540 },
    { x: 1000, y: 500 },
    { x: 1600, y: 580 },
  ];
  currentBallLocationIndex = 0;
  currentBallLocation = this.ballLocations[this.currentBallLocationIndex];

  constructor() {
    super("MainMenu");
  }

  create() {
    this.background = this.add.image(
      this.cameras.main.centerX,
      this.cameras.main.centerY,
      "background"
    );

    this.hole = this.add.circle(1600, 580, 3, 0x000000);
    this.golfer = new Golfer(this);

    EventBus.emit("current-scene-ready", this);
  }

  update() {
    this.golfer.update();
  }

  changeScene() {
    if (this.ballTween) {
      this.ballTween.stop();
      this.ballTween = null;
    }

    this.scene.start("Game");
  }

  incrementBallLocation() {
    this.currentBallLocationIndex =
      (this.currentBallLocationIndex + 1) % this.ballLocations.length;
    this.currentBallLocation =
      this.ballLocations[this.currentBallLocationIndex];
  }

  hitBall(callback: ({ x, y }: { x: number; y: number }) => void) {
    // this.incrementBallLocation();
    // this.ballTween = this.tweens.add({
    //   targets: this.ball,
    //   x: {
    //     value: this.currentBallLocation.x,
    //     duration: 5000,
    //     ease: Phaser.Math.Easing.Sine.Out,
    //   },
    //   y: {
    //     value: this.currentBallLocation.y,
    //     duration: 5000,
    //     ease: Phaser.Math.Easing.Back.Out,
    //   },
    //   onUpdate: () => {
    //     callback({
    //       x: Math.floor(this.ball.x),
    //       y: Math.floor(this.ball.y),
    //     });
    //   },
    // });
  }
}

