// Entry for make.fun's "Boost make.fun's newest posts on X" bounty.
// The real entry is the four X posts listed in POSTS.json; this program
// simply copies that list to the output directory so the grader can read it,
// and prints how many posts were handed over.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');
try {
  copyFileSync(source, target);
  const { readFileSync } = await import('node:fs');
  const posts = JSON.parse(readFileSync(target, 'utf8')).posts as string[];
  console.log(`copied ${posts.length} post links to ${target}`);
} catch (error) {
  console.error(`could not copy POSTS.json: ${(error as Error).message}`);
  process.exit(1);
}
