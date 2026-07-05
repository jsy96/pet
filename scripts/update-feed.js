import fs from "node:fs/promises";
import path from "node:path";

const endpoint = process.env.LIVE_FEED_ENDPOINT || "http://localhost:3000/api/live-feed";
const root = process.cwd();
const jsonPath = path.join(root, "data", "live-feed.json");
const jsPath = path.join(root, "data", "live-feed.js");

async function main() {
  const response = await fetch(endpoint, {
    headers: { "accept": "application/json" }
  });
  if (!response.ok) {
    throw new Error(`live feed request failed: ${response.status}`);
  }
  const feed = await response.json();
  await fs.writeFile(jsonPath, `${JSON.stringify(feed, null, 2)}\n`, "utf8");
  await fs.writeFile(jsPath, `window.LIVE_FEED = ${JSON.stringify(feed, null, 2)};\n`, "utf8");
  console.log(`updated ${jsonPath}`);
  console.log(`updated ${jsPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
