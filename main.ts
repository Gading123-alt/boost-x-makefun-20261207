// Boost make.fun's newest posts on X (boost-x-daily-20261207-2000).
//
// This entry's program is deliberately tiny: it copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0. The entry itself is the
// posts: four quote posts on X, all from one public account, each quoting a
// different one of make.fun's newest posts on x.com/makefunai and carrying
// @makefunai plus the post's own play code in the post's own words. The
// house reads POSTS.json from the repository and checks the reposts, quotes
// and likes on X, so nothing this program writes is scored.
//
// The POSTS.json in this repository lists the four published quote posts by
// @SambiJaka85977 (published and verified 8 December 2026): Aura/Meng To,
// Comnyang/Simon Jo, Rakazo/Elie Steinbock and Orion AI/Colton Holland —
// each quoting its make.fun original, each original liked by the account.
//
// Node 22, standard library only. No network, no clock, no writes outside
// the output directory.
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

const source = join(BOT_DIR, 'POSTS.json');
const target = join(OUTPUT_DIR, 'POSTS.json');

try {
  copyFileSync(source, target);
  // Fail loudly on a malformed manifest instead of shipping a broken copy.
  const manifest = JSON.parse(readFileSync(target, 'utf8')) as unknown;
  if (
    typeof manifest !== 'object' ||
    manifest === null ||
    !Array.isArray((manifest as { posts?: unknown }).posts)
  ) {
    throw new Error('POSTS.json must be an object with a "posts" array');
  }
} catch (err) {
  console.error(`Could not copy a valid POSTS.json from ${BOT_DIR} to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

console.log(`Copied POSTS.json from ${BOT_DIR} to ${OUTPUT_DIR}.`);
