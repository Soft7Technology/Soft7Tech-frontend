"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  CHANNEL,
  createChannelGeometry,
  createCoreGeometry,
  createGrainTexture,
  createStratumGeometry,
  strataLayout,
} from "./strata";
import { useSceneTokens, type SceneTokens } from "./useSceneTokens";

export type StrataSceneProps = {
  /** 0 = top of the hero, 1 = hero scrolled out. Written by the parent. */
  progressRef: React.RefObject<number>;
  /** Pointer in -1..1 (x right, y up). Written by the parent. */
  pointerRef: React.RefObject<{ x: number; y: number }>;
  /** Render only while the hero is on screen. */
  active: boolean;
  /** Called once the first frame is on screen (poster can fade out). */
  onReady?: () => void;
};

const damp = (cur: number, target: number, k: number) =>
  cur + (target - cur) * k;

function Strata({
  progressRef,
  pointerRef,
  tokens,
  onReady,
}: Omit<StrataSceneProps, "active"> & { tokens: SceneTokens }) {
  const group = useRef<THREE.Group>(null);
  const layers = useRef<(THREE.Mesh | null)[]>([]);
  const channels = useRef<(THREE.Mesh | null)[]>([]);
  const lamp = useRef<THREE.PointLight>(null);
  const readySent = useRef(false);
  const size = useThree((s) => s.size);
  const invalidate = useThree((s) => s.invalidate);
  const compact = size.width < 1024;
  const exposure = tokens.isLight ? 1.0 : 1.12;

  // Redraw when the palette changes (exposure is applied in the frame loop).
  useEffect(() => {
    invalidate();
  }, [tokens, invalidate]);

  const layout = useMemo(() => strataLayout(), []);
  const geos = useMemo(
    () => layout.map((l, i) => createStratumGeometry(i, l.h)),
    [layout]
  );
  const channelGeos = useMemo(
    () => layout.map((l) => createChannelGeometry(l.h)),
    [layout]
  );
  const coreGeo = useMemo(() => createCoreGeometry(), []);
  const grain = useMemo(() => createGrainTexture(), []);

  useEffect(
    () => () => {
      geos.forEach((g) => g.dispose());
      channelGeos.forEach((g) => g.dispose());
      coreGeo.dispose();
      grain.dispose();
    },
    [geos, channelGeos, coreGeo, grain]
  );

  // Composition: the monolith stands right of centre on desktop, so the
  // headline can pass in front of and behind it.
  // Phones (portrait) centre it behind the headline instead.
  const narrow = size.width < 640;
  const base = narrow
    ? { x: 0.25, y: 0.55, scale: 0.72 }
    : compact
      ? { x: 1.5, y: 0.15, scale: 0.84 }
      : { x: 1.95, y: 0.12, scale: 1.02 };

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const p = progressRef.current ?? 0;
    const ptr = pointerRef.current ?? { x: 0, y: 0 };
    const motion = { moving: false };
    const step = (cur: number, target: number, k = 0.06) => {
      const next = damp(cur, target, k);
      if (Math.abs(next - target) > 1e-4) motion.moving = true;
      return next;
    };
    state.gl.toneMappingExposure = exposure;

    // Whole monolith: slow turn towards the pointer, lift and turn on scroll.
    g.rotation.y = step(g.rotation.y, -0.62 + ptr.x * 0.12 + p * 0.42);
    g.rotation.x = step(g.rotation.x, 0.02 - ptr.y * 0.04 + p * 0.05);
    g.position.y = step(g.position.y, base.y + p * 0.7);

    // Strata begin to fan out as the hero leaves: a hint of chapter 02.
    layout.forEach((l, i) => {
      const m = layers.current[i];
      const c = channels.current[i];
      if (!m || !c) return;
      const fan = p * 0.35;
      m.rotation.y = step(m.rotation.y, l.twist + (i - 3) * 0.05 * fan);
      m.position.x = step(m.position.x, l.offsetX + l.drift.x * 0.12 * fan);
      c.position.x = step(c.position.x, CHANNEL.x + l.drift.x * 0.12 * fan);
    });

    // "Flashlight": a soft light that follows the pointer across the stone.
    if (lamp.current) {
      lamp.current.position.x = step(lamp.current.position.x, ptr.x * 4.2, 0.08);
      lamp.current.position.y = step(lamp.current.position.y, ptr.y * 2.6 + 0.6, 0.08);
    }

    // Three-quarter view from slightly above, dollying in on scroll.
    const cam = state.camera;
    cam.position.z = step(cam.position.z, (compact ? 12.4 : 11) - p * 0.9);
    cam.position.y = step(cam.position.y, 2.1 - p * 0.6);
    cam.lookAt(0, 0, 0);

    if (motion.moving) state.invalidate();
    if (!readySent.current) {
      readySent.current = true;
      requestAnimationFrame(() => onReady?.());
    }
  });

  return (
    <>
      <fog attach="fog" args={[tokens.fog, 14, 26]} />
      <ambientLight color={tokens.ambient} intensity={tokens.isLight ? 1.25 : 0.7} />
      <hemisphereLight
        color={tokens.key}
        groundColor={tokens.fog}
        intensity={tokens.isLight ? 0.55 : 0.35}
      />
      <directionalLight
        position={[-5, 8, 6]}
        color={tokens.key}
        intensity={tokens.isLight ? 2.4 : 3.1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      <directionalLight
        position={[6, 1.5, -4]}
        color={tokens.rim}
        intensity={tokens.isLight ? 1.1 : 2.6}
      />
      <pointLight
        ref={lamp}
        position={[0, 0.6, 3.6]}
        color={tokens.key}
        intensity={tokens.isLight ? 4 : 9}
        distance={9}
        decay={2}
      />

      <group ref={group} position={[base.x, base.y, 0]} scale={base.scale}>
        {/* Recessed core: shows only in the gaps between floors. */}
        <mesh geometry={coreGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color={tokens.fog}
            roughness={0.95}
            metalness={0}
          />
        </mesh>

        {layout.map((l, i) => (
          <mesh
            key={`s${i}`}
            ref={(el) => {
              layers.current[i] = el;
            }}
            geometry={geos[i]}
            position={[l.offsetX, l.y, l.offsetZ]}
            rotation={[0, l.twist, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color={i % 2 === 0 ? tokens.stone : tokens.stone2}
              roughness={0.86}
              metalness={0.05}
              bumpMap={grain}
              bumpScale={0.018}
            />
          </mesh>
        ))}

        {layout.map((l, i) => (
          <mesh
            key={`c${i}`}
            ref={(el) => {
              channels.current[i] = el;
            }}
            geometry={channelGeos[i]}
            position={[CHANNEL.x, l.y + 0.035, CHANNEL.z]}
            castShadow
          >
            <meshPhysicalMaterial
              color={tokens.metal}
              metalness={0.85}
              roughness={0.3}
              clearcoat={0.5}
              clearcoatRoughness={0.25}
              emissive={tokens.accent}
              emissiveIntensity={tokens.isLight ? 0 : 0.08}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

/**
 * The hero's WebGL canvas. Renders on demand (only while something moves)
 * and stops completely when the hero is off screen.
 */
export default function StrataScene({
  progressRef,
  pointerRef,
  active,
  onReady,
}: StrataSceneProps) {
  const tokens = useSceneTokens();
  const invalidateRef = useRef<(() => void) | null>(null);

  // Pointer and scroll live outside React: wake the render loop on change.
  useEffect(() => {
    const wake = () => invalidateRef.current?.();
    window.addEventListener("pointermove", wake, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, []);

  if (!tokens.fog) return null;

  return (
    <Canvas
      frameloop={active ? "demand" : "never"}
      shadows="percentage"
      dpr={[1, 1.75]}
      camera={{ position: [0, 2.1, 11], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ invalidate, gl }) => {
        invalidateRef.current = invalidate;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
      }}
      style={{ width: "100%", height: "100%", display: "block" }}
    >
      <Strata
        progressRef={progressRef}
        pointerRef={pointerRef}
        tokens={tokens}
        onReady={onReady}
      />
    </Canvas>
  );
}
