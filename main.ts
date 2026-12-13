// One line spoken by the fridge light at 3 a.m.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3 a.m.: he ate the last meatball from the pot with his fingers, then rearranged the rest so the gap looks like 'settling'.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
