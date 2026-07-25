import * as THREE from "three";

/**
 * Shared, reusable materials for the 3D scene system. Reusing a small set of
 * materials keeps draw state and memory low across all sections.
 */
export const palette = {
  cream: "#F7F4EE",
  ink: "#0B0F1A",
  navy: "#0A1A3A",
  cobalt: "#1F3DFF",
  cobaltLight: "#5A73FF",
  stone: "#DDD9CE",
} as const;

export function createMaterials() {
  const panel = new THREE.MeshStandardMaterial({
    color: new THREE.Color(palette.cream),
    roughness: 0.55,
    metalness: 0.05,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
  });

  const glass = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#ffffff"),
    roughness: 0.1,
    metalness: 0,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
  });

  const accent = new THREE.MeshStandardMaterial({
    color: new THREE.Color(palette.cobalt),
    roughness: 0.35,
    metalness: 0.15,
    emissive: new THREE.Color(palette.cobalt),
    emissiveIntensity: 0.12,
  });

  const dark = new THREE.MeshStandardMaterial({
    color: new THREE.Color(palette.navy),
    roughness: 0.6,
    metalness: 0.1,
  });

  return { panel, glass, accent, dark };
}

export type SceneMaterials = ReturnType<typeof createMaterials>;

/** Clamp device pixel ratio so we never over-render on high-DPI screens. */
export const DPR_RANGE: [number, number] = [1, 1.75];
