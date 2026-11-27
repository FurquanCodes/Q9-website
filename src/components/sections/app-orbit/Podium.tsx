"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { APP_ORBIT_CONFIG } from "@/config/appOrbit";
import type { EntranceProgressState } from "@/hooks/useOrbitSimulation";
import {
  createBevelledCylinderGeometry,
  createBrushedMetalRoughnessTexture,
} from "./materials";

interface PodiumProps {
  entranceRef?: React.RefObject<EntranceProgressState>;
  isDark?: boolean;
}

const BEAM_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const BEAM_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uCoreColor;
  uniform float uOpacity;
  uniform float uPulse;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    // Crisp luminous lift right above emitter, feathering organically up into the glass slab
    float bottomFade = smoothstep(0.0, 0.08, vUv.y);
    float topFade = 1.0 - smoothstep(0.32, 1.0, vUv.y);
    float verticalMask = bottomFade * topFade;

    float facing = abs(dot(normalize(vNormalWorld), normalize(vViewDir)));
    // Soft outer veil + crisp glass-pillar rim sheen (echoes reference vertical reflection)
    float radialSoft = pow(facing, 1.6);
    float pillarRim = pow(1.0 - facing, 2.6) * 0.45 * (1.0 - vUv.y * 0.65);

    vec3 col = mix(uColor, uCoreColor, smoothstep(0.0, 0.4, 1.0 - vUv.y));
    float alpha = verticalMask * (radialSoft * 0.85 + pillarRim) * uOpacity * uPulse;
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * 3-tier bevelled brushed champagne-silver & 24k gold metallic podium with a glowing
 * orange emitter ring, clean upward light shaft, reflective floor disc, and ripples.
 */
