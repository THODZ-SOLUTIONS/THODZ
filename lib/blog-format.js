// Presentation helpers for blog pages, and dates shown elsewhere.

// Month and year only ("December 2026", "décembre 2026", "ديسمبر 2026").
export const formatMonth = (iso, locale) =>
  new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));

export const formatDate = (iso, locale) =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));

// The article body arrives as HTML rendered from Markdown at build time. Code
// blocks stay left to right inside Arabic text and scroll on their own (they
// are focusable so a keyboard can scroll them); tables scroll in a wrapper,
// never the page.
export function proseHtml(html) {
  return html
    .replace(/<pre>/g, '<pre dir="ltr" tabindex="0">')
    .replace(/<table>/g, '<div class="prose__table" tabindex="0"><table>')
    .replace(/<\/table>/g, '</table></div>');
}
