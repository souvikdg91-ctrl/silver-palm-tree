"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { createMaterials, palette } from "@/lib/three";
import { lerp, smoothstep } from "@/lib/utils";

/**
 * The shared cinematic composition. Abstract architectural layers and cobalt
 * pathways represent one connected operating system. Scroll progress (0..1)
 * drives the narrative:
 *   0.00  Hero — layers gathered into one connected structure
 *   0.15  Opportunity — modules separate, revealing fragmentation gaps
 *   0.35  Ecosystem — three distinct layers (physical / intelligence / consumer)
 *   0.60  Product & intelligence — layers tilt and settle
 *   1.00  Resolution — layers converge into one stable structure again
 *
 * Everything reads from a ref updated outside React, so the scene animates
 * without triggering React re-renders. `invalidate()` is called by the parent
 * on scroll/pointer so the frameloop stays on demand (no idle rendering).
 */
type SceneContentProps = {
  progressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  mobile: boolean;
  reduced: boolean;
};

const LAYER_COUNT = 3;

export function SceneContent({ progressRef, pointerRef, mobile, reduced }: SceneContentProps) {
  const materials = useMemo(() => createMaterials(), []);
  const { camera } = useThree();

  const group = useRef<THREE.Group>(null);
  const layerRefs = useRef<THREE.Group[]>([]);
  const pathRef = useRef<THREE.Group>(null);

  // Precompute per-layer resting data. Kept small and reused.
  const layers = useMemo(
    () =>
      Array.from({ length: LAYER_COUNT }, (_, i) => ({
        baseY: (i - (LAYER_COUNT - 1) / 2) * 1.35,
        color: [palette.cobalt, palette.ink, palette.stone][i],
        panels: mobile ? 3 : 5,
      })),
    [mobile]
  );

  useFrame(() => {
    const p = progressRef.current;
    const pointer = pointerRef.current;

    // Fragmentation rises then resolves (bell curve peaking mid-scroll).
    const fragment = smoothstep(0.1, 0.4, p) * (1 - smoothstep(0.75, 1, p));
    // Ecosystem separation of the three layers.
    const spread = smoothstep(0.25, 0.55, p) * (1 - smoothstep(0.85, 1, p) * 0.6);

    if (group.current) {
      // Subtle, controlled camera-like rotation of the whole system.
      const targetRotY = lerp(-0.25, 0.35, p) + (reduced ? 0 : pointer.x * 0.12);
      const targetRotX = 0.1 + (reduced ? 0 : pointer.y * 0.08);
      group.current.rotation.y += (targetRotY - group.current.rotation.y) * 0.06;
      group.current.rotation.x += (targetRotX - group.current.rotation.x) * 0.06;
    }

    layerRefs.current.forEach((layer, i) => {
      if (!layer) return;
      const base = layers[i].baseY;
      // Layers separate during ecosystem phase, converge at the end.
      const targetY = base * (1 + spread * 0.9);
      const targetX = fragment * (i - 1) * 0.6;
      layer.position.y += (targetY - layer.position.y) * 0.06;
      layer.position.x += (targetX - layer.position.x) * 0.06;
      // Gentle counter-rotation gives depth without constant spinning.
      layer.rotation.z += ((i - 1) * 0.04 * spread - layer.rotation.z) * 0.05;
    });

    if (pathRef.current) {
      // Cobalt pathway fades as fragmentation peaks, returns on resolution.
      const conn = 1 - fragment * 0.7;
      pathRef.current.children.forEach((child) => {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.opacity += (conn * 0.9 - mat.opacity) * 0.08;
      });
      pathRef.current.position.y = lerp(0, 0.2, p);
    }

    // Slow, minimal camera dolly for depth across the narrative.
    const camZ = lerp(7.5, 6.2, smoothstep(0, 1, p));
    camera.position.z += (camZ - camera.position.z) * 0.05;
    camera.position.y += (lerp(0.6, -0.2, p) - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={group} dispose={null}>
      {/* Connecting cobalt pathway — vertical spine through the layers. */}
      <group ref={pathRef}>
        {Array.from({ length: mobile ? 3 : 5 }).map((_, i) => (
          <mesh key={i} position={[0, (i - 2) * 0.9, 0]} material={materials.accent.clone()}>
            <boxGeometry args={[0.08, 0.55, 0.08]} />
          </mesh>
        ))}
      </group>

      {/* Three architectural layers of translucent panels. */}
      {layers.map((layer, i) => (
        <group
          key={i}
          ref={(el) => {
            if (el) layerRefs.current[i] = el;
          }}
          position={[0, layer.baseY, 0]}
        >
          {Array.from({ length: layer.panels }).map((_, j) => {
            const angle = (j / layer.panels) * Math.PI * 2;
            const radius = 1.9;
            return (
              <mesh
                key={j}
                position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
                rotation={[0, -angle + Math.PI / 2, 0]}
                material={j % 2 === 0 ? materials.glass : materials.panel}
              >
                <boxGeometry args={[1.15, 0.7, 0.05]} />
              </mesh>
            );
          })}
          {/* Central node for the layer. */}
          <mesh material={i === 0 ? materials.accent : materials.panel}>
            <icosahedronGeometry args={[0.42, 0]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
