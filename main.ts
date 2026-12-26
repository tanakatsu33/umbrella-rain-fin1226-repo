import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = "After 3,997 raindrops, that crosswalk gust bent all eight of my ribs backward — I did not break before your 9 AM meeting, I resigned from abusive overtime.";

async function main(): Promise<void> {
  if (entry.length === 0 || entry.length > 200 || /[\r\n\u2028\u2029]/u.test(entry)) {
    throw new Error("Entry must be nonempty, at most 200 characters, and contain no line breaks.");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
