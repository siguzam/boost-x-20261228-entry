import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const ROUND_SLUG = 'boost-x-daily-20261228-2000';
const EXPECTED_POSTS = [
  {
    quoteId: '2137891652480241740',
    targetId: '2137838597021593936',
    playCode: 'makefun-beacon-turtle-rose',
  },
  {
    quoteId: '2137891912032170016',
    targetId: '2137839125608964360',
    playCode: 'makefun-market-hill-ukulele',
  },
  {
    quoteId: '2137894495958278217',
    targetId: '2137766358540824865',
    playCode: 'makefun-bay-aquarium-sponge',
  },
  {
    quoteId: '2137892273912414317',
    targetId: '2137766806982926616',
    playCode: 'makefun-hay-pony-bracket',
  },
];

function fail(message) {
  process.stderr.write(`Validation failed: ${message}\n`);
  process.exitCode = 1;
}

function errorMessage(error) {
  if (error instanceof Error && error.message) return error.message;
  return 'unknown error';
}

function parsePosts(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('POSTS.json is not valid JSON');
  }
  if (!data || !Array.isArray(data.posts) || data.posts.length !== 4) {
    throw new Error('POSTS.json must contain exactly four posts');
  }
  if (!data.posts.every((post) => typeof post === 'string')) {
    throw new Error('every post entry must be a string');
  }
  return data.posts;
}

function extractQuoteId(url) {
  const match = /^https:\/\/x\.com\/S1guzam\/status\/(\d+)$/.exec(url);
  if (!match) throw new Error(`invalid quote post URL: ${url}`);
  return match[1];
}

function validatePosts(posts) {
  const ids = posts.map(extractQuoteId);
  // Duplicate quote ids cannot earn credit for distinct required posts.
  if (new Set(ids).size !== ids.length) {
    throw new Error('quote post ids must be unique');
  }
  // Array position records posting sequence; snowflake ids need not rise with it.
  for (let index = 0; index < EXPECTED_POSTS.length; index += 1) {
    if (ids[index] !== EXPECTED_POSTS[index].quoteId) {
      const expected = EXPECTED_POSTS[index];
      throw new Error(
        `post ${index + 1} does not match quote ${expected.quoteId} ` +
          `(target ${expected.targetId}, play code ${expected.playCode})`,
      );
    }
  }
  return ids;
}

function directories() {
  return {
    source: process.env.MAKEFUN_BOT_DIR || '/bot',
    output: process.env.MAKEFUN_OUTPUT_DIR || '/output',
  };
}

async function run() {
  const { source, output } = directories();
  const raw = await readFile(join(source, 'POSTS.json'), 'utf8');
  const posts = parsePosts(raw);
  validatePosts(posts);
  await mkdir(output, { recursive: true });
  await writeFile(join(output, 'POSTS.json'), `${JSON.stringify({ posts }, null, 2)}\n`);
  process.stdout.write(`${ROUND_SLUG}: validated ${posts.length} posts\n`);
}

run().catch((error) => fail(errorMessage(error)));
