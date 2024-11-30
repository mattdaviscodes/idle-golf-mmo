import { EventBus } from "../EventBus";
import { Scene } from "phaser";
import { Golfer } from "../objects/Golfer";

export class Game extends Scene {
  camera: Phaser.Cameras.Scene2D.Camera;
  background: Phaser.GameObjects.Image;

  golfer: Golfer;
  hole: Phaser.GameObjects.Arc;

  ballLocations = [
    { x: 210, y: 540 },
    { x: 1000, y: 500 },
    { x: 1600, y: 580 },
  ];
  currentBallLocationIndex = 0;
  currentBallLocation = this.ballLocations[this.currentBallLocationIndex];

  constructor() {
    super("Game");
  }

  create() {
    this.camera = this.cameras.main;

    this.background = this.add.image(
      this.camera.centerX,
      this.camera.centerY,
      "background"
    );

    this.hole = this.add.circle(1600, 580, 3, 0x000000);
    this.golfer = new Golfer(this);

    EventBus.emit("current-scene-ready", this);
  }

  update() {
    this.golfer.update();
  }
}

