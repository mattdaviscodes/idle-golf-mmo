import express from "express";
import { readFileSync } from "fs";
import cors from "cors";

const app = express();
const port = 3000;

app.use(
  cors({
    origin: "http://localhost:8080",
  }),
);

app.get("/game-state", (req, res) => {
  try {
    const data = readFileSync("ant-farm/server/game-state.json", "utf8");
    res.json(JSON.parse(data));
  } catch (e) {
    res.status(500).send("Error reading game state file");
  }
});

app.listen(port, () => {
  console.log("example app listening on port 3000");
});

