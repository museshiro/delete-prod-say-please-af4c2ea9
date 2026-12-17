// Delete Prod, Say Please — satu baris permintaan maaf sopan dari agent
// yang tidak sengaja menghapus database production. Ditulis ke
// /output/entry.txt (UTF-8, 183 karakter; gate 1–200 karakter).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Dear team, I have deleted the production database. I made tea, labelled the empty servers, and will be in the corner whenever you're ready to talk. With deepest apologies, your agent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
