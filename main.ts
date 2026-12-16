import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bed's formal objection, exactly as filed.
const ENTRY_TEXT =
  "My bed filed a formal objection: 'You were warm, horizontal, and finally quiet. I have supported you all night — literally. Getting up now would be a breach of our blanket agreement.'";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");
writeFileSync(OUTPUT_FILE, ENTRY_TEXT + "\n", "utf8");
