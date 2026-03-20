# YouTube Window Fill Extension Design

## Goal

Create a Chrome extension that adds a YouTube player control button similar to the native fullscreen button. The custom button toggles a browser-window fill mode that expands the video to fill the visible browser window without entering OS fullscreen.

## In Scope

- Manifest V3 Chrome extension
- Bundled extension icon asset used consistently across Chrome surfaces and the injected player control
- Runs on YouTube watch pages
- Adds a button near YouTube's fullscreen control
- Expands the player to fill the browser viewport
- Hides surrounding YouTube UI while active
- Exits on button click or `Escape`

## Out of Scope

- Support for non-YouTube sites
- Syncing state across tabs
- Settings UI
- Picture-in-picture integration
- Styling beyond matching YouTube's player controls closely enough to feel native

## Recommended Approach

Use a YouTube-only content script with a paired stylesheet.

The content script will:

- Wait for the player controls to exist
- Inject a custom button next to the fullscreen button
- Toggle a page-level class for window-fill mode
- Re-inject the button if YouTube rerenders the controls
- Listen for `Escape` to exit the custom mode

The stylesheet will:

- Style the custom button to align visually with native player controls
- Promote the player container to a fixed viewport overlay
- Hide YouTube masthead, guide, comments, chat, related content, and other surrounding chrome while active

## Architecture

### `manifest.json`

- Declares MV3 extension metadata
- Declares packaged extension icons
- Injects `content.js` and `content.css` on `https://www.youtube.com/*`

### `content.js`

Responsibilities:

- Discover the active player controls
- Insert and maintain the custom control button
- Resolve the packaged icon asset for the injected button
- Toggle active/inactive state
- Apply accessibility labels and pressed state
- Exit custom mode on `Escape`
- Handle YouTube SPA navigation and player rerenders

### `content.css`

Responsibilities:

- Match YouTube control sizing, spacing, and icon presentation
- Control fixed-position layout for the expanded player
- Hide non-player YouTube UI while active
- Keep the player above page content with stable z-indexing

## Data Flow

1. User opens a YouTube watch page.
2. Content script waits for `.ytp-right-controls`.
3. Extension inserts a custom window-fill button before or beside the fullscreen button.
4. User clicks the button.
5. Script toggles a class on `document.documentElement`.
6. CSS applies viewport-filling player layout and hides surrounding page UI.
7. User clicks again or presses `Escape` to restore the default layout.

## Error Handling

- If controls are not yet available, retry with a mutation observer.
- If YouTube rerenders the player controls, reinsert the button without duplicating it.
- If target containers are missing, fail quietly and wait for the next render cycle.

## Acceptance Criteria

1. A custom button appears next to the fullscreen button on YouTube watch pages.
2. The button toggles a custom window-fill mode without entering browser fullscreen.
3. The video fills the visible browser window when active.
4. YouTube header, sidebar, comments, and related surrounding UI are hidden while active.
5. Clicking the button again or pressing `Escape` restores the page.
6. The button survives YouTube client-side navigation between videos.
7. The same packaged icon is used for Chrome extension icon surfaces and the injected player button.

## Testing Strategy

- Add lightweight unit tests for the DOM-independent control state logic.
- Verify button insertion and toggle logic manually in Chrome by loading the unpacked extension.
- Validate that mode entry, mode exit, and SPA navigation recovery work on multiple YouTube watch pages.
