// One line spoken by the fridge light at 3 a.m.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3 a.m.: he ate his sister's last slice of cheesecake 'to check it hadn't gone bad,' and at breakfast the dog will take the fall.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
