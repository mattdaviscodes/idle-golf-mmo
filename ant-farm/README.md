# Ant Farm

This is just a test. I want to see how I would run a headless simulation where various characters/bots/ants move about a pre-defined area and how I might then prop up a UI which displays the current state of the world and update live. This is supposed to be a proof-of-concept for how the golf game might work.

## Running

To get this to run, you need to start three different services. I was using these commands (in different terminals).


```
node --no-warnings ant-farm/server/main.ts
node ant-farm/server/api.ts
yarn dev
```