'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/**
 * "Every layer of your software", drawn literally: six glass slabs from AI
 * down to infrastructure, held inside a slowly turning security ring.
 *
 *  - the stack follows the pointer a little, like a held object;
 *  - hovering a slab lifts it, lights its edges, and shows its name on the
 *    top face, since the lower slabs' own labels are covered by the stack;
 *  - scrolling out of the hero pulls the layers apart, an exploded diagram.
 *
 * Labels are code-style identifiers, not prose, so they need no translation;
 * the whole canvas is decorative and hidden from assistive tech by the
 * wrapper. Loaded lazily by LayerStackLoader, never on reduced motion.
 */

const LAYERS = ['ai/ml', 'interface', 'app', 'api', 'data', 'infra'];

const PALETTE = {
  dark: {
    slab: '#131a2d',
    slabTop: '#1c2540',
    edge: '#5c7fff',
    edgeHot: '#3fe6cc',
    label: '#d3d9e6',
    ring: '#7b5cff',
  },
  light: {
    slab: '#ffffff',
    slabTop: '#eef2ff',
    edge: '#2e5bff',
    edgeHot: '#0f9c88',
    label: '#1c2540',
    ring: '#7b5cff',
  },
};

function useTheme() {
  const read = () =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  const [theme, setTheme] = useState(read);
  useEffect(() => {
    const mo = new MutationObserver(() => setTheme(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);
  return theme;
}

function labelTexture(text, index, color) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, c.width, c.height);
  g.fillStyle = color;
  g.globalAlpha = 0.55;
  g.font = '500 34px "IBM Plex Mono", ui-monospace, monospace';
  g.textBaseline = 'middle';
  g.fillText(String(index + 1).padStart(2, '0'), 24, 64);
  g.globalAlpha = 1;
  g.font = '600 46px "IBM Plex Mono", ui-monospace, monospace';
  g.fillText(text.toUpperCase(), 104, 66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const W = 3.1;
const H = 0.2;
const D = 2.1;

function Slab({ index, total, palette, hovered, setHovered, spread, textures }) {
  const ref = useRef();
  const edgeMat = useRef();
  const labelMat = useRef();
  const geom = useMemo(() => new RoundedBoxGeometry(W, H, D, 4, 0.09), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(W, H, D)), []);
  // The top slab names whichever layer is hovered.
  const shown = index === 0 && hovered !== null ? hovered : index;
  const tex = index === 0 ? textures[shown] : null;
  const isHot = hovered === index;

  // A short fade when the top label changes, so the swap reads as a reveal.
  useEffect(() => {
    if (labelMat.current) labelMat.current.opacity = 0.15;
  }, [shown]);
  const base = (total - 1 - index) * 0.42 - ((total - 1) * 0.42) / 2;
  const lift = useRef(0);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    lift.current = THREE.MathUtils.damp(lift.current, isHot ? 0.22 : 0, 8, delta);
    const exploded = base * (1 + spread.current * 1.35);
    ref.current.position.y = exploded + Math.sin(t * 0.9 + index * 0.7) * 0.025 + lift.current;
    edgeMat.current.opacity = THREE.MathUtils.damp(edgeMat.current.opacity, isHot ? 1 : 0.55, 8, delta);
    if (labelMat.current) labelMat.current.opacity = THREE.MathUtils.damp(labelMat.current.opacity, 1, 10, delta);
  });

  return (
    <group ref={ref}>
      <mesh
        geometry={geom}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(index);
        }}
        onPointerOut={() => setHovered((h) => (h === index ? null : h))}
      >
        <meshStandardMaterial
          color={index === 0 ? palette.slabTop : palette.slab}
          metalness={0.25}
          roughness={0.32}
          transparent
          opacity={0.92}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial
          ref={edgeMat}
          color={isHot || index === 0 ? palette.edgeHot : palette.edge}
          transparent
          opacity={0.55}
        />
      </lineSegments>
      {/* Only the top face carries a label: the lower slabs' labels were
          covered by the stack and only showed through it as a ghost. */}
      {index === 0 && (
        <mesh position={[-0.15, H / 2 + 0.002, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.4, 0.6]} />
          <meshBasicMaterial ref={labelMat} map={tex} transparent depthWrite={false} />
        </mesh>
      )}
    </group>
  );
}

function Ring({ palette, spread }) {
  const ref = useRef();
  useFrame((state, delta) => {
    ref.current.rotation.z += delta * 0.12;
    const s = 1 + spread.current * 0.25;
    ref.current.scale.setScalar(s);
  });
  return (
    <group rotation={[Math.PI / 2.15, 0, 0]}>
      <mesh ref={ref}>
        <torusGeometry args={[2.55, 0.012, 8, 160, Math.PI * 1.72]} />
        <meshBasicMaterial color={palette.ring} transparent opacity={0.75} />
      </mesh>
    </group>
  );
}

function Stack({ theme, spread, pointer, fontsReady }) {
  const group = useRef();
  const [hovered, setHovered] = useState(null);
  const palette = PALETTE[theme];
  const textures = useMemo(
    () => LAYERS.map((l, i) => labelTexture(l, i, palette.label)),
    // Redraw once webfonts are in, so the canvas uses Plex Mono.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [palette.label, fontsReady]
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const targetY = -0.55 + pointer.current.x * 0.35 + Math.sin(t * 0.18) * 0.12;
    const targetX = 0.42 + pointer.current.y * 0.12;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 3, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 3, delta);
  });

  return (
    <group ref={group}>
      {LAYERS.map((_, i) => (
        <Slab
          key={i}
          index={i}
          total={LAYERS.length}
          palette={palette}
          hovered={hovered}
          setHovered={setHovered}
          spread={spread}
          textures={textures}
        />
      ))}
      <Ring palette={palette} spread={spread} />
    </group>
  );
}

export default function LayerStack() {
  const wrap = useRef(null);
  const spread = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);
  const [fontsReady, setFontsReady] = useState(false);
  const theme = useTheme();

  useEffect(() => {
    document.fonts?.load('600 46px "IBM Plex Mono"').then(() => setFontsReady(true));

    // Scroll progress through the hero drives the explode; the pointer, read
    // window-wide, drives the tilt.
    const onScroll = () => {
      const h = wrap.current?.closest('section')?.offsetHeight || window.innerHeight;
      spread.current = Math.min(1, Math.max(0, window.scrollY / (h * 0.75)));
    };
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });

    // Stop rendering entirely while the hero is off screen.
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(wrap.current);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} className="v2-stack-canvas">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 1.6, 8.2], fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={theme === 'light' ? 1.1 : 0.55} />
        <directionalLight position={[4, 7, 5]} intensity={1.5} />
        <pointLight position={[-3, -2, 3]} intensity={14} color="#2e5bff" />
        <pointLight position={[3, 1, -2]} intensity={8} color="#3fe6cc" />
        <Stack theme={theme} spread={spread} pointer={pointer} fontsReady={fontsReady} />
      </Canvas>
    </div>
  );
}
