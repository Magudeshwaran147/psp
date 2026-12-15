import * as THREE from "three";
import type { ModelType } from "@/data/products";

/**
 * Procedural spring geometry.
 *
 * Every model is described as a list of points along the wire's centre line.
 * The points are joined into a smooth Catmull-Rom curve and a tube is swept
 * along it (THREE.TubeGeometry), which gives a round wire of constant diameter.
 */

const TAU = Math.PI * 2;

interface HelixOptions {
  turns: number;
  height: number;
  /** Coil radius as a function of progress t (0..1): constant, conical, barrel... */
  radius: (t: number) => number;
  /**
   * 0 = constant pitch. Towards 1 the end coils close up like a real
   * compression spring with "closed" ends, while the middle coils open out.
   */
  closedEnds: number;
  samplesPerTurn?: number;
}

/**
 * Helix: x = r·cos θ, z = r·sin θ, y rises with θ.
 * The rise uses s(t) = t − k·sin(2πt)/2π whose slope 1 − k·cos(2πt) is small
 * at both ends (tight coils) and large in the middle (open pitch).
 */
function helixPoints({ turns, height, radius, closedEnds, samplesPerTurn = 28 }: HelixOptions) {
  const count = Math.ceil(turns * samplesPerTurn);
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const theta = t * turns * TAU;
    const s = t - (closedEnds * Math.sin(TAU * t)) / TAU;
    const r = radius(t);
    points.push(new THREE.Vector3(r * Math.cos(theta), (s - 0.5) * height, r * Math.sin(theta)));
  }
  return points;
}

/** Extension spring: close-wound body plus a round hook rising over each end. */
function extensionPoints(wire: number) {
  const turns = 13;
  const R = 0.42;
  const height = turns * wire * 2.08; // coils almost touching
  const body = helixPoints({ turns, height, radius: () => R, closedEnds: 0 });
  const hook = (sign: 1 | -1) => {
    const pts: THREE.Vector3[] = [];
    const cy = height / 2 + R * 0.95;
    // Arc of a circle in the vertical X-Y plane, starting next to the last coil.
    for (let deg = -50; deg <= 215; deg += 15) {
      const a = (deg * Math.PI) / 180;
      pts.push(new THREE.Vector3(R * Math.cos(a), sign * (cy + R * Math.sin(a)), 0));
    }
    return pts;
  };
  return [...hook(-1).reverse(), ...body, ...hook(1)];
}

/** Torsion spring: tight coil body with a straight tangent leg at each end. */
function torsionPoints(wire: number) {
  const turns = 5.25; // the extra quarter turn sets the legs 90° apart
  const R = 0.5;
  const legLength = 1.35;
  const height = turns * wire * 2.3;
  const body = helixPoints({ turns, height, radius: () => R, closedEnds: 0 });
  const steps = 6;
  const startLeg: THREE.Vector3[] = [];
  const endLeg: THREE.Vector3[] = [];
  const thetaEnd = turns * TAU;
  const end = new THREE.Vector3(R * Math.cos(thetaEnd), height / 2, R * Math.sin(thetaEnd));
  const tangent = new THREE.Vector3(-Math.sin(thetaEnd), 0, Math.cos(thetaEnd));
  for (let i = steps; i >= 1; i--) {
    // At θ = 0 the helix runs along +Z, so the first leg extends back along −Z.
    startLeg.push(new THREE.Vector3(R, -height / 2, (-legLength * i) / steps));
  }
  for (let i = 1; i <= steps; i++) {
    endLeg.push(end.clone().addScaledVector(tangent, (legLength * i) / steps));
  }
  return [...startLeg, ...body, ...endLeg];
}

/** Wire form: a bent retaining clip. Corners are rounded by cutting each one short. */
function wireFormPoints() {
  const corners: [number, number, number][] = [
    [-1.15, 0.25, 0.55],
    [-1.15, 0.25, 0],
    [-1.15, -0.75, 0],
    [-0.5, -0.75, 0],
    [-0.5, 0.45, 0],
    [0, 0.95, 0],
    [0.5, 0.45, 0],
    [0.5, -0.75, 0],
    [1.15, -0.75, 0],
    [1.15, 0.25, 0],
    [1.15, 0.25, -0.55],
  ];
  const v = corners.map((c) => new THREE.Vector3(...c));
  const bend = 0.16; // distance before/after each corner where the bend starts
  const points: THREE.Vector3[] = [];
  v.forEach((p, i) => {
    const prev = v[i - 1];
    const next = v[i + 1];
    if (!prev || !next) {
      points.push(p);
      return;
    }
    points.push(p.clone().addScaledVector(prev.clone().sub(p).normalize(), bend));
    points.push(p.clone().addScaledVector(next.clone().sub(p).normalize(), bend));
    // Anchor the middle of the straight so the curve does not wander.
    points.push(p.clone().lerp(next, 0.5));
  });
  return points;
}

export interface SpringShape {
  geometry: THREE.TubeGeometry;
  /** Wire radius, used for the rounded end caps. */
  wire: number;
  start: THREE.Vector3;
  end: THREE.Vector3;
}

export type SpringKind = Exclude<ModelType, "assembly">;

export function buildSpring(kind: SpringKind, detail = 1): SpringShape {
  let wire = 0.085;
  let points: THREE.Vector3[];
  let tension = 0.5;

  switch (kind) {
    case "compression":
      points = helixPoints({ turns: 8, height: 2.5, radius: () => 0.62, closedEnds: 0.72 });
      break;
    case "extension":
      wire = 0.06;
      points = extensionPoints(wire);
      break;
    case "torsion":
      wire = 0.07;
      points = torsionPoints(wire);
      break;
    case "wireform":
      wire = 0.06;
      tension = 0.25;
      points = wireFormPoints();
      break;
    case "automotive":
      // Barrel-shaped heavy-gauge coil, as used for suspension-type springs.
      wire = 0.125;
      points = helixPoints({
        turns: 6.5,
        height: 2.7,
        radius: (t) => 0.6 + 0.2 * Math.sin(Math.PI * t),
        closedEnds: 0.7,
      });
      break;
    case "custom":
      // Conical spring: the coil radius tapers linearly from base to tip.
      wire = 0.07;
      points = helixPoints({ turns: 7, height: 2.1, radius: (t) => 0.9 - 0.52 * t, closedEnds: 0.55 });
      break;
  }

  const curve = new THREE.CatmullRomCurve3(points, false, "catmullrom", tension);
  const tubularSegments = Math.round(Math.min(900, points.length * 3) * detail);
  const geometry = new THREE.TubeGeometry(curve, tubularSegments, wire, detail < 1 ? 6 : 12, false);
  const start = points[0] ?? new THREE.Vector3();
  const end = points[points.length - 1] ?? new THREE.Vector3();
  return { geometry, wire, start, end };
}

/** Spring used by the scroll-driven production scene (coiled turn by turn). */
export function buildCoilingSpring() {
  const wire = 0.05;
  const points = helixPoints({ turns: 9, height: 2.3, radius: () => 0.36, closedEnds: 0.7 });
  const curve = new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.5);
  const tubularSegments = points.length * 3;
  const radialSegments = 12;
  const geometry = new THREE.TubeGeometry(curve, tubularSegments, wire, radialSegments, false);
  return { geometry, curve, tubularSegments, radialSegments, wire, turns: 9, radius: 0.36, tip: points[0] ?? new THREE.Vector3() };
}
