import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { buildCoilingSpring } from "./geometry";
import { darkMetalMaterial, steelHighlightMaterial, steelMaterial, StudioEnvironment } from "./SpringModel";

/**
 * Scroll-driven spring production.
 *
 * Everything is a pure function of one number, the scroll progress p (0..1):
 *   0.00 – 0.12  wire feeds into the machine
 *   0.12 – 0.80  the spring is coiled turn by turn
 *   0.80 – 0.88  the cut-off tool plunges in
 *   0.88 – 1.00  the finished spring is presented
 * Because nothing depends on time, scrolling back up plays it in reverse.
 */

const paintMaterial = new THREE.MeshStandardMaterial({ color: "#d5dbe2", metalness: 0.15, roughness: 0.45 });
const baseMaterial = new THREE.MeshStandardMaterial({ color: "#141a22", metalness: 0.6, roughness: 0.5 });
const screenMaterial = new THREE.MeshBasicMaterial({ color: "#00a8ff", toneMapped: false });

const FORM_Z = 0.62; // distance of the forming point in front of the faceplate
const ARMS = 8;
const smoothstep = (a: number, b: number, x: number) => {
  const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// Camera path: [progress, position, look-at target].
const cameraKeys: [number, [number, number, number], [number, number, number]][] = [
  [0, [0, 0.3, 12.5], [0.7, -0.3, 0]],
  [0.14, [2.4, 0.9, 7], [0, 0, 0.7]],
  [0.5, [3.3, 1, 4.6], [0, -0.1, 1.3]],
  [0.8, [3.9, 1.2, 5.4], [0, -0.1, 1.9]],
  [1, [2.4, 0.5, 6.4], [0, 0, 3.1]],
];
const camPos = new THREE.Vector3();
const camLook = new THREE.Vector3();
const va = new THREE.Vector3();
const vb = new THREE.Vector3();
const point = new THREE.Vector3();

function sampleCamera(p: number, distance: number) {
  let i = 0;
  while (i < cameraKeys.length - 2 && p > (cameraKeys[i + 1]?.[0] ?? 1)) i++;
  const a = cameraKeys[i];
  const b = cameraKeys[i + 1];
  if (!a || !b) return;
  const t = smoothstep(a[0], b[0], p);
  camPos.lerpVectors(va.set(...a[1]), vb.set(...b[1]), t).multiplyScalar(distance);
  camLook.lerpVectors(va.set(...a[2]), vb.set(...b[2]), t);
}

/** Stylised multi-axis CNC coiling machine: faceplate with radial tool slides. */
function Machine({ tools }: { tools: RefObject<(THREE.Group | null)[]> }) {
  return (
    <group>
      {/* Cabinet and base */}
      <mesh position={[-0.5, 0.1, -1.75]} material={paintMaterial}>
        <boxGeometry args={[7.4, 5.4, 3]} />
      </mesh>
      <mesh position={[-0.5, -3.3, -1.75]} material={baseMaterial}>
        <boxGeometry args={[7.6, 1.5, 3.2]} />
      </mesh>
      {/* Octagonal faceplate */}
      <mesh rotation={[Math.PI / 2, Math.PI / 8, 0]} position={[0, 0, -0.1]} material={darkMetalMaterial}>
        <cylinderGeometry args={[3, 3, 0.3, 8]} />
      </mesh>
      {/* Centre hub and wire guide */}
      <mesh position={[0, 0, 0.12]} material={steelMaterial}>
        <torusGeometry args={[0.62, 0.07, 12, 48]} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[-0.75, -0.36, FORM_Z]} material={darkMetalMaterial}>
        <cylinderGeometry args={[0.12, 0.16, 0.7, 20]} />
      </mesh>
      {/* Radial tool slides */}
      {Array.from({ length: ARMS }, (_, i) => (
        <group key={i} rotation={[0, 0, (i * Math.PI * 2) / ARMS + Math.PI / 8]}>
          <mesh position={[1.85, 0, 0.22]} material={baseMaterial}>
            <boxGeometry args={[1.7, 0.5, 0.34]} />
          </mesh>
          <mesh position={[2.35, 0, 0.5]} rotation={[Math.PI / 2, 0, 0]} material={steelMaterial}>
            <cylinderGeometry args={[0.4, 0.4, 0.22, 32]} />
          </mesh>
          <mesh position={[2.35, 0, 0.63]} rotation={[Math.PI / 2, 0, 0]} material={darkMetalMaterial}>
            <cylinderGeometry args={[0.14, 0.14, 0.06, 20]} />
          </mesh>
          <group
            ref={(node) => {
              tools.current[i] = node;
            }}
          >
            <mesh position={[1.1, 0, 0.46]} material={steelMaterial}>
              <boxGeometry args={[0.9, 0.16, 0.14]} />
            </mesh>
            <mesh position={[0.6, 0, FORM_Z - 0.06]} material={steelMaterial}>
              <boxGeometry args={[0.2, 0.1, 0.22]} />
            </mesh>
          </group>
        </group>
      ))}
      {/* Control panel */}
      <mesh position={[3.9, 0.9, 0.2]} material={baseMaterial}>
        <boxGeometry args={[1.3, 0.14, 0.14]} />
      </mesh>
      <mesh position={[5, 0.9, 0.5]} rotation={[0, -0.35, 0]} material={baseMaterial}>
        <boxGeometry args={[1.5, 1.2, 0.2]} />
      </mesh>
      <mesh position={[4.96, 1.05, 0.62]} rotation={[0, -0.35, 0]} material={screenMaterial}>
        <planeGeometry args={[1.1, 0.6]} />
      </mesh>
    </group>
  );
}

