import { Environment, Lightformer } from "@react-three/drei";
import type { ThreeElements } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import type { ModelType } from "@/data/products";
import { buildSpring, type SpringKind } from "./geometry";

// Materials are created once and shared by every spring in every scene.
export const steelMaterial = new THREE.MeshStandardMaterial({
  color: "#cfd7e0",
  metalness: 1,
  roughness: 0.2,
});
export const steelHighlightMaterial = new THREE.MeshStandardMaterial({
  color: "#dbe6f2",
  metalness: 1,
  roughness: 0.16,
  emissive: new THREE.Color("#00a8ff"),
  emissiveIntensity: 0.22,
});
export const darkMetalMaterial = new THREE.MeshStandardMaterial({
  color: "#2a3442",
  metalness: 0.95,
  roughness: 0.35,
});

type GroupProps = ThreeElements["group"];

function Spring({ kind, highlight }: { kind: SpringKind; highlight: boolean }) {
  const shape = useMemo(() => buildSpring(kind), [kind]);
  useEffect(() => () => shape.geometry.dispose(), [shape]);
  const material = highlight ? steelHighlightMaterial : steelMaterial;
  return (
    <>
      <mesh geometry={shape.geometry} material={material} castShadow />
      {/* Rounded caps close the open ends of the tube. */}
      <mesh position={shape.start} material={material}>
        <sphereGeometry args={[shape.wire, 12, 12]} />
      </mesh>
      <mesh position={shape.end} material={material}>
        <sphereGeometry args={[shape.wire, 12, 12]} />
      </mesh>
    </>
  );
}

/** Spring seated between two plates on a guide rod. */
function Assembly({ highlight }: { highlight: boolean }) {
  return (
    <>
      <Spring kind="compression" highlight={highlight} />
      {[1.42, -1.42].map((y) => (
        <mesh key={y} position={[0, y, 0]} material={darkMetalMaterial}>
          <cylinderGeometry args={[0.95, 0.95, 0.14, 48]} />
        </mesh>
      ))}
      <mesh material={steelMaterial}>
        <cylinderGeometry args={[0.2, 0.2, 3.3, 32]} />
      </mesh>
      <mesh position={[0, 1.75, 0]} material={darkMetalMaterial}>
        <cylinderGeometry args={[0.34, 0.34, 0.22, 6]} />
      </mesh>
    </>
  );
}

export function SpringModel({
  type,
  highlight = false,
  ...props
}: { type: ModelType; highlight?: boolean } & GroupProps) {
  return (
    <group {...props}>
      {type === "assembly" ? <Assembly highlight={highlight} /> : <Spring kind={type} highlight={highlight} />}
    </group>
  );
}

/**
 * Studio lighting rendered into an environment map: large soft panels give the
 * metal its reflections. Built in-scene, so no HDR file has to be downloaded.
 */
export function StudioEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={5} position={[0, 6, -2]} scale={[12, 3, 1]} target={[0, 0, 0]} color="#ffffff" />
      <Lightformer form="rect" intensity={3} position={[-6, 1, 2]} scale={[3, 8, 1]} target={[0, 0, 0]} color="#00a8ff" />
      <Lightformer form="rect" intensity={2.4} position={[6, 0, 1]} scale={[2, 8, 1]} target={[0, 0, 0]} color="#00e0ff" />
      <Lightformer form="ring" intensity={3} position={[0, 1, 7]} scale={3.5} target={[0, 0, 0]} color="#e6eef7" />
      <Lightformer form="rect" intensity={0.8} position={[0, -6, 0]} scale={[12, 12, 1]} target={[0, 0, 0]} color="#1a2533" />
      <Lightformer form="rect" intensity={2} position={[0, 0, -7]} scale={[10, 1, 1]} target={[0, 0, 0]} color="#c5ced8" />
    </Environment>
  );
}
