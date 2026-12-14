import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I rang at 7. You hit snooze nine times. By then I wasn't your alarm clock anymore — I was your accomplice.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, `${line}\n`, { mode: 0o644 });
chmodSync(entryPath, 0o644);
