import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("window fill mode shows the whole video centered with letterboxing when needed", async () => {
  const cssText = await readFile(new URL("../src/content.css", import.meta.url), "utf8");

  assert.match(
    cssText,
    /html\.ytmf-window-fill-active \.html5-video-player,\s*[\s\S]*?justify-content: center !important;/
  );
  assert.match(
    cssText,
    /html\.ytmf-window-fill-active \.html5-video-player,\s*[\s\S]*?align-items: center !important;/
  );
  assert.match(cssText, /html\.ytmf-window-fill-active video \{[\s\S]*?object-fit: contain !important;/);
  assert.doesNotMatch(cssText, /html\.ytmf-window-fill-active video \{[\s\S]*?min-width: 100% !important;/);
  assert.doesNotMatch(cssText, /html\.ytmf-window-fill-active video \{[\s\S]*?min-height: 100% !important;/);
});
