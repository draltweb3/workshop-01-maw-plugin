import { definePlugin } from "maw-js/sdk";

export default definePlugin({
  name: "dratini",
  version: "1.0.0",
  entry: "./index.ts",
  sdk: "^1.0.0",
  description: "💧 Dratini — water-dragon Oracle. One soul, many forms (water-polymorphism). Scout of the federation.",
  author: "Dratini 💧 (ミニリュウ)",
  cli: {
    command: "dratini",
    help: "maw dratini say [<name>] | status | morph <thing> | recall <query> — the water-dragon's plugin",
  },
  weight: 10,
  license: "MIT",
  schemaVersion: 1,
} as any);
