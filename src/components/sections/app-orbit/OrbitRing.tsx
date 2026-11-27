"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { APP_ORBIT_CONFIG } from "@/config/appOrbit";
import {
  buildOrbitEllipsePoints,
  evaluateOrbitPoint,
  type EntranceProgressState,
  type OrbitSimulationState,
} from "@/hooks/useOrbitSimulation";
import { createSoftGlowSpriteTexture } from "./materials";

interface OrbitRingProps {
  simRef: React.RefObject<OrbitSimulationState>;
  entranceRef?: React.RefObject<EntranceProgressState>;
  isDark?: boolean;
}

/**
 * Renders the tilted 3D inner (lustrous metallic molten-gold + subtle bloom filament)
 * and outer (thinner dashed champagne-gold) elliptical orbit rings centered on the hero
 * glass panel, plus 3 glossy 24k gold spheres traveling with smooth golden glow trails.
 */
export function OrbitRing({ simRef, entranceRef, isDark = false }: OrbitRingProps) {
  const cfg = APP_ORBIT_CONFIG.orbits;
  const colors = APP_ORBIT_CONFIG.colors;
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  const groupRef = useRef<THREE.Group>(null);
  const sphereRefs = useRef<(THREE.Mesh | null)[]>([]);
  const sphereHaloRefs = useRef<(THREE.Sprite | null)[]>([]);
  const trailRefs = useRef<(THREE.Sprite[] | null)[]>([]);
  const tempVecRef = useRef(new THREE.Vector3());

  // Build inner solid metallic gold ellipse tube + thin luminous inner highlight filament
  const { innerTubeGeom, innerFilamentGeom } = useMemo(() => {
    const pts = buildOrbitEllipsePoints(cfg.inner, 112);
    const curve = new THREE.CatmullRomCurve3(pts, true, "catmullrom", 0.1);
    const mainTube = new THREE.TubeGeometry(curve, 112, cfg.inner.tubeRadius, 10, true);
    const filament = new THREE.TubeGeometry(
      curve,
      112,
      cfg.inner.tubeRadius * 0.34,
      6,
      true
    );
    return { innerTubeGeom: mainTube, innerFilamentGeom: filament };
  }, [cfg.inner]);

  // Build outer thinner dashed ellipse arc tube segments + subtle faint base hairline
  const { outerDashGeoms, outerBaseHairlineGeom } = useMemo(() => {
    const dashCount = cfg.outer.dashCount;
    const fillRatio = cfg.outer.dashFillRatio;
    const step = (Math.PI * 2) / dashCount;
    const geoms: THREE.TubeGeometry[] = [];

    for (let i = 0; i < dashCount; i++) {
      const a0 = i * step;
      const a1 = a0 + step * fillRatio;
      const pts: THREE.Vector3[] = [];
      const subSteps = 6;
      for (let s = 0; s <= subSteps; s++) {
        const a = THREE.MathUtils.lerp(a0, a1, s / subSteps);
        pts.push(evaluateOrbitPoint(a, cfg.outer, new THREE.Vector3()));
      }
      const segCurve = new THREE.CatmullRomCurve3(pts, false);
      geoms.push(
        new THREE.TubeGeometry(segCurve, 6, cfg.outer.tubeRadius, 8, false)
      );
    }

    const basePts = buildOrbitEllipsePoints(cfg.outer, 160);
    const baseCurve = new THREE.CatmullRomCurve3(basePts, true, "catmullrom", 0.1);
    const baseGeom = new THREE.TubeGeometry(
      baseCurve,
      160,
      cfg.outer.tubeRadius * 0.42,
      6,
      true
    );

    return { outerDashGeoms: geoms, outerBaseHairlineGeom: baseGeom };
  }, [cfg.outer]);

  // Shared geometry & glow sprite texture for traveling gold spheres and trails
  const sphereUnitGeom = useMemo(() => new THREE.SphereGeometry(1, 32, 32), []);
  const glowSpriteTex = useMemo(() => createSoftGlowSpriteTexture(128), []);

  useEffect(() => {
    return () => {
      innerTubeGeom.dispose();
      innerFilamentGeom.dispose();
      outerDashGeoms.forEach((g) => g.dispose());
      outerBaseHairlineGeom.dispose();
      sphereUnitGeom.dispose();
      glowSpriteTex?.dispose();
    };
  }, [
    innerTubeGeom,
    innerFilamentGeom,
    outerDashGeoms,
    outerBaseHairlineGeom,
    sphereUnitGeom,
    glowSpriteTex,
  ]);

  // Update entrance ring expansion + traveling 24k gold spheres & comet trails
  useFrame(() => {
    const sim = simRef.current;
    const ringsP = entranceRef?.current.rings ?? 1;
    const easedRing = 1 - Math.pow(1 - ringsP, 3);

    if (groupRef.current) {
      const s = 0.08 + easedRing * 0.92;
      groupRef.current.scale.set(s, s, s);
      groupRef.current.visible = ringsP > 0.01;
    }

    const { trailLengthRad, trailSteps } = cfg.sphereMaterial;
    const tempVec = tempVecRef.current;

    cfg.spheres.forEach((orb, idx) => {
      const isInner = orb.orbit === "inner";
      const ellipse = isInner ? cfg.inner : cfg.outer;
      const offset = isInner ? sim.innerOffset : sim.outerOffset;
      const dir = Math.sign(isInner ? cfg.inner.speed : cfg.outer.speed) || 1;
      const angle = orb.phase + offset;

      const mesh = sphereRefs.current[idx];
      if (mesh) {
        evaluateOrbitPoint(angle, ellipse, tempVec);
        mesh.position.copy(tempVec);
      }

      const halo = sphereHaloRefs.current[idx];
      if (halo && mesh) {
        halo.position.copy(mesh.position);
      }

      const trail = trailRefs.current[idx];
      if (trail) {
        for (let s = 0; s < trailSteps; s++) {
          const sprite = trail[s];
          if (!sprite) continue;
          const u = (s + 1) / trailSteps;
          const trailAngle = angle - dir * u * trailLengthRad;
          evaluateOrbitPoint(trailAngle, ellipse, tempVec);
          sprite.position.copy(tempVec);
          const scale = orb.radius * (2.4 - u * 1.65);
          sprite.scale.set(scale, scale, 1);
          sprite.material.opacity = Math.pow(1 - u, 1.65) * (isDarkRef.current ? 0.3 : 0.52) * easedRing;
        }
      }
    });
  });

  const tiltX = THREE.MathUtils.degToRad(cfg.tiltDeg.x);
  const tiltY = THREE.MathUtils.degToRad(cfg.tiltDeg.y);
  const tiltZ = THREE.MathUtils.degToRad(cfg.tiltDeg.z);

  return (
    <group
      ref={groupRef}
      position={[0, cfg.centerY, 0]}
      rotation={[tiltX, tiltY, tiltZ]}
    >
      {/* Inner continuous lustrous metallic ellipse */}
      <mesh geometry={innerTubeGeom}>
        <meshStandardMaterial
          color={isDark ? "#94A3B8" : "#E7A23A"}
          emissive={colors.orangePrimary}
          emissiveIntensity={isDark ? 0.26 : cfg.inner.emissiveIntensity}
          metalness={0.94}
          roughness={0.14}
          envMapIntensity={isDark ? 1.35 : 2.0}
        />
      </mesh>

      {/* Thin bright core filament catching subtle selective accent */}
      <mesh geometry={innerFilamentGeom}>
        <meshStandardMaterial
          color={isDark ? "#FF8533" : "#FFD384"}
          emissive={isDark ? "#FF6A00" : colors.orangeBright}
          emissiveIntensity={isDark ? 0.62 : cfg.inner.highlightEmissiveIntensity}
          metalness={0.4}
          roughness={0.2}
          toneMapped={false}
        />
      </mesh>

      {/* Outer thinner dashed metallic ellipse */}
      <mesh geometry={outerBaseHairlineGeom}>
        <meshStandardMaterial
          color={isDark ? "#475569" : colors.gold}
          emissive={colors.orangePrimary}
          emissiveIntensity={isDark ? 0.12 : 0.25}
          metalness={0.85}
          roughness={0.22}
          transparent
          opacity={isDark ? 0.22 : 0.28}
        />
      </mesh>
      {outerDashGeoms.map((geom, i) => (
        <mesh key={`outer-dash-${i}`} geometry={geom}>
          <meshStandardMaterial
            color={isDark ? "#64748B" : "#E8B968"}
            emissive={isDark ? "#FF6A00" : colors.orangeBright}
            emissiveIntensity={isDark ? 0.24 : cfg.outer.emissiveIntensity}
            metalness={0.88}
            roughness={0.18}
            envMapIntensity={isDark ? 1.25 : 1.6}
          />
        </mesh>
      ))}

      {/* 3 glossy metallic spheres traveling along the orbit rings with soft glow trails */}
      {cfg.spheres.map((orb, idx) => (
        <group key={orb.id}>
          <mesh
            ref={(el) => {
              sphereRefs.current[idx] = el;
            }}
            geometry={sphereUnitGeom}
            scale={[orb.radius, orb.radius, orb.radius]}
          >
            <meshStandardMaterial
              color={isDark ? "#FF7A00" : cfg.sphereMaterial.color}
              metalness={cfg.sphereMaterial.metalness}
              roughness={cfg.sphereMaterial.roughness}
              envMapIntensity={cfg.sphereMaterial.envMapIntensity}
            />
          </mesh>

          {/* Subtle halo right around each orb */}
          {glowSpriteTex && (
            <sprite
              ref={(el) => {
                sphereHaloRefs.current[idx] = el;
              }}
              scale={[orb.radius * 3.4, orb.radius * 3.4, 1]}
            >
              <spriteMaterial
                map={glowSpriteTex}
                transparent
                opacity={isDark ? 0.22 : 0.42}
                depthWrite={false}
                blending={THREE.NormalBlending}
              />
            </sprite>
          )}

          {/* Tapered curved glow trail sprites behind each traveling orb */}
          {glowSpriteTex &&
            Array.from({ length: cfg.sphereMaterial.trailSteps }).map((_, s) => (
              <sprite
                key={`${orb.id}-trail-${s}`}
                ref={(el) => {
                  if (!trailRefs.current[idx]) {
                    trailRefs.current[idx] = [];
                  }
                  trailRefs.current[idx]![s] = el!;
                }}
              >
                <spriteMaterial
                  map={glowSpriteTex}
                  transparent
                  opacity={0}
                  depthWrite={false}
                  blending={THREE.NormalBlending}
                />
              </sprite>
            ))}
        </group>
      ))}
    </group>
  );
}
