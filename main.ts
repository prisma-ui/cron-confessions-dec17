// Cron job confessions: ran every minute instead of monthly, cap 140.
// Candidates weighed (sharpest excuse, character, single breath):
//  1. Five tiny stars looked like the job deserved to shine every minute.
//  2. I read monthly as momently; the asterisks were very persuasive.
//  3. Once a month felt emotionally distant for a job I care about.
// The stars win: the actual crontab is the joke's evidence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENING = "In my defense, * * * * * looked like five tiny stars, ";
const TURN = "and I thought the job deserved to shine every minute.";
const LINE = OPENING + TURN;

const outDir = process.argv[3] ?? process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
