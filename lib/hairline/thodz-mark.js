/**
 * THODZ: the mark as a solid. A square plinth with the corners of the logo's
 * tile carries three pill-ended bars, left-aligned, in the mark's 4 : 3 : 2
 * lengths. The bar under the pointer rises; its neighbours follow a little,
 * staggered outwards from it on the 700ms lift curve. At rest the middle bar,
 * the one the logo colours, holds the bright stroke. The slider is the lift.
 *
 * The pattern: discrete items at different heights. Tweens, a stagger by
 * distance, and a hit test against each bar's resting top, then the plinth's
 * fixed top, so a bar rising out from under the pointer cannot flip the choice.
 */
import { HL } from './kernel.js';

const {
  Cam, clamp, facing, fit, proj, prism, put, rings, rrect, solid, unproj,
  tdone, tset, tval, tween, disposer, mk, pointer, reflect, register,
} = HL;

// The mark's own numbers, in its 64-unit box: the tile, and three bars 7 thick.
const T = 64, TR = 14, TZ = 7, TB = 1.4;
const BARS = [
  { x0: 16, x1: 48, y0: 18, y1: 25, rest: 5 },
  { x0: 16, x1: 40, y0: 28.5, y1: 35.5, rest: 8 },
  { x0: 16, x1: 32, y0: 39, y1: 46, rest: 3.5 },
];
const BR = 3.5, BB = 0.8, FOLLOW = [1, 0.3, 0.1], PAD = 4;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let lift = value;

  // Fitted to the tallest pose (the longest bar fully lifted at the slider's far end), so nothing leaves the frame.
  const C = Cam(45, 0.5, 3.75);
  fit(C, [[0, 0, 0], [T, 0, 0], [0, T, 0], [T, T, -10], [16, 18, TZ + 8 + 26], [48, 18, TZ + 8 + 26]], 200, 166);
  const P = proj(C), front = facing(C);

  // The tile: a large round, so its two rings take fourteen steps a corner (rule 09).
  const tile = rrect(0, 0, T, T, TR, 14), tileIn = rrect(TB, TB, T - TB, T - TB, TR - TB, 14);
  const g = mk("g", {}, svg);
  reflect(svg, g, P, front, tile, 0, 12);
  put(solid(g), prism(P, front, tile, tileIn, 0, TZ));

  // Bars far to near (ascending y), each a pill standing on the tile.
  const bars = BARS.map((b) => {
    const [ring, inner] = rings(b.x0, b.y0, b.x1, b.y1, BR, BB);
    return { ...b, ring, inner, s: solid(g), z: tween(b.rest), last: -1 };
  });

  /** Which bar the pointer is over, read against resting tops and the plinth's top, never the pose on screen (rule 01). */
  function hit([x, y]) {
    let best = -1, bestD = Infinity;
    bars.forEach((b, i) => {
      const [wx, wy] = unproj(C, x, y, TZ + b.rest);
      if (wx < b.x0 - PAD || wx > b.x1 + PAD || wy < b.y0 - PAD || wy > b.y1 + PAD) return;
      const d = Math.abs(wy - (b.y0 + b.y1) / 2);
      if (d < bestD) { bestD = d; best = i; }
    });
    if (best >= 0) return best;
    const [wx, wy] = unproj(C, x, y, TZ);
    if (wx < 0 || wx > T || wy < 0 || wy > T) return -1;
    bars.forEach((b, i) => {
      const d = Math.abs(wy - (b.y0 + b.y1) / 2);
      if (d < bestD) { bestD = d; best = i; }
    });
    return best;
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    bars.forEach((b) => {
      const h = tval(b.z, now);
      if (h !== b.last) { put(b.s, prism(P, front, b.ring, b.inner, TZ, TZ + h)); b.last = h; }
      if (!tdone(b.z, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  let act = -1;
  /** Raises bar a (-1 lets them all settle). The stagger spreads out from the bar raised, or the one let go. */
  function setActive(a, force) {
    if (a === act && !force) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    bars.forEach((b, i) => {
      const k = a < 0 ? 0 : FOLLOW[clamp(Math.abs(i - a), 0, 2)];
      tset(b.z, b.rest + k * lift, now, Math.abs(i - Math.max(from, 0)) * 45);
      b.s.sil.classList.toggle("hi", a < 0 ? i === 1 : i === a);
    });
    read.textContent = a < 0 ? "rest" : "bar " + (a + 1);
    B.wake();
  }

  setActive(-1, true);
  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { lift = v; if (act >= 0) setActive(act, true); },
    destroy: bag.dispose,
  };
}

export const thodzMark = {
  name: "thodz",
  means: "The THODZ mark as a plinth of three bars: the bar under the pointer rises, and its neighbours follow it up.",
  rules: [1, 2, 5, 9],
  range: [10, 18, 26],
  tour: [[228, 142], [150, 164], [190, 141], null],
  mount,
};

/**
 * Mounts the figure into `stage` the way the prototype's bench did, without
 * its controls: the stylesheet, the svg, the pointer. Returns the figure's
 * { set, destroy }; destroy empties the stage.
 */
export function mountThodzMark(stage, label) {
  HL.inject(document);
  stage.setAttribute('data-hairline', thodzMark.name);
  stage.setAttribute('role', 'img');
  if (label) stage.setAttribute('aria-label', label);
  const svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage);
  const read = { textContent: '' };
  return thodzMark.mount({ stage, svg, read }, thodzMark.range[1]);
}
