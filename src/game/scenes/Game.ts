import { EventBus } from "../EventBus";
import { Scene } from "phaser";
import { Golfer } from "../objects/Golfer";

export class Game extends Scene {
  camera: Phaser.Cameras.Scene2D.Camera;
  background: Phaser.GameObjects.Image;

  golfer: Golfer;
  hole: Phaser.GameObjects.Arc;

  holeComplete: boolean;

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

  handleHoleComplete() {
    console.log("HOLE COMPLETE");
    this.holeComplete = true;
  }

  create() {
    this.camera = this.cameras.main;

    this.background = this.add.image(
      this.camera.centerX,
      this.camera.centerY,
      "background"
    );

    this.holeComplete = false;

    this.hole = this.add.circle(1600, 580, 3, 0x000000);
    this.golfer = new Golfer(this, () => this.handleHoleComplete());

    EventBus.emit("current-scene-ready", this);
  }

  update() {
    if (!this.holeComplete) {
      this.golfer.update();
    }
  }
}

