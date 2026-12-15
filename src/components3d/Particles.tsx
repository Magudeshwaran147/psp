import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/** Field of small glowing points that drifts slowly: "technical dust". */
export function Particles({
  count,
  spread,
  animate,
}: {
  count: number;
  spread: [number, number, number];
  animate: boolean;
}) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      array[i * 3] = (Math.random() - 0.5) * spread[0];
      array[i * 3 + 1] = (Math.random() - 0.5) * spread[1];
      array[i * 3 + 2] = (Math.random() - 0.5) * spread[2];
    }
    return array;
  }, [count, spread]);

  useFrame((_, delta) => {
    if (animate && ref.current) ref.current.rotation.y += delta * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#34d6ff"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
