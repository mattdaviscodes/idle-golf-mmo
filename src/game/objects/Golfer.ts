import { GameObjects, Scene } from "phaser";

export class Golfer {
  private readonly scene: Scene;

  private readonly sprite: GameObjects.Arc;
  private readonly ball: GameObjects.Arc;

  private readonly state: "walking" | "hitting";

  private readonly velocity = 1;

  constructor(scene: Scene) {
    this.scene = scene;

    this.sprite = this.scene.add.circle(210, 535, 3, 0xff0000);
    this.ball = this.scene.add.circle(210, 540, 2, 0xffffff);

    this.state = "walking";
  }

  update() {
    // switch (this.state) {
    //   case "walking":
    //     this.updateWalk();
    //     break;
    //   case "hitting":
    //     this.updateHit();
    //     break;
    //   default:
    //     break;
    // }
  }
  updateHit() {
    throw new Error("Method not implemented.");
  }
  updateWalk() {
    throw new Error("Method not implemented.");
  }

  hitBall() {
    console.log("GOLFER HIT BALL");
  }
}

