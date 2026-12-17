'use client';

import { useEffect, useRef } from 'react';
import { mountThodzMark } from '@/lib/hairline/thodz-mark';

// The THODZ mark as a Hairline figure: three bars on a tile, the one under
// the pointer rises. Drawn in the browser; the stage is an empty labelled box
// in the server HTML.
export default function HairlineMark({ label }) {
  const stage = useRef(null);
  useEffect(() => {
    const figure = mountThodzMark(stage.current, label);
    return () => figure.destroy();
  }, [label]);
  return <div className="hero__mark" ref={stage} />;
}
