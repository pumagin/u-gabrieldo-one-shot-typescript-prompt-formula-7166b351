import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve, isAbsolute, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return isAbsolute(env) ? env : resolve(ROOT, env);
}

const ENTRY = `You are a senior TypeScript engineer. Build [APP — one-line goal] for [USER — who uses it and to do what], using [STACK — e.g. Node 22, strict TypeScript]. Non-negotiable: strict mode on; no \`any\`, \`as any\`, \`@ts-ignore\`, or non-null \`!\`; every function has typed inputs and outputs; errors are typed results — never swallow them, never an empty catch or silent fallback. Build only [FEATURES — at most 3 bullets]; nothing extra. Tests: one happy-path and one failure test per feature. Gate: \`npm run build && npm run lint && npm test\` must all pass with zero warnings. Verify before shipping: re-read the spec, run the app end-to-end as [USER], list each check PASS/FAIL, fix every failure and re-run until all pass. If a rule conflicts with the spec, follow the spec and say so. No new dependency without naming why. Report only: what was built, how to run it, and the full build/test output. Never call it done while any gate fails.`;

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(dir, "entry.txt")}`);
