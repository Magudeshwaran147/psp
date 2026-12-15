import { ContactShadows, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import type * as THREE from "three";
import type { ModelType } from "@/data/products";
import { SpringModel, StudioEnvironment } from "./SpringModel";

function Turntable({
  model,
  speed,
  highlight,
  selectable,
}: {
  model: ModelType;
  speed: number;
  highlight: boolean;
  selectable: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [selected, setSelected] = useState(false);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * speed;
  });
  return (
    <group rotation={[0.18, 0, 0.16]}>
      <SpringModel
        ref={ref}
        type={model}
        highlight={highlight || hovered || selected}
        {...(selectable
          ? {
              // Hover highlights the part; click keeps it selected.
              onPointerOver: () => setHovered(true),
              onPointerOut: () => setHovered(false),
              onClick: () => setSelected((s) => !s),
            }
          : {})}
      />
    </group>
  );
}

export interface ViewerSceneProps {
  model: ModelType;
  /** Drag to rotate (and optionally zoom) with orbit controls. */
  interactive: boolean;
  zoom: boolean;
  /** Spins faster and glows, used for card hover. */
  active: boolean;
  reducedMotion: boolean;
}

export default function ViewerScene({ model, interactive, zoom, active, reducedMotion }: ViewerSceneProps) {
  const spin = reducedMotion ? 0 : active ? 1.5 : 0.35;
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.5, 6.4], fov: 32 }}
      gl={{ antialias: true, alpha: true }}
      style={{ touchAction: interactive ? "none" : "pan-y" }}
    >
      <ambientLight intensity={0.2} />
      <directionalLight position={[3, 5, 4]} intensity={1.5} />
      <pointLight position={[-3, -1, 2]} intensity={14} color="#00a8ff" />
      <StudioEnvironment />
      <Turntable model={model} speed={interactive ? 0 : spin} highlight={active} selectable={interactive} />
      <ContactShadows position={[0, -1.9, 0]} opacity={0.55} scale={9} blur={2.6} far={4} resolution={256} frames={interactive ? Infinity : 1} />
      {interactive && (
        <OrbitControls
          enablePan={false}
          enableZoom={zoom}
          autoRotate={!reducedMotion}
          autoRotateSpeed={1.4}
          minDistance={3.4}
          maxDistance={9}
          enableDamping
        />
      )}
    </Canvas>
  );
}
