import { EventBus } from "../EventBus";
import { Scene } from "phaser";
import { Golfer } from "../objects/Golfer";

export class Game extends Scene {
  camera: Phaser.Cameras.Scene2D.Camera;
  background: Phaser.GameObjects.Image;

  ui: Phaser.GameObjects.Container;

  golfer: Golfer;
  hole: Phaser.GameObjects.Arc;

  holeComplete: boolean;
  paused: boolean;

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

  makeUi() {
    const handlePaused = () => {
      this.paused = !this.paused;
      this.paused ? this.tweens.pauseAll() : this.tweens.resumeAll();
      text.setText(this.paused ? "Resume" : "Pause");
    };

    this.ui = this.add.container(100, 100);

    const text = this.add
      .text(0, 0, "Pause", {
        font: "24px Arial",
        color: "#000000",
        backgroundColor: "lightblue",
        padding: { x: 10, y: 5 },
        wordWrap: { width: 200 },
      })
      .setInteractive()
      .on("pointerup", handlePaused);

    this.ui.add(text);
  }

  create() {
    this.camera = this.cameras.main;

    this.background = this.add.image(
      this.camera.centerX,
      this.camera.centerY,
      "background"
    );

    this.makeUi();

    this.holeComplete = false;
    this.paused = true;

    this.hole = this.add.circle(1600, 580, 3, 0x000000);
    this.golfer = new Golfer(this, () => this.handleHoleComplete());

    EventBus.emit("current-scene-ready", this);
  }

  update() {
    console.log("this.paused", this.paused);
    if (!this.paused && !this.holeComplete) {
      this.golfer.update();
    }
  }
}

