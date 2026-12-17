export const THEME_STORAGE_KEY = 'thodz-theme';

// Anything but a saved 'light' is dark. Dark is the default.
export function resolveTheme(saved) {
  return saved === 'light' ? 'light' : 'dark';
}

// Runs before first paint. A self-contained string (no reference to anything
// in this module) so minification cannot break it. The rule is the same as
// resolveTheme; test/theme.test.mjs pins the two together.
//
// Two additions to the saved choice: ?theme=light or ?theme=dark in the URL
// wins for that load only (nothing is written to storage), so a preview or
// a visual check can render either theme; and the `js` class marks the page
// as script-enabled before paint, which the styles use to collapse tabs and
// answers that stay fully visible without scripts.
export const THEME_INIT_SCRIPT =
  "(function(){var d=document.documentElement,s=null,q=null;d.classList.add('js');try{s=localStorage.getItem('thodz-theme')}catch(e){}try{q=new URLSearchParams(location.search).get('theme')}catch(e){}d.dataset.theme=(q==='light'||q==='dark')?q:(s==='light'?'light':'dark')})();";
