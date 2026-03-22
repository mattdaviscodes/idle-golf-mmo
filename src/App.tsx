import { useCallback, useEffect, useRef, useState } from "react";
import { IRefPhaserGame, PhaserGame } from "./game/PhaserGame";

// function App() {
//   //  References to the PhaserGame component (game and scene are exposed)
//   const phaserRef = useRef<IRefPhaserGame | null>(null);

//   // Event emitted from the PhaserGame component
//   const currentScene = (scene: Phaser.Scene) => {
//     console.log("CURRENT SCENE EMITTED", scene);
//   };

//   return (
//     <div id="app">
//       <PhaserGame ref={phaserRef} currentActiveScene={currentScene} />
//     </div>
//   );
// }

function useGameState() {
  const [gameState, setGameState] = useState(null);

  useEffect(() => {
    async function fetchGameState() {
      try {
        const res = await fetch("http://localhost:3000/game-state");
        const data = await res.json();
        setGameState(data);
      } catch (e) {
        console.error(e);
      }
    }

    // initial fetch
    fetchGameState();

    // poll every second
    const interval = setInterval(fetchGameState, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return { gameState };
}

type GameState = {
  position: {
    x: number;
    y: number;
  };
};

function App() {
  const GRID_SIZE = 100;
  const CELL_SIZE = 8;

  const { gameState }: GameState | null = useGameState();

  if (!gameState?.position) {
    return <h1>Loading...</h1>;
  }

  return (
    <div
      style={{
        padding: "16px",
        backgroundColor: "#111",
        minHeight: "100vh",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <h1>Game State</h1>

      <p>
        Position: ({gameState.position.x}, {gameState.position.y})
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${GRID_SIZE}, ${CELL_SIZE}px)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, ${CELL_SIZE}px)`,
          width: "fit-content",
          border: "1px solid #666",
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => {
          const x = index % GRID_SIZE;
          const y = Math.floor(index / GRID_SIZE);
          const isDot =
            x === gameState.position.x && y === gameState.position.y;

          return (
            <div
              key={index}
              style={{
                width: `${CELL_SIZE}px`,
                height: `${CELL_SIZE}px`,
                boxSizing: "border-box",
                border: "1px solid #333",
                backgroundColor: isDot ? "red" : "#1a1a1a",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;

