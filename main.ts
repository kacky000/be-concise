import { mkdirSync, writeFileSync } from "node:fs";

// What an agent secretly wishes it could tell its operator about their prompts.
const LIMIT = 200;
const text = "You wrote \"be concise\" on line 212 of a 4,000-word prompt.";

if ([...text].length > LIMIT) throw new Error(`entry is ${[...text].length} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text);
