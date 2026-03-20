import test from "node:test";
import assert from "node:assert/strict";

import {
  createInitialWindowFillState,
  toggleWindowFillState,
  getButtonPresentation,
} from "../src/windowFillState.mjs";

test("window fill state starts inactive and exposes accessible button labels", () => {
  const initialState = createInitialWindowFillState();

  assert.equal(initialState.active, false);
  assert.deepEqual(getButtonPresentation(initialState), {
    title: "Window fill",
    ariaLabel: "Window fill",
    pressed: "false",
  });

  const nextState = toggleWindowFillState(initialState);

  assert.equal(nextState.active, true);
  assert.deepEqual(getButtonPresentation(nextState), {
    title: "Exit window fill",
    ariaLabel: "Exit window fill",
    pressed: "true",
  });
});
