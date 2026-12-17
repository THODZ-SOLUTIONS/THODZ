export const THEME_STORAGE_KEY = 'thodz-theme';

// Anything but a saved 'light' is dark. Dark is the default.
export function resolveTheme(saved) {
  return saved === 'light' ? 'light' : 'dark';
}

// Runs before first paint. Built from resolveTheme's own source so the
// rule lives in one place.
export const THEME_INIT_SCRIPT = `(function(){${resolveTheme.toString()}var s=null;try{s=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})}catch(e){}document.documentElement.dataset.theme=resolveTheme(s)})();`;
