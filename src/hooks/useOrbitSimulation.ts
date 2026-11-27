import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { APP_ORBIT_CONFIG } from "@/config/appOrbit";

export interface OrbitSimulationState {
  /** Accumulated inner orbit angle offset (radians) */
  innerOffset: number;
  /** Accumulated outer orbit angle offset (radians) */
  outerOffset: number;
  /** Current normalized speed multiplier (1 = full speed, 0 = paused) */
  speedMultiplier: number;
  /** Raw elapsed time for gentle secondary motion */
  elapsed: number;
}

export interface EntranceProgressState {
  /** Normalized elapsed entrance timer (0..1) */
  raw: number;
  /** Podium glow build-up (0..1) */
  podium: number;
  /** Hero glass panel rise & scale-in (0..1) */
  panel: number;
  /** Orbit rings scale/draw-in (0..1) */
  rings: number;
  /** App icons burst outward from Q9 center (0..1) */
  icons: number;
}

export interface OrbitEllipseSpec {
  rx: number;
  ry: number;
  rz: number;
}

/**
 * Evaluates a point on a 3D ellipse in the tilted orbit local space:
 * position = (cos(a) * rx, sin(a) * ry, sin(a) * rz).
 */
export function evaluateOrbitPoint(
  angle: number,
  ellipse: OrbitEllipseSpec,
  target: THREE.Vector3
): THREE.Vector3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return target.set(c * ellipse.rx, s * ellipse.ry, s * ellipse.rz);
}

/**
 * Computes a closed array of 3D points along the ellipse for TubeGeometry.
 */
export function buildOrbitEllipsePoints(
  ellipse: OrbitEllipseSpec,
  segments = 128
): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    points.push(evaluateOrbitPoint(angle, ellipse, new THREE.Vector3()));
  }
  return points;
}

function segmentProgress(t: number, start: number, end: number): number {
  return THREE.MathUtils.clamp((t - start) / Math.max(0.0001, end - start), 0, 1);
}

interface UseOrbitSimulationOptions {
  /** Smoothly eases orbit speed toward 0 when true (used on icon hover) */
  isHoverPaused?: boolean;
  /** Hard pause when off-screen or tab hidden */
  frozen?: boolean;
  /** Triggers the one-shot scroll-into-view entrance sequence */
  hasEntered?: boolean;
  /** Skip entrance animation immediately to final pose (e.g., reduced motion) */
  skipEntrance?: boolean;
}

/**
 * Shared frame-rate-independent orbit & entrance simulation state updated via useFrame.
 * Stores all dynamic angles and entrance curves in refs so 60fps updates trigger zero React re-renders.
 */
export function useOrbitSimulation({
  isHoverPaused = false,
  frozen = false,
  hasEntered = true,
  skipEntrance = false,
}: UseOrbitSimulationOptions = {}) {
  const simRef = useRef<OrbitSimulationState>({
    innerOffset: 0,
    outerOffset: 0,
    speedMultiplier: 1,
    elapsed: 0,
  });

  const entranceRef = useRef<EntranceProgressState>({
    raw: skipEntrance ? 1 : 0,
    podium: skipEntrance ? 1 : 0,
    panel: skipEntrance ? 1 : 0,
    rings: skipEntrance ? 1 : 0,
    icons: skipEntrance ? 1 : 0,
  });

  const hoverPausedRef = useRef(isHoverPaused);
  hoverPausedRef.current = isHoverPaused;

  const frozenRef = useRef(frozen);
  frozenRef.current = frozen;

  const hasEnteredRef = useRef(hasEntered);
  hasEnteredRef.current = hasEntered;

  const skipEntranceRef = useRef(skipEntrance);
  skipEntranceRef.current = skipEntrance;

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const ent = entranceRef.current;

    if (skipEntranceRef.current) {
      ent.raw = 1;
      ent.podium = 1;
      ent.panel = 1;
      ent.rings = 1;
      ent.icons = 1;
    } else if (hasEnteredRef.current && ent.raw < 1) {
      ent.raw = Math.min(
        1,
        ent.raw + dt / APP_ORBIT_CONFIG.motion.entranceDurationSec
      );
      ent.podium = segmentProgress(ent.raw, 0.0, 0.36);
      ent.panel = segmentProgress(ent.raw, 0.14, 0.56);
      ent.rings = segmentProgress(ent.raw, 0.36, 0.74);
      ent.icons = segmentProgress(ent.raw, 0.52, 1.0);
    }

    if (frozenRef.current) return;

    const state = simRef.current;
    const targetMultiplier = hoverPausedRef.current ? 0 : 1;
    state.speedMultiplier = THREE.MathUtils.damp(
      state.speedMultiplier,
      targetMultiplier,
      APP_ORBIT_CONFIG.motion.hoverSpeedLerpDamping,
      dt
    );

    state.elapsed += dt;
    state.innerOffset +=
      dt * APP_ORBIT_CONFIG.orbits.inner.speed * state.speedMultiplier;
    state.outerOffset +=
      dt * APP_ORBIT_CONFIG.orbits.outer.speed * state.speedMultiplier;
  });

  return { simRef, entranceRef };
}
