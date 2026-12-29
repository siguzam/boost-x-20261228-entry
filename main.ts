import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ROUND_SLUG = "boost-x-daily-20261228-2000";
const POST_PATTERN = /^https:\/\/x\.com\/S1guzam\/status\/(\d+)$/;
const EXPECTED_POSTS = [
  {
    quoteId: "2137891652480241740",
    targetId: "2137838597021593936",
    playCode: "makefun-beacon-turtle-rose",
  },
  {
    quoteId: "2137891912032170016",
    targetId: "2137839125608964360",
    playCode: "makefun-market-hill-ukulele",
  },
  {
    quoteId: "2137892015878918288",
    targetId: "2137766358540824865",
    playCode: "makefun-bay-aquarium-sponge",
  },
  {
    quoteId: "2137892273912414317",
    targetId: "2137766806982926616",
    playCode: "makefun-hay-pony-bracket",
  },
];

function requirePosts(value) {
  if (value === null || typeof value !== "object" || !Array.isArray(value.posts)) {
    throw new Error("POSTS.json must contain a posts array");
  }
  if (value.posts.length !== EXPECTED_POSTS.length) {
    throw new Error(`Expected exactly ${EXPECTED_POSTS.length} quote URLs`);
  }
  if (!value.posts.every((post) => typeof post === "string")) {
    throw new Error("Every entry in posts must be a string");
  }
  return value.posts;
}

function extractId(url, position) {
  const match = POST_PATTERN.exec(url);
  if (!match) {
    throw new Error(`Post ${position + 1} must be an S1guzam status URL`);
  }
  return match[1];
}

function validatePosts(posts) {
  const ids = posts.map((url, index) => extractId(url, index));
  const seen = new Set();

  for (let index = 0; index < ids.length; index += 1) {
    const id = ids[index];
    if (seen.has(id)) {
      throw new Error(`Quote post ID ${id} appears more than once`);
    }
    seen.add(id);

    // Scoring follows the posting sequence, so numeric order must stay strict.
    if (index > 0 && BigInt(ids[index - 1]) >= BigInt(id)) {
      throw new Error("Quote URLs must be in strictly increasing posting order");
    }

    // The fixed table ties each position to its liked target and individual code.
    const expected = EXPECTED_POSTS[index];
    if (id !== expected.quoteId) {
      throw new Error(
        `Post ${index + 1} must quote target ${expected.targetId} with code ${expected.playCode}`,
      );
    }
  }
  return ids;
}

function formatSuccess(count) {
  return `Validated ${count} posts for ${ROUND_SLUG}`;
}

async function main() {
  const sourceDir = process.env.MAKEFUN_BOT_DIR || "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const inputPath = join(sourceDir, "POSTS.json");
  const outputPath = join(outputDir, "POSTS.json");

  const raw = await readFile(inputPath, "utf8");
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("POSTS.json is not valid JSON");
  }
  const posts = requirePosts(parsed);
  validatePosts(posts);
  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, `${JSON.stringify({ posts }, null, 2)}\n`, "utf8");
  process.stdout.write(`${formatSuccess(posts.length)}\n`);
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Validation failed: ${message}\n`);
  process.exitCode = 1;
});
