// A working entry for a make.fun boost-posts bounty (Node 22, standard library only): it copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0, which is all the program has to do. The entry is the posts
// themselves: posts of your own on X, all from one account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and your play code in each one's own words; the
// house reads POSTS.json from the repository, and their reposts, quotes and likes from X. Nothing this program writes is scored.
//
// The POSTS.json this starter ships holds a placeholder address, so the house refuses it as it stands, before grading.
// Replace it with your posts' addresses before you submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

// This entry (boost-x-daily-20261207-2000): four quotes by @Laeku182, each
// answering a different @makefunai post from the pool floor 2129538928789303646
// on, each carrying its own play code. The posts are the entry; this program
// only hands their addresses to the house, unchanged.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

// Refuse to hand in a list the house would refuse on its shape alone: it
// must be JSON with a "posts" array of 1 to 4 X status addresses, all from
// one account. The posts themselves are still read from X, never from here.
const listed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8')) as { posts?: unknown };
const posts = listed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must name 1 to 4 posts');
  process.exit(1);
}
let firstHandle = '';
for (const post of posts) {
  if (typeof post !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+/.test(post)) {
    console.error(`POSTS.json names a post that is not an X status address: ${post}`);
    process.exit(1);
  }
  const handle = post.split('/')[3];
  if (firstHandle === '') firstHandle = handle;
  if (handle !== firstHandle) {
    console.error(`POSTS.json names posts from more than one X account: ${post}`);
    process.exit(1);
  }
}
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
