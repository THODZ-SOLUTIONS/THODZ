'use client';

import { useEffect, useRef } from 'react';

// The THODZ mark as a Hairline figure: three bars on a tile, the one under
// the pointer rises. Drawn in the browser once the page is idle (the figure's
// code is loaded then, not with the first bundle); the stage is an empty
// labelled box in the server HTML.
export default function HairlineMark({ label }) {
  const stage = useRef(null);
  useEffect(() => {
    let cancelled = false;
    let figure = null;
    const load = () =>
      import('@/lib/hairline/thodz-mark').then(({ mountThodzMark }) => {
        if (!cancelled && stage.current) figure = mountThodzMark(stage.current, label);
      });
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(load, { timeout: 1200 })
      : setTimeout(load, 1200);
    return () => {
      cancelled = true;
      if (window.requestIdleCallback) window.cancelIdleCallback(idle);
      else clearTimeout(idle);
      figure?.destroy();
    };
  }, [label]);
  return <div className="hero__mark" ref={stage} />;
}
