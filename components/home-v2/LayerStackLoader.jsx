'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// three.js and R3F are ~200 KB gzipped together: they load in their own chunk,
// after first paint, and only when they will actually run.
const LayerStack = dynamic(() => import('./LayerStack'), { ssr: false });

const LAYERS = ['ai/ml', 'interface', 'app', 'api', 'data', 'infra'];

/**
 * The 3D scene costs a phone over a second of main-thread work, so it is
 * skipped where that hurts most: visitors who asked to save data, slow
 * connections, and low-memory or low-core devices. They keep the CSS stack.
 */
function deviceCanAfford3d() {
  const conn = navigator.connection;
  if (conn && (conn.saveData || /(^|-)2g$|^3g$/.test(conn.effectiveType || ''))) return false;
  if (navigator.deviceMemory && navigator.deviceMemory < 4) return false;
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) return false;
  return true;
}

function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * The CSS stack is the server render, the no-JS view, the reduced-motion view
 * and the placeholder while three.js downloads. It is the same composition as
 * the 3D one, so the swap reads as the picture coming alive, not changing.
 */
function CssStack() {
  return (
    <div className="v2-stack-css">
      <div className="v2-stack-css-scene">
        {LAYERS.map((l, i) => (
          <div key={l} className="v2-stack-css-slab" style={{ '--i': i }}>
            <span className="v2-stack-css-index">{String(i + 1).padStart(2, '0')}</span>
            <span>{l.toUpperCase()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LayerStackLoader() {
  const [use3d, setUse3d] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !deviceCanAfford3d() || !webglAvailable()) return undefined;
    // Wait for the page to finish loading, then for an idle moment, so three.js
    // never competes with the first paint or the first taps.
    let idleId;
    let timerId;
    const go = () => setUse3d(true);
    const schedule = () => {
      if ('requestIdleCallback' in window) idleId = requestIdleCallback(go, { timeout: 4000 });
      else timerId = setTimeout(go, 1500);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => {
      window.removeEventListener('load', schedule);
      if (idleId && 'cancelIdleCallback' in window) cancelIdleCallback(idleId);
      clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    if (!use3d) return undefined;
    // Give the canvas a frame to draw before the CSS stack fades out.
    const t = setTimeout(() => setReady(true), 900);
    return () => clearTimeout(t);
  }, [use3d]);

  return (
    <div className="v2-stack" data-ready={ready} aria-hidden="true">
      <CssStack />
      {use3d && <LayerStack />}
    </div>
  );
}
