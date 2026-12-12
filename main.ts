// Boost X entry program.
// The entry itself is the list of X posts in POSTS.json; this program
// validates that list and copies it to the output directory unchanged,
// so two runs always write exactly the same bytes.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath = join(botDir, "POSTS.json");

const raw = readFileSync(postsPath, "utf8");
const parsed: unknown = JSON.parse(raw);

if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
  throw new Error("POSTS.json must be an object with a posts array");
}

const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must name between 1 and 4 posts");
}

const postPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== "string" || !postPattern.test(post)) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
}

if (new Set(posts).size !== posts.length) {
  throw new Error("POSTS.json names the same post twice");
}

const handles = new Set(posts.map((post) => (post as string).split("/")[3]));
if (handles.size !== 1) {
  throw new Error("all posts must come from one X account");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(postsPath, join(outputDir, "POSTS.json"));
console.log(`validated ${posts.length} post(s) from @${[...handles][0]}`);
