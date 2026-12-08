// Quote the Launch — entry runner for make.fun.
//
// What this does, in one sentence: it takes the POST.json that lives
// next to the bot and drops a copy of it into the output folder, so
// the platform can pick up the link to the live post on X.
//
// It only uses the Node 22 standard library — no dependencies at all.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Where the bot files live, and where the result should land.
// Both can be overridden through the environment; the defaults match
// the paths the make.fun runner uses inside its container.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The single file this entry produces: the JSON holding the URL of
// the published X post.
const fileName = "POST.json";

try {
  // Make sure the destination exists first, creating any missing
  // parent folders along the way instead of failing on them.
  mkdirSync(outputDir, { recursive: true });

  // Copy the post link from the bot directory into the output one.
  copyFileSync(join(botDir, fileName), join(outputDir, fileName));
  console.log(`Copied ${fileName} to ${outputDir}`);
} catch (error) {
  // Anything that goes wrong here (missing file, bad permissions,
  // unwritable folder) is fatal: say so and exit non-zero.
  console.error(`Failed to copy ${fileName}:`, error);
  process.exit(1);
}
