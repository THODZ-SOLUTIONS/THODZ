// What each featured project shows on the home page's device mockups.
//
// The laptop takes the project's first landscape screenshot. The phone takes
// a real mobile capture when one is listed here; otherwise it falls back to
// the tallest screenshot the case study has, cropped from the top, which is
// a stand-in rather than the real mobile view.
//
// To show the genuine mobile UI, capture the live page at about 390px wide
// (3x DPR), save it under public/work/<slug>/, and add it here.
export const PHONE_SHOTS = {
  'little-hafiz': { src: '/work/little-hafiz/phone.webp', w: 1290, h: 2796 },
};

/** { laptop, phone, phoneIsReal } for a case study, image objects or null. */
export function deviceShots(study) {
  const images = study.images || [];
  const landscape = images.filter((i) => i.w >= i.h);
  const laptop = landscape[0] || images[0] || null;

  const real = PHONE_SHOTS[study.slug];
  if (real) return { laptop, phone: real, phoneIsReal: true };

  // Fallback: the tallest image, else a different landscape shot than the
  // laptop's, so the two screens never show the same picture.
  const tallest = [...images].sort((a, b) => b.h / b.w - a.h / a.w)[0];
  const phone =
    tallest && tallest.h > tallest.w ? tallest : landscape.find((i) => i !== laptop) || laptop;
  return { laptop, phone, phoneIsReal: false };
}
