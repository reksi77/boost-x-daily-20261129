// main.ts — Boost make.fun's newest posts on X (boost-x-daily-20261129-0000)
//
// The entry is the list of X posts in POSTS.json. This program does exactly
// one thing: it copies POSTS.json from the repository root into the output
// directory (MAKEFUN_OUTPUT_DIR, default /output) byte for byte, so the
// house can read the post list and grade the posts themselves.
//
// Standard library only. No network, no environment secrets, no side
// effects besides writing that single file.
//
// Usage:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// (Node 22 runs TypeScript directly; Node 22.6-22.17 needs
//  node --experimental-strip-types main.ts.)

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const sourcePath = join(repoRoot, "POSTS.json");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const destPath = join(resolve(outputDir), "POSTS.json");

if (!existsSync(sourcePath)) {
  console.error(`error: POSTS.json not found at ${sourcePath}`);
  process.exit(1);
}

// Light validation: POSTS.json must be a JSON object with a "posts" array.
// The copy itself is byte-identical — the file is never re-serialized,
// so what the house reads is exactly what the repository ships.
const raw = readFileSync(sourcePath, "utf8");
let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  console.error(`error: POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (
  typeof parsed !== "object" ||
  parsed === null ||
  Array.isArray(parsed) ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error('error: POSTS.json must be a JSON object with a "posts" array');
  process.exit(1);
}
const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`error: POSTS.json must list 1 to 4 posts, found ${posts.length}`);
  process.exit(1);
}
// Each item must look like an X post address:
// https://x.com/<handle>/status/<id> (twitter.com, www./mobile. and
// /i/web/status/<id> forms also accepted by the house). A malformed item
// would fail the gate's posts_list check, so catch it here first.
const postUrl = /^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([^/]+\/status\/\d+|i\/web\/status\/\d+)(\/.*)?$/;
for (const item of posts) {
  if (typeof item !== "string" || !postUrl.test(item)) {
    console.error(`error: not an X post URL: ${JSON.stringify(item)}`);
    process.exit(1);
  }
}

mkdirSync(resolve(outputDir), { recursive: true });
copyFileSync(sourcePath, destPath);
console.log(`copied POSTS.json -> ${destPath}`);
