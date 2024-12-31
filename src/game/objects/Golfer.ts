import { GameObjects, Scene } from "phaser";
import { GolfBall } from "./GolfBall";
import { COLORS } from "../constants/colors";

const DRIVE_DISTANCE = 500;
const DRIVE_AIM_DIAMETER = 20;
const START_LOCATION: Coordinate = { x: 210, y: 535 };
const SPRITE_SIZE = 3;
const SPRITE_COLOR = COLORS.RED;

type Coordinate = {
  x: number;
  y: number;
};

export class Golfer {
  private readonly scene: Scene;
  private readonly sprite: GameObjects.Arc;
  private readonly hole: GameObjects.Arc;
  private readonly ball: GolfBall;
  private readonly location: Coordinate;

  private state: "ball-moving" | "ball-stopped" | "hitting" | "walking";

  constructor(scene: Scene, onHoleComplete: () => void) {
    this.scene = scene;

    this.sprite = this.scene.add.circle(
      START_LOCATION.x,
      START_LOCATION.y,
      SPRITE_SIZE,
      SPRITE_COLOR
    );
    this.hole = this.scene.add.circle(1600, 580, 2, 0x000000);
    this.scene.physics.add.existing(this.hole);
    this.ball = new GolfBall(this.scene);
    this.location = START_LOCATION;

    this.scene.physics.add.existing(this.ball.getSprite());
    this.scene.physics.add.collider(
      this.ball.getSprite(),
      this.hole,
      onHoleComplete
    );

    this.state = "hitting";
  }

  hitBall() {
    const graphics = this.scene.add.graphics();

    const ballX = this.ball.getSprite().x;
    const ballY = this.ball.getSprite().y;

    // find line between ball and hole
    const lineBetween = new Phaser.Geom.Line(
      ballX,
      ballY,
      this.hole.x,
      this.hole.y
    );
    const lineLength = Phaser.Geom.Line.Length(lineBetween);

    // get point DRIVE_DISTANCE pixels along line
    const aimPoint =
      lineLength > DRIVE_DISTANCE
        ? lineBetween.getPoints(0, DRIVE_DISTANCE)[1]
        : lineBetween.getPointB();

    // aim circle - ball destination can be anywhere in this circle
    const aimCircle = new Phaser.Geom.Circle(
      aimPoint.x,
      aimPoint.y,
      DRIVE_AIM_DIAMETER
    );

    // random point within aim circle where ball will actually land
    const destination = Phaser.Geom.Circle.Random(aimCircle);

    graphics
      .lineStyle(1, COLORS.GREEN, 1)
      .strokeCircleShape(aimCircle)
      .fillPointShape(destination);

    this.ball.registerHit(destination, () => {
      this.setState("ball-stopped");
    });
  }

  walkToBall() {
    const ballX = this.ball.getSprite().x;
    const ballY = this.ball.getSprite().y;

    this.scene.tweens.add({
      targets: this.sprite,
      x: ballX,
      y: ballY - 5,
      duration: 5000,
      ease: "Linear",
      onComplete: () => {
        this.setState("hitting");
      },
    });
  }

  setState(state: "ball-moving" | "ball-stopped" | "hitting" | "walking") {
    console.log(`STATE CHANGE: ${this.state} -> ${state}`);
    this.state = state;
  }

  update() {
    switch (this.state) {
      case "hitting":
        this.hitBall();
        this.setState("ball-moving");
        break;
      case "ball-moving":
        // do nothing
        break;
      case "ball-stopped":
        this.walkToBall();
        this.setState("walking");
        break;
      case "walking":
        // do nothing
        break;
    }

    this.ball.update();
  }
}

