/**
 * Build the deployable skill bundle: SKILL.md + bundled clarifying-ideas.cjs
 *
 * Output: skills/clarifying-ideas/
 *   ├── SKILL.md                  (copied from src/skill/)
 *   └── scripts/
 *       └── clarifying-ideas.cjs  (single file, all dependencies included)
 */

import * as esbuild from "esbuild";
import { appendFileSync, copyFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = dirname(__dirname);

const outDir = `${root}/skills/clarifying-ideas/scripts`;

mkdirSync(outDir, { recursive: true });

await esbuild.build({
  entryPoints: [`${root}/src/skill/adapter.ts`],
  bundle: true,
  platform: "node",
  target: "node18",
  format: "cjs",
  outfile: `${outDir}/clarifying-ideas.cjs`,
  minify: true,
  sourcemap: "external",
  sourcesContent: false,
  banner: { js: "#!/usr/bin/env node" },
});

appendFileSync(`${outDir}/clarifying-ideas.cjs`, "\n//# sourceMappingURL=clarifying-ideas.cjs.map\n");

copyFileSync(`${root}/src/skill/SKILL.md`, `${root}/skills/clarifying-ideas/SKILL.md`);

console.log("Skill built → skills/clarifying-ideas/");
