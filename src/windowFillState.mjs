export function createInitialWindowFillState() {
  return { active: false };
}

export function toggleWindowFillState(state) {
  return { active: !state.active };
}

export function getButtonPresentation(state) {
  if (state.active) {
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
