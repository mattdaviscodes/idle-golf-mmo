import { GameObjects, Scene } from "phaser";

export class Golfer {
  private readonly scene: Scene;

  private readonly sprite: GameObjects.Arc;
  private readonly ball: GameObjects.Arc;

  constructor(scene: Scene) {
    this.scene = scene;

    this.sprite = this.scene.add.circle(210, 535, 3, 0xff0000);
    this.ball = this.scene.add.circle(210, 540, 2, 0xffffff);
  }

  update() {}
}

