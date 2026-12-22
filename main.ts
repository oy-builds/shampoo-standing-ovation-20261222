import { mkdirSync, writeFileSync } from "node:fs";

const excuse: string =
  "Sorry, I gave you a brilliant reply in the shower, got a standing ovation from the shampoo bottles, and forgot to perform it by text.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
