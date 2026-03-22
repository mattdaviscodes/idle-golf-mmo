import fs from "fs";

const WORLD_SIZE = 100; // 100x100 grid
const TICK_DURATION_MS = 1000;

type Position = {
  x: number;
  y: number;
};

type Ant = {
  position: Position;
};

function getRandomPositionInWorld(): Position {
  const x = Math.floor(Math.random() * WORLD_SIZE);
  const y = Math.floor(Math.random() * WORLD_SIZE);

  return { x, y };
}

const UP = 0;
const DOWN = 1;
const LEFT = 2;
const RIGHT = 3;
function moveAnt(ant: Ant): void {
  const direction = Math.floor(Math.random() * 4); // Random 0-3 inclusive

  switch (direction) {
    case UP:
      ant.position.y = Math.max(0, ant.position.y - 1);
      break;
    case DOWN:
      ant.position.y = Math.min(WORLD_SIZE, ant.position.y + 1);
      break;
    case RIGHT:
      ant.position.x = Math.min(WORLD_SIZE, ant.position.x + 1);
      break;
    case LEFT:
      ant.position.x = Math.max(0, ant.position.x - 1);
      break;
    default:
      console.error("You dun fukd up");
      break;
  }

  console.log(`Ant moved to ${ant.position.x}, ${ant.position.y}`);
}

function saveGameState(ant: Ant) {
  try {
    fs.writeFileSync(
      "ant-farm/server/game-state.json",
      JSON.stringify(ant, null, 2),
    );
  } catch (e) {
    console.error(e);
  }
}

function main() {
  const ant: Ant = { position: getRandomPositionInWorld() };

  console.log(`Ant started at ${ant.position.x}, ${ant.position.y}`);

  setInterval(() => {
    moveAnt(ant);
    saveGameState(ant);
  }, TICK_DURATION_MS);
}

main();

