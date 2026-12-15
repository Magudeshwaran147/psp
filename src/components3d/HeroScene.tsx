import { Line } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Particles } from "./Particles";
import { SpringModel, StudioEnvironment } from "./SpringModel";

const SPREAD: [number, number, number] = [18, 10, 12];
const cameraTarget = new THREE.Vector3();

/** Thin additive arcs orbiting the spring: the "light trails". */
function LightTrails({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!animate || !group.current) return;
    group.current.children.forEach((child, i) => {
      child.rotation.z += delta * (0.25 + i * 0.12) * (i % 2 ? -1 : 1);
    });
  });
  const arcs = [
    { r: 1.55, tilt: 1.2, arc: Math.PI * 0.8, color: "#00a8ff" },
    { r: 1.95, tilt: 1.45, arc: Math.PI * 0.5, color: "#00e0ff" },
    { r: 2.4, tilt: 1.7, arc: Math.PI * 0.65, color: "#00a8ff" },
  ];
  return (
    <group ref={group}>
      {arcs.map((a) => (
        <mesh key={a.r} rotation={[a.tilt, 0.2, 0]}>
          <torusGeometry args={[a.r, 0.007, 6, 96, a.arc]} />
          <meshBasicMaterial color={a.color} transparent opacity={0.7} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

/** Text drawn to a small canvas and shown as a camera-facing sprite. */
function Label({ text, position }: { text: string; position: [number, number, number] }) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 96;
    const g = canvas.getContext("2d");
    if (g) {
      g.font = "500 46px Inter, system-ui, sans-serif";
      g.fillStyle = "#00e0ff";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(text, 128, 50);
    }
    return new THREE.CanvasTexture(canvas);
  }, [text]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <sprite position={position} scale={[0.5, 0.19, 1]}>
      <spriteMaterial map={texture} transparent depthWrite={false} toneMapped={false} fog={false} />
    </sprite>
  );
}

/** Dimension lines with marching dashes, like a drawing callout. */
function MeasurementLines({ animate }: { animate: boolean }) {
  const refs = useRef<Array<{ material: { dashOffset: number } } | null>>([]);
  useFrame((_, delta) => {
    if (!animate) return;
    refs.current.forEach((line) => {
      if (line) line.material.dashOffset -= delta * 0.25;
    });
  });
  const lines: [number, number, number][][] = [
    // Free length
    [[1.15, -1.3, 0], [1.15, 1.3, 0]],
    [[0.95, 1.3, 0], [1.35, 1.3, 0]],
    [[0.95, -1.3, 0], [1.35, -1.3, 0]],
    // Outer diameter
    [[-0.68, 1.75, 0], [0.68, 1.75, 0]],
    [[-0.68, 1.6, 0], [-0.68, 1.9, 0]],
    [[0.68, 1.6, 0], [0.68, 1.9, 0]],
  ];
  return (
    <group>
      {lines.map((points, i) => (
        <Line
          key={i}
          ref={(node) => {
            refs.current[i] = node as unknown as { material: { dashOffset: number } } | null;
          }}
          points={points}
          color="#00e0ff"
          lineWidth={1}
          dashed
          dashSize={0.07}
          gapSize={0.05}
          transparent
          opacity={0.75}
        />
      ))}
      <Label text="L₀" position={[1.5, 0, 0]} />
      <Label text="Ø D" position={[0, 2.05, 0]} />
    </group>
  );
}

function Stage({ animate }: { animate: boolean }) {
  const rig = useRef<THREE.Group>(null);
  const spring = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const viewportWidth = useThree((s) => s.viewport.width);
  const wide = viewportWidth > 7.5;

  // The hero text sits above the canvas, so track the pointer on the window.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const ease = 1 - Math.exp(-delta * 3);
    // Scroll progress through the hero (0 at top, 1 after one screen).
    const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2);

    // Camera: dolly in and rise as the visitor scrolls.
    cameraTarget.set(-scroll * 1.6, 0.3 + scroll * 1.8, 7.2 - scroll * 2.4);
    state.camera.position.lerp(cameraTarget, ease);
    state.camera.lookAt(0, 0, 0);

    if (rig.current) {
      // Subtle tilt towards the pointer.
      rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, pointer.current.y * 0.12, ease);
      rig.current.rotation.z = THREE.MathUtils.lerp(rig.current.rotation.z, -0.28 - pointer.current.x * 0.1, ease);
    }
    if (spring.current && animate) {
      spring.current.rotation.y += delta * 0.3;
      // Gentle breathing compression.
      spring.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 0.9) * 0.025;
    }
  });

  return (
    <group position={wide ? [viewportWidth * 0.22, 0.1, 0] : [viewportWidth * 0.2, -1.25, 0]} scale={wide ? 1.15 : 0.6}>
      <group ref={rig} rotation={[0, 0, -0.28]}>
        <SpringModel ref={spring} type="compression" />
        <MeasurementLines animate={animate} />
      </group>
      <LightTrails animate={animate} />
    </group>
  );
}

export default function HeroScene({
  reducedMotion,
  lowPower,
}: {
  reducedMotion: boolean;
  lowPower: boolean;
}) {
  return (
    <Canvas
      dpr={[1, lowPower ? 1.25 : 1.75]}
      camera={{ position: [0, 0.3, 7.2], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
    >
      {/* Fog fades distant particles and the grid into the background for depth. */}
      <fog attach="fog" args={["#080b10", 10, 26]} />
      <ambientLight intensity={0.15} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-4, -1, 3]} intensity={30} color="#00a8ff" />
      <StudioEnvironment />
      <Stage animate={!reducedMotion} />
      <Particles count={lowPower ? 180 : 520} spread={SPREAD} animate={!reducedMotion} />
      <gridHelper args={[60, 60, "#15405f", "#0f1d2c"]} position={[0, -2.6, 0]} />
    </Canvas>
  );
}
