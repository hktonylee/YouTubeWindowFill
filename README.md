# YouTube Window Fill

<p align="center">
  <img src="assets/icon.png" alt="YouTube Window Fill icon" width="128">
</p>

Chrome extension that adds a YouTube player control for filling the browser window with the video without entering browser or OS fullscreen.

## What It Does

On YouTube watch pages, the extension injects a custom button beside the native fullscreen control. When enabled, it:

- expands the player to the full browser viewport
- hides surrounding YouTube UI such as the header, sidebar, comments, related videos, and chat
- keeps playback inside the normal browser window
- exits on button click, `Escape`, or when leaving the watch page

This is useful if you want a distraction-free viewing mode without switching into fullscreen.

## How It Works

- `manifest.json` declares a Manifest V3 extension for `https://www.youtube.com/*`
- `src/content.js` injects and maintains the custom player button and handles YouTube SPA navigation
- `src/content.css` applies the viewport-filling layout and hides non-player UI while active
- `assets/icon.png` is used for both the extension icon and the injected player control icon
- `src/windowFillState.mjs` contains small DOM-independent state helpers covered by tests

## Project Structure

```text
.
├── assets/
│   └── icon.png
├── docs/
│   └── superpowers/specs/2026-03-19-youtube-window-fill-design.md
├── src/
│   ├── content.css
│   ├── content.js
│   └── windowFillState.mjs
├── tests/
│   ├── contentCss.test.mjs
│   ├── manifest.test.mjs
│   └── windowFillState.test.mjs
└── manifest.json
```

## Load In Chrome

1. Open `chrome://extensions`.
2. Enable `Developer mode`.
3. Click `Load unpacked`.
4. Select this repository directory.
5. Open a YouTube watch page and look for the extra button near fullscreen.

## Development Notes

- The extension is intentionally small and uses no build step.
- It relies on a content script plus stylesheet rather than a background service worker.
- The code is designed to tolerate YouTube rerenders by re-inserting the control when needed.

## Testing

Run the test suite with Node:

```bash
node --test tests/*.test.mjs
```

## Packaging

Create a distributable extension zip with:

```bash
make package
```

This writes `dist/youtube-window-fill-<version>.zip` using the version from `manifest.json`.

Current automated coverage checks:

- manifest icon wiring
- CSS rules required for centered viewport fill behavior
- button state and accessibility labels

## Limitations

- Only supports YouTube watch pages
- No settings UI or per-site configuration
- Depends on YouTube DOM structure, so selector changes on YouTube may require updates