export function Podium({ entranceRef, isDark = false }: PodiumProps) {
  const cfg = APP_ORBIT_CONFIG.podium;
  const colors = APP_ORBIT_CONFIG.colors;
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  const emitterMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const emitterDiscMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const beamMatRef = useRef<THREE.ShaderMaterial>(null);
  const rippleRefs = useRef<(THREE.Mesh | null)[]>([]);
  const rippleMatRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([]);

  const brushedRoughnessMap = useMemo(
    () => createBrushedMetalRoughnessTexture(),
    []
  );

  const { baseY, tiers } = cfg;

  const tierData = useMemo(() => {
    const built: Array<
      (typeof tiers)[number] & {
        index: number;
        centerY: number;
        topY: number;
        geom: THREE.LatheGeometry;
      }
    > = [];
    let cursorY: number = baseY;

    for (let index = 0; index < tiers.length; index++) {
      const tier = tiers[index];
      const centerY = cursorY + tier.height / 2;
      const topY = cursorY + tier.height;
      const geom = createBevelledCylinderGeometry(
        tier.radius,
        tier.height,
        tier.bevel,
        88
      );
      built.push({ ...tier, index, centerY, topY, geom });
      cursorY = topY;
    }

    return built;
  }, [baseY, tiers]);

  const podiumTopY = tierData[tierData.length - 1]?.topY ?? cfg.baseY + 0.405;

  const beamUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#FFA42C") },
      uCoreColor: { value: new THREE.Color("#FFF4DC") },
      uOpacity: { value: cfg.lightBeam.opacity as number },
      uPulse: { value: 1.0 },
    }),
    [cfg.lightBeam.opacity]
  );

  useEffect(() => {
    beamUniforms.uColor.value.set(isDark ? "#FF6A00" : "#FFA42C");
    beamUniforms.uCoreColor.value.set(isDark ? "#94A3B8" : "#FFF4DC");
    beamUniforms.uOpacity.value = isDark ? 0.09 : cfg.lightBeam.opacity;
  }, [beamUniforms, isDark, cfg.lightBeam.opacity]);

  useEffect(() => {
    return () => {
      tierData.forEach((t) => t.geom.dispose());
      brushedRoughnessMap?.dispose();
    };
  }, [tierData, brushedRoughnessMap]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const entranceP = entranceRef?.current.podium ?? 1;
    const easedP = 1 - Math.pow(1 - entranceP, 2.2);
    const pulseWave = Math.sin(t * cfg.emitterRing.pulseSpeed) * 0.5 + 0.5;

    const darkMode = isDarkRef.current;

    if (emitterMatRef.current) {
      emitterMatRef.current.emissiveIntensity =
        ((darkMode ? 1.35 : cfg.emitterRing.emissiveIntensity) +
          pulseWave * (darkMode ? 0.22 : cfg.emitterRing.pulseAmplitude)) *
        easedP;
    }

    if (emitterDiscMatRef.current) {
      emitterDiscMatRef.current.emissiveIntensity = (darkMode ? 0.22 : 0.85) * easedP;
    }

    if (beamMatRef.current) {
      beamMatRef.current.uniforms.uPulse.value = (0.86 + pulseWave * 0.22) * easedP;
    }

    const cycle = cfg.ripples.cycleDurationSec;
    for (let i = 0; i < cfg.ripples.count; i++) {
      const mesh = rippleRefs.current[i];
      const mat = rippleMatRefs.current[i];
      if (!mesh || !mat) continue;

      const phase = ((t / cycle + i / cfg.ripples.count) % 1 + 1) % 1;
      const eased = 1 - Math.pow(1 - phase, 2.2);
      const scale = THREE.MathUtils.lerp(1.0, cfg.ripples.maxScale, eased);
      mesh.scale.set(scale, scale, 1);

      const fadeIn = Math.min(1, phase / 0.14);
      const fadeOut = Math.pow(1 - phase, 1.8);
      mat.opacity = cfg.ripples.baseOpacity * (darkMode ? 0.55 : 1) * fadeIn * fadeOut * easedP;
    }
  });

  return (
    <group>
      {/* 3 stacked bevelled metallic cylinders */}
      {tierData.map((tier) => {
        const darkTierColor =
          tier.index === 0 ? "#161924" : tier.index === 1 ? "#1E2333" : "#282E42";
        return (
          <mesh
            key={`podium-tier-${tier.index}`}
            geometry={tier.geom}
            position={[0, tier.centerY, 0]}
            receiveShadow
            castShadow
          >
            <meshStandardMaterial
              color={isDark ? darkTierColor : tier.color}
              metalness={tier.metalness}
              roughness={tier.roughness}
              roughnessMap={brushedRoughnessMap ?? undefined}
              envMapIntensity={isDark ? 1.15 : 1.65}
            />
          </mesh>
        );
      })}

      {/* Recessed groove on top tier for crisp metallic depth */}
      <mesh
        position={[0, podiumTopY + 0.002, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry
          args={[cfg.emitterRing.radius * 0.86, cfg.emitterRing.radius * 1.14, 72]}
        />
        <meshStandardMaterial
          color={isDark ? "#0A0C12" : "#3C250D"}
          metalness={0.88}
          roughness={0.32}
        />
      </mesh>

      {/* Emissive glowing orange ring on top tier */}
      <mesh
        position={[0, podiumTopY + 0.009, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry
          args={[cfg.emitterRing.radius, cfg.emitterRing.tubeRadius, 24, 96]}
        />
        <meshStandardMaterial
          ref={emitterMatRef}
          color={isDark ? "#FF6A00" : colors.orangeBright}
          emissive={isDark ? "#FF6A00" : colors.orangeBright}
          emissiveIntensity={isDark ? 1.35 : cfg.emitterRing.emissiveIntensity}
          metalness={0.35}
          roughness={0.16}
          toneMapped={false}
        />
      </mesh>

      {/* Luminous emitter disc / dark obsidian lens inside top ring */}
      <mesh
        position={[0, podiumTopY + 0.006, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <circleGeometry args={[cfg.emitterRing.radius * 0.88, 64]} />
        <meshStandardMaterial
          ref={emitterDiscMatRef}
          color={isDark ? "#121622" : "#FFF8EB"}
          emissive={isDark ? "#FF6A00" : colors.orangeBright}
          emissiveIntensity={isDark ? 0.22 : 0.85}
          metalness={0.15}
          roughness={0.28}
          toneMapped={false}
        />
      </mesh>

      {/* Clean vertical upward light pillar rising neatly into the hero glass slab */}
      <mesh position={[0, podiumTopY + cfg.lightBeam.height / 2, 0]} renderOrder={4}>
        <cylinderGeometry
          args={[
            cfg.lightBeam.topRadius,
            cfg.lightBeam.bottomRadius,
            cfg.lightBeam.height,
            48,
            1,
            true,
          ]}
        />
        <shaderMaterial
          ref={beamMatRef}
          vertexShader={BEAM_VERTEX_SHADER}
          fragmentShader={BEAM_FRAGMENT_SHADER}
          uniforms={beamUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.NormalBlending}
        />
      </mesh>

      {/* Sleek subtle architectural brushed-champagne floor ring right around podium base */}
      <mesh
        position={[0, cfg.baseY + 0.002, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[1.68, 2.02, 96]} />
        <meshBasicMaterial
          color={isDark ? "#2D3548" : "#E5CCA0"}
          transparent
          opacity={isDark ? 0.28 : 0.22}
          depthWrite={false}
        />
      </mesh>

      {/* Expanding concentric ripple rings on the floor */}
      {Array.from({ length: cfg.ripples.count }).map((_, idx) => (
        <mesh
          key={`podium-ripple-${idx}`}
          ref={(el) => {
            rippleRefs.current[idx] = el;
          }}
          position={[0, cfg.baseY + 0.004 + idx * 0.001, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry
            args={[
              cfg.ripples.innerRadius,
              cfg.ripples.innerRadius + cfg.ripples.thickness,
              96,
            ]}
          />
          <meshBasicMaterial
            ref={(el) => {
              rippleMatRefs.current[idx] = el;
            }}
            color={colors.orangePrimary}
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}
