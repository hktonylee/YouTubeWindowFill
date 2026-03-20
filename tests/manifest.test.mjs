import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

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