function Stage({ progress }: { progress: RefObject<number> }) {
  const spring = useMemo(() => buildCoilingSpring(), []);
  useEffect(() => () => spring.geometry.dispose(), [spring]);

  const smooth = useRef(0);
  const carrier = useRef<THREE.Group>(null); // places the spring's axis along the machine's Z
  const coil = useRef<THREE.Group>(null); // spins the spring about its own axis
  const body = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  const glow = useRef<THREE.PointLight>(null);
  const tools = useRef<(THREE.Group | null)[]>([]);
  const aspect = useThree((s) => s.viewport.aspect);
  // Pull the camera back on tall (phone) screens so the machine stays in frame.
  const distance = aspect < 1 ? 1.75 : aspect < 1.4 ? 1.25 : 1;

  useFrame((state, delta) => {
    // Ease towards the scroll position so the motion never jumps.
    smooth.current = THREE.MathUtils.damp(smooth.current, progress.current ?? 0, 5, delta);
    const p = smooth.current;

    const feed = smoothstep(0, 0.12, p);
    const grow = THREE.MathUtils.clamp((p - 0.12) / 0.68, 0, 1); // fraction of the spring coiled
    const cut = smoothstep(0.8, 0.86, p) * (1 - smoothstep(0.88, 0.94, p));
    const present = smoothstep(0.86, 1, p);

    // Reveal the tube up to `grow` (TubeGeometry indices run along its length).
    const segments = Math.floor(grow * spring.tubularSegments);
    spring.geometry.setDrawRange(0, segments * spring.radialSegments * 6);

    // The newest coil always sits at the forming point: finished coils are
    // pushed forward out of the machine, and the spring turns as it is wound.
    spring.curve.getPointAt(grow, point);
    if (coil.current) coil.current.rotation.y = Math.atan2(point.z, point.x) + Math.PI / 2 + present * state.clock.elapsedTime * 0.4;
    if (carrier.current) {
      carrier.current.position.set(0, 0, FORM_Z + point.y + present * 1.35);
      carrier.current.rotation.x = -Math.PI / 2 + present * 1.15;
      carrier.current.visible = grow > 0;
    }
    if (body.current) body.current.material = present > 0.5 ? steelHighlightMaterial : steelMaterial;

    // Feed wire slides in from the left and retracts after the cut.
    if (wire.current) {
      const length = feed * (1 - present);
      wire.current.scale.y = Math.max(length, 0.001);
      wire.current.position.x = -6 + length * 3;
      wire.current.visible = length > 0.01;
    }

    // Tool slides stroke in and out in step with each coil; the top one cuts.
    const coiling = grow > 0 && grow < 1 ? 1 : 0;
    tools.current.forEach((tool, i) => {
      if (!tool) return;
      const stroke = coiling * 0.09 * (1 + Math.sin(grow * spring.turns * Math.PI * 2 + i * 0.9));
      tool.position.x = 0.28 - stroke - (i === 1 ? cut * 0.3 : 0);
    });

    if (glow.current) glow.current.intensity = coiling * (5 + Math.sin(grow * 300) * 2) + cut * 14;

    sampleCamera(p, distance);
    state.camera.position.copy(camPos);
    state.camera.lookAt(camLook);
  });

  return (
    <>
      <Machine tools={tools} />
      <group ref={carrier} visible={false}>
        <group ref={coil}>
          <mesh ref={body} geometry={spring.geometry} material={steelMaterial} />
          <mesh position={spring.tip} material={steelMaterial}>
            <sphereGeometry args={[spring.wire, 12, 12]} />
          </mesh>
        </group>
      </group>
      {/* Feed wire: a cylinder along X ending at the forming point. */}
      <mesh ref={wire} rotation={[0, 0, Math.PI / 2]} position={[-6, -spring.radius, FORM_Z]} material={steelMaterial} visible={false}>
        <cylinderGeometry args={[spring.wire, spring.wire, 6, 12]} />
      </mesh>
      <pointLight ref={glow} position={[0, -0.3, FORM_Z + 0.4]} color="#00e0ff" intensity={0} distance={5} />
    </>
  );
}

export default function ProductionScene({ progress }: { progress: RefObject<number> }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.3, 12.5], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y", pointerEvents: "none" }}
    >
      <fog attach="fog" args={["#080b10", 14, 34]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 7, 8]} intensity={2.2} />
      <directionalLight position={[-6, 2, 4]} intensity={0.8} color="#00a8ff" />
      <StudioEnvironment />
      <Stage progress={progress} />
      <gridHelper args={[80, 80, "#15405f", "#0f1d2c"]} position={[0, -4.05, 0]} />
    </Canvas>
  );
}
