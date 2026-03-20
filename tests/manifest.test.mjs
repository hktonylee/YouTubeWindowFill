import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { constants } from "node:fs";

test("manifest uses the packaged icon asset for extension surfaces", async () => {
  const manifestText = await readFile(new URL("../manifest.json", import.meta.url), "utf8");
  const manifest = JSON.parse(manifestText);

  assert.deepEqual(manifest.icons, {
    16: "assets/icon.png",
    32: "assets/icon.png",
    48: "assets/icon.png",
    128: "assets/icon.png",
  });
});

test("project defines packaging inputs and ignores generated zip artifacts", async () => {
  await access(new URL("../Makefile", import.meta.url), constants.F_OK);
  await access(new URL("../src/content.js", import.meta.url), constants.F_OK);
  await access(new URL("../src/content.css", import.meta.url), constants.F_OK);
  await access(new URL("../assets/icon.png", import.meta.url), constants.F_OK);

  const gitignore = await readFile(new URL("../.gitignore", import.meta.url), "utf8");

  assert.match(gitignore, /^dist\/$/m);
});
