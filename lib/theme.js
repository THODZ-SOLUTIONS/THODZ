export const THEME_STORAGE_KEY = 'thodz-theme';

// Anything but a saved 'light' is dark. Dark is the default.
export function resolveTheme(saved) {
  return saved === 'light' ? 'light' : 'dark';
}

// Runs before first paint. A self-contained string (no reference to anything
// in this module) so minification cannot break it. The rule is the same as
// resolveTheme; test/theme.test.mjs pins the two together.
export const THEME_INIT_SCRIPT =
  "(function(){var s=null;try{s=localStorage.getItem('thodz-theme')}catch(e){}document.documentElement.dataset.theme=s==='light'?'light':'dark'})();";
