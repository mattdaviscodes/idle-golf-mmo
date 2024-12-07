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

  constructor(scene: Scene) {
    this.scene = scene;

    this.sprite = this.scene.add.circle(
      START_LOCATION.x,
      START_LOCATION.y,
      SPRITE_SIZE,
      SPRITE_COLOR
    );
    this.hole = this.scene.add.circle(1600, 580, 2, 0x000000);
    this.ball = new GolfBall(this.scene);
    this.location = START_LOCATION;

    this.hitBall();
  }

  hitBall() {
    const graphics = this.scene.add.graphics();

    const ballX = this.ball.getSprite().x;
    const ballY = this.ball.getSprite().y;

    // find line between ball and hole
    const lineBetween = new Phaser.Geom.Line(ballX, ballY, 1600, 580);

    // get point DRIVE_DISTANCE pixels along line
    const aimPoint = lineBetween.getPoints(0, DRIVE_DISTANCE)[1];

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

    this.ball.registerHit(destination);
  }

  update() {
    this.ball.update();
  }
}

