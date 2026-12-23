import * as THREE from "three";

/**
 * The SOFT7 Structure: seven stone strata cantilevered around a recessed
 * core and held together by one brushed-emerald channel. Read as
 * architecture (floors on a core), not as a pile of identical boxes.
 *
 * Story states (used across chapters):
 *  - assembled  (hero)       floors twist slowly around the core
 *  - fragmented (chapter 02) floors drift apart, the channel breaks
 *  - connected  (chapter 03) floors lock into line, the channel runs through
 */

export const STRATA_COUNT = 7;
export const LAYER_GAP = 0.07;

/** Floor thicknesses: a deliberate rhythm, heavy base, thin cantilevers. */
const HEIGHTS = [0.5, 0.26, 0.42, 0.22, 0.38, 0.28, 0.46];

/** Where the channel runs through every floor (group space). */
export const CHANNEL = { x: 0.62, z: 0.5, size: 0.17 } as const;

export type StratumLayout = {
  y: number; // centre height
  h: number; // thickness
  twist: number; // rotation around Y in the assembled state
  offsetX: number; // cantilever offset
  offsetZ: number;
  /** Displacement used for the fragmented state (chapter 02). */
  drift: { x: number; y: number; z: number; rotY: number; rotZ: number };
};

const OFFSET_X = [0.0, 0.34, -0.22, 0.42, -0.3, 0.2, -0.12];
const OFFSET_Z = [0.0, -0.14, 0.12, -0.08, 0.16, -0.12, 0.04];
const TWIST = [0.0, 0.22, -0.1, 0.34, 0.06, -0.18, 0.12];
const DRIFT_X = [-0.9, 0.7, -0.4, 1.1, -1.0, 0.5, -0.6];
const DRIFT_Z = [0.3, -0.5, 0.6, -0.2, 0.4, -0.6, 0.2];

export const TOTAL_HEIGHT =
  HEIGHTS.reduce((a, b) => a + b, 0) + LAYER_GAP * (STRATA_COUNT - 1);

export function strataLayout(): StratumLayout[] {
  let cursor = -TOTAL_HEIGHT / 2;
  return HEIGHTS.map((h, i) => {
    const y = cursor + h / 2;
    cursor += h + LAYER_GAP;
    return {
      y,
      h,
      twist: TWIST[i],
      offsetX: OFFSET_X[i],
      offsetZ: OFFSET_Z[i],
      drift: {
        x: DRIFT_X[i],
        y: (i - 3) * 0.16,
        z: DRIFT_Z[i],
        rotY: (i % 2 === 0 ? 1 : -1) * (0.25 + i * 0.03),
        rotZ: (i % 3 === 0 ? -1 : 1) * 0.06,
      },
    };
  });
}

/**
 * One floor: an irregular chamfered slab with a crisp bevel. Proportions
 * change per floor so light breaks differently on each.
 */
export function createStratumGeometry(i: number, height: number): THREE.BufferGeometry {
  const w = 2.3 + Math.sin(i * 1.7) * 0.28;
  const d = 1.4 + Math.cos(i * 2.3) * 0.16;
  const ch = 0.18 + (i % 3) * 0.08; // chamfer
  const hw = w / 2;
  const hd = d / 2;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + ch, -hd);
  shape.lineTo(hw - ch * 0.5, -hd);
  shape.lineTo(hw, -hd + ch * 0.5);
  shape.lineTo(hw, hd - ch);
  shape.lineTo(hw - ch, hd);
  shape.lineTo(-hw + ch * 0.5, hd);
  shape.lineTo(-hw, hd - ch * 0.5);
  shape.lineTo(-hw, -hd + ch);
  shape.closePath();

  const bevel = Math.min(0.022, height * 0.08);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 1,
  });
  geo.center();
  geo.rotateX(-Math.PI / 2); // extrusion axis becomes the vertical
  geo.computeVertexNormals();
  return geo;
}

/** The recessed core the floors sit on: visible only in the gaps. */
export function createCoreGeometry(): THREE.BufferGeometry {
  return new THREE.BoxGeometry(1.05, TOTAL_HEIGHT * 0.995, 0.78);
}

/** A channel segment spans one floor plus its gap, so the line is continuous. */
export function createChannelGeometry(height: number): THREE.BufferGeometry {
  return new THREE.BoxGeometry(CHANNEL.size, height + LAYER_GAP + 0.002, CHANNEL.size);
}

/**
 * Fine stone grain for the bump map, generated once (no image download).
 * Deterministic so every load looks the same.
 */
export function createGrainTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  const img = ctx.createImageData(size, size);
  for (let p = 0; p < size * size; p++) {
    const s = Math.sin(p * 12.9898 + 78.233) * 43758.5453;
    const n = s - Math.floor(s);
    const row = Math.floor(p / size);
    const streak = Math.sin(row * 0.9) * 10;
    const v = Math.max(0, Math.min(255, Math.floor(110 + n * 70 + streak)));
    img.data[p * 4] = v;
    img.data[p * 4 + 1] = v;
    img.data[p * 4 + 2] = v;
    img.data[p * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}
