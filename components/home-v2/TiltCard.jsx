'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';

/**
 * A card that tilts toward the cursor and carries a light where the pointer
 * is (--px/--py, painted in CSS). Rendered as a link or an article.
 *
 * Mouse only: touch has no hover, and a card that tilts under a scrolling
 * thumb is just noise. Reduced motion keeps the light and drops the tilt.
 */
export function TiltCard({ as = 'a', className = '', children, max = 7, ...rest }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 200, damping: 20, mass: 0.5 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);

  function onMove(e) {
    if (e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty('--px', `${x * 100}%`);
    ref.current.style.setProperty('--py', `${y * 100}%`);
    if (!reduced) {
      px.set(x);
      py.set(y);
    }
  }
  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  const Tag = motion[as];
  return (
    <Tag
      ref={ref}
      className={`v2-tilt ${className}`.trim()}
      style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...rest}
    >
      {children}
    </Tag>
  );
}
