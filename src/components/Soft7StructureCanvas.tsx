"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme, Theme } from "@/components/ThemeProvider";

export type StructureState = "assembled" | "fragmented" | "connected";

/**
 * Procedural basalt micro-grain bump texture for realistic stone light response.
 */
function createBasaltGrainTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const imgData = ctx.createImageData(size, size);
  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    const idx = i / 4;
    const s = Math.sin(idx * 12.9898 + 78.233) * 43758.5453;
    const v = Math.floor((s - Math.floor(s)) * 75 + 90);
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
    data[i + 3] = 255;
  }
  ctx.putImageData(imgData, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 4);
  return tex;
}

/**
 * Creates a heavy, faceted brutalist stone volume with crisp bevels and taper.
 */
function createStoneBlock(
  points: [number, number][],
  height: number,
  taperTop = 0.85
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    shape.lineTo(points[i][0], points[i][1]);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 2,
    steps: 12,
  });

  geo.center();
  geo.rotateX(Math.PI / 2);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = THREE.MathUtils.clamp((y + height / 2) / height, 0, 1);
    const s = THREE.MathUtils.lerp(1.0, taperTop, t);
    pos.setXYZ(i, x * s, y, z * s);
  }

  geo.computeVertexNormals();
  return geo;
}

interface MonolithPiece {
  geo: THREE.BufferGeometry;
  assembledPos: [number, number, number];
  assembledRot: [number, number, number];
  fragmentedPos: [number, number, number];
  fragmentedRot: [number, number, number];
  material: "basalt" | "basalt-light" | "emerald-metal";
}

