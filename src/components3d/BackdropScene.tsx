import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { buildSpring } from "./geometry";
import { Particles } from "./Particles";

const SPREAD: [number, number, number] = [16, 9, 8];

/** Slow machinery-inspired backdrop: wireframe springs, rings and particles. */
function Machinery({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  // Low-detail tubes keep the wireframe light and readable.
  const coil = useMemo(() => buildSpring("compression", 0.35), []);
  const barrel = useMemo(() => buildSpring("automotive", 0.35), []);
  useEffect(
    () => () => {
      coil.geometry.dispose();
      barrel.geometry.dispose();
    },
    [coil, barrel],
  );
  const wire = useMemo(
    () => new THREE.MeshBasicMaterial({ color: "#1c8fd0", wireframe: true, transparent: true, opacity: 0.28 }),
    [],
  );
  useFrame((_, delta) => {
    if (!animate || !group.current) return;
    group.current.children.forEach((child, i) => {
      child.rotation.y += delta * (0.08 + i * 0.03) * (i % 2 ? -1 : 1);
    });
  });
  return (
    <group ref={group}>
      <mesh geometry={coil.geometry} material={wire} position={[-4.2, 0, -1]} rotation={[0.3, 0, 0.5]} scale={1.7} />
      <mesh geometry={barrel.geometry} material={wire} position={[4.4, -0.2, -2]} rotation={[-0.2, 0, -0.4]} scale={1.6} />
      <mesh material={wire} position={[0, 0, -4]} rotation={[1.2, 0, 0]}>
        <torusGeometry args={[3.2, 0.25, 8, 48]} />
      </mesh>
      <mesh material={wire} position={[0, 0, -4]} rotation={[1.2, 0, 0]}>
        <cylinderGeometry args={[1.4, 1.4, 0.5, 24, 1, true]} />
      </mesh>
    </group>
  );
}

export default function BackdropScene({ reducedMotion, lowPower }: { reducedMotion: boolean; lowPower: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.25]}
      camera={{ position: [0, 0, 8], fov: 40 }}
      gl={{ antialias: !lowPower, alpha: true }}
      style={{ touchAction: "pan-y", pointerEvents: "none" }}
    >
      <fog attach="fog" args={["#080b10", 6, 16]} />
      <Machinery animate={!reducedMotion} />
      <Particles count={lowPower ? 90 : 260} spread={SPREAD} animate={!reducedMotion} />
    </Canvas>
  );
}
