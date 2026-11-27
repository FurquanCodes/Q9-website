"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { APP_ORBIT_CONFIG } from "@/config/appOrbit";
import { createSoftGlowSpriteTexture } from "./materials";

interface ParticlesProps {
  liteMode?: boolean;
  isDark?: boolean;
}

interface DustSeed {
  x: number;
  y: number;
  z: number;
  scale: number;
  speedY: number;
  driftPhase: number;
  driftAmp: number;
  twinkleSpeed: number;
}

/**
 * Instanced floating golden dust motes drifting softly through the 3D stage.
 * Uses a single InstancedMesh draw call (52 motes on desktop, 18 in lite mode).
 */
export function Particles({ liteMode = false, isDark = false }: ParticlesProps) {
  const cfg = APP_ORBIT_CONFIG.particles;
  const count = liteMode ? cfg.liteCount : cfg.count;

  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const glowTexture = useMemo(() => createSoftGlowSpriteTexture(64), []);

  // Deterministic pseudo-random dust coordinates & drift seeds
  const seeds = useMemo<DustSeed[]>(() => {
    let s = 4219;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };

    return Array.from({ length: count }, () => ({
      x: (rand() - 0.5) * cfg.spreadX * 2,
      y: (rand() - 0.46) * cfg.spreadY * 2,
      z: (rand() - 0.5) * cfg.spreadZ * 2,
      scale: cfg.size * (0.55 + rand() * 1.15),
      speedY: 0.045 + rand() * 0.07,
      driftPhase: rand() * Math.PI * 2,
      driftAmp: 0.06 + rand() * 0.14,
      twinkleSpeed: 0.7 + rand() * 1.4,
    }));
  }, [count, cfg.spreadX, cfg.spreadY, cfg.spreadZ, cfg.size]);

  const planeGeom = useMemo(() => new THREE.PlaneGeometry(1, 1), []);

  useEffect(() => {
    return () => {
      planeGeom.dispose();
      glowTexture?.dispose();
    };
  }, [planeGeom, glowTexture]);

  useFrame((state) => {
    const inst = meshRef.current;
    if (!inst) return;
    const t = state.clock.elapsedTime;
    const camQuat = state.camera.quaternion;

    for (let i = 0; i < seeds.length; i++) {
      const p = seeds[i];
      // Gentle upward loop wrapped cleanly inside stage bounds
      const ySpan = cfg.spreadY * 2;
      const wrappedY =
        ((((p.y + t * p.speedY + cfg.spreadY) % ySpan) + ySpan) % ySpan) -
        cfg.spreadY;

      const x = p.x + Math.sin(t * 0.42 + p.driftPhase) * p.driftAmp;
      const z = p.z + Math.cos(t * 0.36 + p.driftPhase) * p.driftAmp;
      const pulse = 0.72 + 0.28 * Math.sin(t * p.twinkleSpeed + p.driftPhase);

      dummy.position.set(x, wrappedY, z);
      dummy.quaternion.copy(camQuat);
      dummy.scale.setScalar(p.scale * pulse * 2.2);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }

    inst.instanceMatrix.needsUpdate = true;
  });

  if (!glowTexture) return null;

  return (
    <instancedMesh
      ref={meshRef}
      args={[planeGeom, undefined, count]}
      frustumCulled={false}
      renderOrder={8}
    >
      <meshBasicMaterial
        map={glowTexture}
        color={isDark ? "#CBD5E1" : "#FFCA70"}
        transparent
        opacity={isDark ? 0.16 : cfg.opacity}
        depthWrite={false}
        toneMapped={false}
      />
    </instancedMesh>
  );
}
