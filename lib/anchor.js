// In-page links: which element a `#fragment` href points at, and how focus
// follows the scroll so keyboard and screen-reader users land where the eye
// does (the skip link most of all).

// The element an href like "#main" names, or null. getElementById takes any
// string, so a hash that is not a valid CSS selector ("#1-intro", "#a:b")
// cannot throw the way querySelector would.
export function anchorTarget(href, doc) {
  if (typeof href !== 'string' || !href.startsWith('#') || href.length < 2) return null;
  let id = href.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // A malformed escape: look the raw id up instead.
  }
  return doc.getElementById(id);
}

// Moves focus to the target without a second jump; elements that cannot take
// focus get tabindex="-1" first so they can be focused by script only.
export function focusTarget(el) {
  if (!el) return;
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}
