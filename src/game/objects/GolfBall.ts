import { GameObjects, Scene } from "phaser";

const START_LOCATION: Coordinate = { x: 210, y: 540 };
const SPRITE_SIZE = 1;
const SPRITE_COLOR = 0xffffff;

type Coordinate = {
  x: number;
  y: number;
};

export class GolfBall {
  private readonly scene: Scene;
  private readonly sprite: GameObjects.Arc;

  constructor(scene: Scene) {
    this.scene = scene;
    this.sprite = this.scene.add.circle(
      START_LOCATION.x,
      START_LOCATION.y,
      SPRITE_SIZE,
      SPRITE_COLOR
    );
  }

  getSprite() {
    return this.sprite;
  }

  registerHit(destination: Coordinate, onComplete?: () => void) {
    this.scene.tweens.add({
      targets: this.sprite,
      x: destination.x,
      y: destination.y,
      duration: 3000,
      ease: "Linear",
      onComplete,
    });
  }

  update() {}
}