function ArchitecturalMonolith({
  scrollRef,
  stage,
  reducedMotion,
  theme,
}: {
  scrollRef?: React.RefObject<number>;
  stage: StructureState;
  reducedMotion: boolean;
  theme: Theme;
}) {
  const isLight = theme === "light";
  const groupRef = useRef<THREE.Group>(null);
  const size = useThree((state) => state.size);
  const isMobile = size.width < 768;

  const grainTex = useMemo(() => createBasaltGrainTexture(), []);

  // Substantial interlocking architectural volumes (no thin stripes)
  const pieces: MonolithPiece[] = useMemo(() => {
    // 1. Massive lower basalt base-block
    const baseGeo = createStoneBlock(
      [
        [-1.35, -0.95],
        [0.95, -1.1],
        [1.45, 0.25],
        [0.45, 1.15],
        [-1.25, 0.75],
      ],
      1.35,
      0.92
    );

    // 2. Central broad cantilevered basalt monolith body
    const bodyGeo = createStoneBlock(
      [
        [-1.05, -0.82],
        [1.15, -0.68],
        [0.88, 0.92],
        [-0.92, 0.78],
      ],
      1.75,
      0.88
    );

    // 3. Brushed-emerald metallic structural core bridging the two stone masses
    const coreGeo = createStoneBlock(
      [
        [-0.78, -0.58],
        [0.82, -0.52],
        [0.72, 0.64],
        [-0.74, 0.58],
      ],
      0.55,
      0.96
    );

    // 4. Sculpted angled upper basalt crown
    const crownGeo = createStoneBlock(
      [
        [-0.85, -0.65],
        [0.95, -0.45],
        [0.65, 0.78],
        [-0.78, 0.55],
      ],
      1.05,
      0.68
    );

    return [
      {
        geo: baseGeo,
        assembledPos: [0, -1.1, 0],
        assembledRot: [0, 0.12, 0],
        fragmentedPos: [-0.85, -1.45, -0.45],
        fragmentedRot: [0.18, 0.48, -0.14],
        material: "basalt",
      },
      {
        geo: coreGeo,
        assembledPos: [0.12, -0.22, 0.08],
        assembledRot: [0, -0.18, 0],
        fragmentedPos: [0.95, -0.25, 0.55],
        fragmentedRot: [-0.22, -0.52, 0.16],
        material: "emerald-metal",
      },
      {
        geo: bodyGeo,
        assembledPos: [-0.08, 0.52, -0.05],
        assembledRot: [0, 0.35, 0],
        fragmentedPos: [-0.75, 0.75, 0.35],
        fragmentedRot: [-0.15, 0.85, 0.2],
        material: "basalt-light",
      },
      {
        geo: crownGeo,
        assembledPos: [0.18, 1.62, 0.05],
        assembledRot: [0.06, -0.24, -0.04],
        fragmentedPos: [0.88, 1.75, -0.35],
        fragmentedRot: [0.28, -0.68, -0.22],
        material: "basalt",
      },
    ];
  }, []);

  useEffect(() => {
    return () => {
      grainTex.dispose();
      pieces.forEach((p) => p.geo.dispose());
    };
  }, [grainTex, pieces]);

  useFrame((state) => {
    const g = groupRef.current;
    if (!g) return;

    const p = scrollRef?.current ?? 0;
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    const px = reducedMotion ? 0 : state.pointer.x;
    const py = reducedMotion ? 0 : state.pointer.y;

    const targetRotY = -0.48 + px * 0.14 + Math.sin(t * 0.15) * 0.04 + p * 0.25;
    const targetRotX = 0.14 - py * 0.06 + p * 0.08;
    const targetY = (isMobile ? 0.08 : -0.1) + p * 0.45;

    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetRotY, 0.04);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetRotX, 0.04);
    g.position.y = THREE.MathUtils.lerp(g.position.y, targetY, 0.05);

    const cam = state.camera;
    const baseZ = stage === "fragmented" ? 8.6 : isMobile ? 9.2 : 8.1;
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, baseZ - p * 0.7, 0.05);
  });

  const isFrag = stage === "fragmented";

  return (
    <>
      <fog
        attach="fog"
        args={[isLight ? "#EFECE3" : "#081C15", 9.0, 19.0]}
      />

      {/* Theme-Calibrated Studio Key + Rim Lighting */}
      <ambientLight
        intensity={isLight ? 1.1 : 0.65}
        color={isLight ? "#F6F5F0" : "#244C3B"}
      />
      <directionalLight
        position={[-6, 7, 5]}
        intensity={isLight ? 3.2 : 4.2}
        color={isLight ? "#FFFFFF" : "#F6F5F0"}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
      />
      <directionalLight
        position={[2.5, 1.5, 6.5]}
        intensity={isLight ? 1.35 : 1.1}
        color={isLight ? "#F6F5F0" : "#DCE7E1"}
      />
      <directionalLight
        position={[6, -1, -3.5]}
        intensity={isLight ? 1.6 : 2.4}
        color={isLight ? "#0A3D2C" : "#2CC84D"}
      />

      <group
        ref={groupRef}
        position={[
          stage === "fragmented" ? 0 : isMobile ? 0.2 : 1.35,
          isMobile ? 0.08 : -0.1,
          0,
        ]}
        scale={stage === "fragmented" ? (isMobile ? 0.65 : 0.85) : isMobile ? 0.68 : 0.88}
      >
        {pieces.map((piece, idx) => {
          const pos = isFrag ? piece.fragmentedPos : piece.assembledPos;
          const rot = isFrag ? piece.fragmentedRot : piece.assembledRot;
          const stoneColor = isLight
            ? piece.material === "basalt-light"
              ? "#DDD9CC"
              : "#CDC8B9"
            : piece.material === "basalt-light"
            ? "#2A3630"
            : "#1F2924";

          return (
            <mesh
              key={idx}
              geometry={piece.geo}
              position={pos}
              rotation={rot}
              castShadow
              receiveShadow
            >
              {piece.material === "emerald-metal" ? (
                <meshPhysicalMaterial
                  color={isLight ? "#84A995" : "#146B4E"}
                  roughness={isLight ? 0.34 : 0.24}
                  metalness={isLight ? 0.45 : 0.78}
                  clearcoat={0.55}
                  clearcoatRoughness={0.22}
                />
              ) : (
                <meshStandardMaterial
                  color={stoneColor}
                  roughness={isLight ? 0.76 : 0.74}
                  metalness={isLight ? 0.08 : 0.18}
                  bumpMap={grainTex}
                  bumpScale={0.025}
                />
              )}
            </mesh>
          );
        })}
      </group>
    </>
  );
}

export default function Soft7StructureCanvas({
  scrollRef,
  stage = "assembled",
}: {
  scrollRef?: React.RefObject<number>;
  stage?: StructureState;
}) {
  const { theme } = useTheme();
  const reducedMotion =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.05, 8.1], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%", display: "block" }}
    >
      <ArchitecturalMonolith
        scrollRef={scrollRef}
        stage={stage}
        reducedMotion={reducedMotion}
        theme={theme}
      />
    </Canvas>
  );
}
