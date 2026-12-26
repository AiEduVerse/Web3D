import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const cliPackageJson = JSON.parse(await readFile(resolve(root, "packages/cli/package.json"), "utf8"));

test("the Pro installer uses the public @designcodeio/threeui-cli package name", () => {
  assert.equal(cliPackageJson.name, "@designcodeio/threeui-cli");
  assert.equal(cliPackageJson.private, undefined);
  assert.equal(cliPackageJson.publishConfig.access, "public");
  assert.equal(cliPackageJson.bin.threeui, "./bin/threeui.mjs");
});
