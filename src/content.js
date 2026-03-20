(function () {
  const ACTIVE_CLASS = "ytmf-window-fill-active";
  const BUTTON_CLASS = "ytmf-window-fill-button";
  const BUTTON_ICON_CLASS = "ytmf-window-fill-button-icon";
  const BUTTON_SELECTOR = `.${BUTTON_CLASS}`;
  const BUTTON_ICON_PATH = "assets/icon.png";
  const WATCH_PAGE_PATH = "/watch";

  let currentUrl = window.location.href;
  let state = { active: false };
  let controlsObserver = null;

  function isWatchPage() {
    return window.location.pathname === WATCH_PAGE_PATH;
  }

  function createButtonIcon() {
    const image = document.createElement("img");
    image.className = BUTTON_ICON_CLASS;
    image.src = chrome.runtime.getURL(BUTTON_ICON_PATH);
    image.alt = "";
    image.decoding = "async";
    image.setAttribute("aria-hidden", "true");
    return image;
  }

  function getButtonPresentation(nextState) {
    if (nextState.active) {
      return {
        title: "Exit window fill",
        ariaLabel: "Exit window fill",
        pressed: "true",
      };
    }

    return {
      title: "Window fill",
      ariaLabel: "Window fill",
      pressed: "false",
    };
  }

  function applyButtonPresentation(button) {
    if (!button) {
      return;
    }

    const presentation = getButtonPresentation(state);
    button.title = presentation.title;
    button.setAttribute("aria-label", presentation.ariaLabel);
    button.setAttribute("aria-pressed", presentation.pressed);
    button.classList.toggle("is-active", state.active);
  }

  function syncDocumentState() {
    document.documentElement.classList.toggle(ACTIVE_CLASS, state.active && isWatchPage());
    document.body?.classList.toggle(ACTIVE_CLASS, state.active && isWatchPage());
  }

  function setActive(active) {
    state = { active };
    syncDocumentState();
    applyButtonPresentation(document.querySelector(BUTTON_SELECTOR));
  }

  function toggleActive() {
    setActive(!state.active);
  }

  function exitWindowFill() {
    if (!state.active) {
      return;
    }

    setActive(false);
  }

  function createButton() {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `ytp-button ${BUTTON_CLASS}`;
    button.appendChild(createButtonIcon());
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      toggleActive();
    });
    applyButtonPresentation(button);
    return button;
  }

  function findControls() {
    return document.querySelector(".ytp-right-controls");
  }

  function findFullscreenButton(controls) {
    return controls?.querySelector(".ytp-fullscreen-button");
  }

  function ensureButton() {
    if (!isWatchPage()) {
      exitWindowFill();
      document.querySelector(BUTTON_SELECTOR)?.remove();
      return;
    }

    const controls = findControls();
    if (!controls) {
      return;
    }

    const existingButton = controls.querySelector(BUTTON_SELECTOR);
    if (existingButton) {
      applyButtonPresentation(existingButton);
      return;
    }

    const button = createButton();
    const fullscreenButton = findFullscreenButton(controls);

    if (fullscreenButton?.parentElement === controls) {
      controls.insertBefore(button, fullscreenButton);
      return;
    }

    controls.appendChild(button);
  }

  function observeControls() {
    if (controlsObserver) {
      return;
    }

    controlsObserver = new MutationObserver(() => {
      ensureButton();

      if (currentUrl !== window.location.href) {
        currentUrl = window.location.href;
        if (!isWatchPage()) {
          exitWindowFill();
        }
      }
    });

    controlsObserver.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  }

  function installNavigationHooks() {
    const historyMethods = ["pushState", "replaceState"];

    for (const method of historyMethods) {
      const original = history[method];
      if (typeof original !== "function") {
        continue;
      }

      history[method] = function (...args) {
        const result = original.apply(this, args);
        queueMicrotask(() => {
          currentUrl = window.location.href;
          if (!isWatchPage()) {
            exitWindowFill();
          }
          ensureButton();
        });
        return result;
      };
    }

    window.addEventListener("popstate", () => {
      currentUrl = window.location.href;
      if (!isWatchPage()) {
        exitWindowFill();
      }
      ensureButton();
    });

    document.addEventListener("yt-navigate-finish", () => {
      currentUrl = window.location.href;
      if (!isWatchPage()) {
        exitWindowFill();
      }
      ensureButton();
    });
  }

  function installEscapeHandler() {
    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Escape") {
          exitWindowFill();
        }
      },
      true
    );
  }

  function init() {
    ensureButton();
    syncDocumentState();
    observeControls();
    installNavigationHooks();
    installEscapeHandler();
  }

  init();
})();
