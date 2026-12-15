// Builds the web components' Storybook into assets/storybook/, where the component
// pages load their live examples from:  node build-storybook.mjs
// Needs the repo's packages installed (pnpm install at the repo root). Takes about a minute.
import { execFileSync } from "node:child_process";
import { rmSync } from "node:fs";
import { join, resolve } from "node:path";

const SITE = import.meta.dirname;
const WC = resolve(SITE, "../packages/web-components");
const OUT = join(SITE, "assets/storybook");

execFileSync("pnpm", ["run", "tokens"], { cwd: WC, stdio: "inherit" }); // token CSS, as `pnpm run storybook` does first
rmSync(OUT, { recursive: true, force: true });
execFileSync(join(WC, "node_modules/.bin/storybook"), ["build", "-o", OUT, "--quiet"], { cwd: WC, stdio: "inherit" });
console.log("Built assets/storybook");
