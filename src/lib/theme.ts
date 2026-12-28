export const THEME_KEY = "theme";

/** Runs before first paint so a saved light theme never flashes dark. */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="light")document.documentElement.dataset.theme="light"}catch{}`;
