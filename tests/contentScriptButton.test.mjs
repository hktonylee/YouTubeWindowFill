import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("YouTube player button keeps its inline SVG icon instead of the packaged extension asset", async () => {
  const contentScript = await readFile(new URL("../src/content.js", import.meta.url), "utf8");

  assert.match(contentScript, /<svg viewBox="0 0 36 36"/);
  assert.doesNotMatch(contentScript, /chrome\.runtime\.getURL\(BUTTON_ICON_PATH\)/);
});
