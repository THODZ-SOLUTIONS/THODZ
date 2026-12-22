// Small text helpers for the work pages.

// A case study tag is "Sector · Platform" in every locale; the pages show the
// two as separate labels.
export function splitTag(tag) {
  const [sector, ...rest] = tag.split(' · ');
  return { sector, platform: rest.join(' · ') };
}

// Titles read "Name: what it is"; the index shows the name.
export const shortName = (title) => title.split(/\s*:\s*/)[0];

// Sentences of a text. A terminator (. ! ? ؟) ends a sentence only when
// whitespace or the end of the text follows it, optionally after a closing
// quote or bracket, so "Next.js", "v1.2" and "1024 × 646" stay whole.
export function sentences(text) {
  const out = [];
  const re = /[.!?؟]+["'”’»)\]]*(?=\s|$)/g;
  let start = 0;
  let m;
  while ((m = re.exec(text))) {
    const end = m.index + m[0].length;
    out.push(text.slice(start, end).trim());
    start = end;
  }
  const tail = text.slice(start).trim();
  if (tail) out.push(tail);
  return out.filter(Boolean);
}

export const firstSentence = (text) => sentences(text)[0] ?? text;

// A long paragraph as a few short blocks, split only at sentence ends. Joined
// with a single space they equal the source with whitespace normalised.
export function chunk(text, target = 12) {
  const out = [];
  let cur = [];
  let words = 0;
  for (const s of sentences(text)) {
    cur.push(s);
    words += s.split(/\s+/).length;
    if (words >= target) {
      out.push(cur.join(' '));
      cur = [];
      words = 0;
    }
  }
  if (cur.length) out.push(cur.join(' '));
  return out;
}
