"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Anchor points roughly aligned with the 5 floating UI cards around the center
const NODE_ANCHORS: [number, number, number][] = [
  [-3.2, 1.55, -0.5], // WhatsApp (top-left)
  [3.15, 1.45, -0.8], // CRM (top-right)
  [-3.4, -1.35, -0.6], // Analytics (bottom-left)
  [3.25, -1.25, -0.4], // Automation (bottom-right)
  [0.15, -2.35, -1.2], // Sales (bottom-center)
];

const BROKEN_LINKS: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 4],
  [3, 4],
  [0, 3],
];

function DisconnectedLines({
  scrollProgressRef,
  reducedMotion,
  mobileScale,
}: {
  scrollProgressRef: React.RefObject<number>;
  reducedMotion: boolean;
  mobileScale: number;
}) {
  const matRef = useRef<THREE.LineBasicMaterial>(null);

  const geometry = useMemo(() => {
    // 4 broken segments per link (leaving an intentional center gap)
    const positions = new Float32Array(BROKEN_LINKS.length * 4 * 2 * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame(({ clock }) => {
    const p = scrollProgressRef.current ?? 0;
    const t = reducedMotion ? 0 : clock.getElapsedTime();
    const attr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    let offset = 0;
    for (let l = 0; l < BROKEN_LINKS.length; l++) {
      const [aIdx, bIdx] = BROKEN_LINKS[l];
      const a = NODE_ANCHORS[aIdx];
      const b = NODE_ANCHORS[bIdx];

      const driftA = Math.sin(t * 0.65 + aIdx) * 0.1;
      const driftB = Math.sin(t * 0.65 + bIdx) * 0.1;

      const ax = a[0] * mobileScale;
      const ay = a[1] + driftA;
      const az = a[2] + p * 0.8;

      const bx = b[0] * mobileScale;
      const by = b[1] + driftB;
      const bz = b[2] + p * 0.8;

      // Dashed segments stopping short of the center (broken connection)
      const dashOffset = reducedMotion ? 0 : (t * 0.08) % 0.12;
      const slices: [number, number][] = [
        [0.06 + dashOffset * 0.3, 0.22 + dashOffset * 0.3],
        [0.28, 0.39],
        [0.61, 0.72],
        [0.78 - dashOffset * 0.3, 0.94 - dashOffset * 0.3],
      ];

      for (const [s0, s1] of slices) {
        arr[offset++] = THREE.MathUtils.lerp(ax, bx, s0);
        arr[offset++] = THREE.MathUtils.lerp(ay, by, s0);
        arr[offset++] = THREE.MathUtils.lerp(az, bz, s0);

        arr[offset++] = THREE.MathUtils.lerp(ax, bx, s1);
        arr[offset++] = THREE.MathUtils.lerp(ay, by, s1);
        arr[offset++] = THREE.MathUtils.lerp(az, bz, s1);
      }
    }
    attr.needsUpdate = true;

    if (matRef.current) {
      const highlight = Math.exp(-Math.pow((p - 0.58) / 0.24, 2));
      const pulse = reducedMotion ? 0 : Math.sin(t * 2.4) * 0.08;
      matRef.current.opacity = THREE.MathUtils.clamp(
        0.22 + highlight * 0.48 + pulse,
        0.16,
        0.78
      );
    }
  });

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial
        ref={matRef}
        color="#72F58A"
        transparent
        opacity={0.32}
      />
    </lineSegments>
  );
}

function AmbientParticles({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const count = 170;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      positions[i * 3] = (s1 - Math.floor(s1) - 0.5) * 14;
      positions[i * 3 + 1] = (s2 - Math.floor(s2) - 0.5) * 9;
      positions[i * 3 + 2] = (s3 - Math.floor(s3) - 0.5) * 7 - 1.5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame(({ clock }) => {
    if (reducedMotion || !pointsRef.current) return;
    const t = clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.015;
    pointsRef.current.position.y = Math.sin(t * 0.25) * 0.14;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#72F58A"
        size={0.036}
        transparent
        opacity={0.38}
        sizeAttenuation
      />
    </points>
  );
}

function SceneRig({
  scrollProgressRef,
  reducedMotion,
}: {
  scrollProgressRef: React.RefObject<number>;
  reducedMotion: boolean;
}) {
  const size = useThree((state) => state.size);
  const mobileScale = size.width < 768 ? 0.65 : 1;

  useFrame((state) => {
    const p = scrollProgressRef.current ?? 0;
    const targetZ = THREE.MathUtils.lerp(7.8, 5.4, p);
    const targetX = reducedMotion ? 0 : state.pointer.x * 0.24;
    const targetY = reducedMotion ? 0 : state.pointer.y * 0.16;

    const cam = state.camera;
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, targetZ, 0.08);
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, targetX, 0.06);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, targetY, 0.06);
    cam.lookAt(0, 0, -0.8);
  });

  return (
    <>
      <fog attach="fog" args={["#07110D", 6.5, 15]} />
      <ambientLight intensity={0.6} color="#A1AEA5" />
      <pointLight position={[0, 2, 3]} intensity={1.6} color="#72F58A" />
      <AmbientParticles reducedMotion={reducedMotion} />
      <DisconnectedLines
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
        mobileScale={mobileScale}
      />
    </>
  );
}

export default function DisconnectedWorldCanvas({
  scrollProgressRef,
  reducedMotion,
}: {
  scrollProgressRef: React.RefObject<number>;
  reducedMotion: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7.8], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <SceneRig
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
