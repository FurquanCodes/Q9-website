"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { HOLOGRAPHIC_PHONE_3D_CONFIG } from "@/config/holographicPhone3D";
import type { ProductItem } from "@/content/apps";
import type { PhoneEntranceState } from "./AndroidChassis";
import { buildOrbitEllipsePoints } from "@/hooks/useOrbitSimulation";
import {
  createBevelledCylinderGeometry,
  createBrushedMetalRoughnessTexture,
  createHoverGlowRingTexture,
  createIconShadowTexture,
  createRoundedSquareAlphaTexture,
  createSoftGlowSpriteTexture,
} from "@/components/sections/app-orbit/materials";

interface HologramStageProps {
  apps: ProductItem[];
  orbitApps: ProductItem[];
  onSelectAppById: (id: string) => void;
  switchPulseRef: React.RefObject<number>;
  entranceRef: React.RefObject<PhoneEntranceState>;
  iconHoveredRef?: React.RefObject<boolean>;
  liteMode?: boolean;
  reducedMotion?: boolean;
  isDark?: boolean;
}

const HOLOGRAM_CONE_VERTEX = /* glsl */ `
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

const HOLOGRAM_CONE_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uPulse;
  uniform float uIsDark;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    // Soft vertical fade: crisp luminous glow at podium emitter, dissolving smoothly upward
    float bottomFade = smoothstep(0.0, 0.12, vUv.y);
    float topFade = 1.0 - smoothstep(0.18, 0.96, vUv.y);
    float verticalMask = bottomFade * topFade;

    // Smooth volumetric edge feather so beam sides dissolve seamlessly without hard cutoffs
    float facing = abs(dot(normalize(vNormalWorld), normalize(vViewDir)));
    float edgeFeather = smoothstep(0.0, 0.42, facing);
    float softCore = pow(facing, 1.55) * edgeFeather;

    // Subtle upward-drifting holographic horizontal scanlines
    float scanWave = sin(vUv.y * 92.0 - uTime * 3.8) * 0.5 + 0.5;
    float scanBoost = 0.86 + scanWave * 0.22;

    vec3 warmAmber = vec3(1.0, 0.64, 0.16);
    vec3 ivoryCore = vec3(1.0, 0.94, 0.78);
    vec3 darkOrange = vec3(1.0, 0.44, 0.05);
    vec3 slateCore = vec3(0.72, 0.82, 0.96);

    vec3 col = mix(warmAmber, ivoryCore, smoothstep(0.0, 0.45, 1.0 - vUv.y));
    float alpha = verticalMask * softCore * scanBoost * uOpacity * (1.0 + uPulse * 0.55);

    if (uIsDark > 0.5) {
      col = mix(darkOrange, slateCore, smoothstep(0.0, 0.5, 1.0 - vUv.y));
      alpha *= 0.42;
    }

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.68));
  }
`;

interface HologramParticleSeed {
  angle: number;
  radius: number;
  yOffset: number;
  speedY: number;
  scale: number;
  phase: number;
}

function createHologramParticleSeeds(
  count: number,
  baseSize: number
): HologramParticleSeed[] {
  let seed = 8123;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  return Array.from({ length: count }, () => ({
    angle: nextRand() * Math.PI * 2,
    radius: 0.45 + nextRand() * 1.45,
    yOffset: nextRand() * 3.4,
    speedY: 0.14 + nextRand() * 0.18,
    scale: baseSize * (0.65 + nextRand() * 1.15),
    phase: nextRand() * Math.PI * 2,
  }));
}

/**
 * Interactive clickable 3D floating app icon hovering beside the Android hologram.
 */
function FloatingOrbitIcon({
  app,
  slot,
  slotIndex,
  entranceRef,
  iconHoveredRef,
  iconTexture,
  alphaMap,
  shadowTexture,
  glowRingTexture,
  unitPlane,
  onSelect,
  reducedMotion,
  isDark = false,
}: {
  app: ProductItem;
  slot: (typeof HOLOGRAPHIC_PHONE_3D_CONFIG.orbit.iconSlots)[number];
  slotIndex: number;
  entranceRef: React.RefObject<PhoneEntranceState>;
  iconHoveredRef?: React.RefObject<boolean>;
  iconTexture: THREE.Texture;
  alphaMap: THREE.Texture | null;
  shadowTexture: THREE.Texture | null;
  glowRingTexture: THREE.Texture | null;
  unitPlane: THREE.PlaneGeometry;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
  isDark?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const glowMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const hoveredRef = useRef(false);
  const scaleRef = useRef(1);
  const swapScaleRef = useRef(1);
  const prevAppIdRef = useRef(app.id);
  const glowRef = useRef(0);

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  // Subtle gentle scale breath when a slot's app swaps (zero remount or teleport jump)
  useEffect(() => {
    if (prevAppIdRef.current !== app.id) {
      prevAppIdRef.current = app.id;
      swapScaleRef.current = 0.86;
    }
  }, [app.id]);

  const cfg = HOLOGRAPHIC_PHONE_3D_CONFIG.orbit;

  useFrame((state, rawDelta) => {
    const g = groupRef.current;
    if (!g) return;
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    // Staggered burst-out entrance from phone center to floating orbit slot
    const rawIconsP = entranceRef.current?.icons ?? 1;
    const stagger = slotIndex * 0.14;
    const localP = THREE.MathUtils.clamp((rawIconsP - stagger) / Math.max(0.01, 1 - stagger), 0, 1);
    const eased = 1 - Math.pow(1 - localP, 3);

    g.visible = localP > 0.01;
    const bob =
      Math.sin(t * 1.45 + slot.bobPhase) *
      (reducedMotion ? slot.bobAmp * 0.45 : slot.bobAmp) *
      eased;
    const px = THREE.MathUtils.lerp(0, slot.position[0], eased);
    const py = THREE.MathUtils.lerp(0.28, slot.position[1] + bob, eased);
    const pz = THREE.MathUtils.lerp(0, slot.position[2], eased);

    g.position.set(px, py, pz);
    g.quaternion.copy(state.camera.quaternion);

    const targetScale = hoveredRef.current ? cfg.iconHoverScale : 1;
    scaleRef.current = THREE.MathUtils.damp(scaleRef.current, targetScale, 9, dt);
    swapScaleRef.current = THREE.MathUtils.damp(swapScaleRef.current, 1, 7.5, dt);
    g.scale.setScalar(
      cfg.iconSize * scaleRef.current * swapScaleRef.current * (0.2 + eased * 0.8)
    );

    const targetGlow = hoveredRef.current ? 1 : 0;
    glowRef.current = THREE.MathUtils.damp(glowRef.current, targetGlow, 9, dt);
    if (glowMatRef.current) {
      glowMatRef.current.opacity = glowRef.current * 0.92;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[slot.position[0], slot.position[1], slot.position[2]]}
    >
      {/* Soft drop shadow */}
      {shadowTexture && (
        <mesh
          geometry={unitPlane}
          position={[0, -0.04, -0.03]}
          scale={[1.48, 1.48, 1]}
          renderOrder={16}
        >
          <meshBasicMaterial
            map={shadowTexture}
            transparent
            opacity={0.28}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Golden hover glow ring */}
      {glowRingTexture && (
        <mesh
          geometry={unitPlane}
          position={[0, 0, 0.01]}
          scale={[1.38, 1.38, 1]}
          renderOrder={17}
        >
          <meshBasicMaterial
            ref={glowMatRef}
            map={glowRingTexture}
            transparent
            opacity={0}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      )}

      {/* Crisp thin bezel */}
      <mesh
        geometry={unitPlane}
        position={[0, 0, 0.02]}
        scale={[1.09, 1.09, 1]}
        renderOrder={18}
      >
        <meshBasicMaterial
          color={isDark ? "#2A3042" : "#FFFFFF"}
          alphaMap={alphaMap ?? undefined}
          transparent
          opacity={0.98}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* App icon artwork */}
      <mesh
        geometry={unitPlane}
        position={[0, 0, 0.025]}
        renderOrder={19}
      >
        <meshBasicMaterial
          map={iconTexture}
          alphaMap={alphaMap ?? undefined}
          transparent
          opacity={1}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Generous invisible hit-target covering the full icon + white bezel for effortless clicks */}
      <mesh
        geometry={unitPlane}
        position={[0, 0, 0.032]}
        scale={[1.16, 1.16, 1]}
        renderOrder={20}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (e.pointerType !== "mouse") return;
          if (iconHoveredRef) iconHoveredRef.current = true;
          document.body.style.cursor = "pointer";
          setHovered(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          if (e.pointerType !== "mouse") return;
          if (iconHoveredRef) iconHoveredRef.current = false;
          document.body.style.cursor = "auto";
          setHovered(false);
        }}
        onPointerDown={(e) => {
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(app.id);
        }}
      >
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

/**
 * Complete 3D studio environment, brushed-gold hologram projector podium,
 * volumetric GLSL scanline beam, tilted metallic gold orbital ring,
 * floating golden dust particles, and 4 clickable floating 3D app icons.
 */
export function HologramStage({
  apps,
  orbitApps,
  onSelectAppById,
  switchPulseRef,
  entranceRef,
  iconHoveredRef,
  liteMode = false,
  reducedMotion = false,
  isDark = false,
}: HologramStageProps) {
  const { gl } = useThree();
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);
  const podiumCfg = HOLOGRAPHIC_PHONE_3D_CONFIG.podium;
  const orbitCfg = HOLOGRAPHIC_PHONE_3D_CONFIG.orbit;
  const partCfg = HOLOGRAPHIC_PHONE_3D_CONFIG.particles;
  const colors = HOLOGRAPHIC_PHONE_3D_CONFIG.colors;

  // Preload ALL 5 showcase app icons ONCE so React Suspense NEVER re-triggers or blinks on app switch
  const allIconUrls = useMemo(() => apps.map((a) => a.icon), [apps]);
  const loadedIcons = useTexture(allIconUrls);

  useEffect(() => {
    const maxAniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
    loadedIcons.forEach((tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
    });
  }, [loadedIcons, gl]);

  const iconTextureMap = useMemo(() => {
    const map = new Map<string, THREE.Texture>();
    apps.forEach((a, i) => {
      const tex = loadedIcons[i];
      if (tex) map.set(a.id, tex);
    });
    return map;
  }, [apps, loadedIcons]);

  const visibleOrbitApps = useMemo(() => orbitApps.slice(0, 4), [orbitApps]);

  // Shared procedural textures & geometries
  const brushedRoughness = useMemo(() => createBrushedMetalRoughnessTexture(), []);
  const unitPlane = useMemo(() => new THREE.PlaneGeometry(1, 1), []);
  const alphaMap = useMemo(() => createRoundedSquareAlphaTexture(0.24, 256), []);
  const shadowTexture = useMemo(() => createIconShadowTexture(256), []);
  const glowRingTexture = useMemo(() => createHoverGlowRingTexture(0.24, 256), []);
  const dustTexture = useMemo(() => createSoftGlowSpriteTexture(64), []);

  const podiumBaseY = podiumCfg.baseY;
  const podiumTiers = podiumCfg.tiers;
  const coneOpacity = podiumCfg.hologramCone.opacity;

  // Build stacked 3-tier bevelled metallic podium geometries
  const tierData = useMemo(() => {
    const built: Array<
      (typeof podiumTiers)[number] & {
        index: number;
        centerY: number;
        topY: number;
        geom: THREE.LatheGeometry;
      }
    > = [];
    let cursorY: number = podiumBaseY;
    for (let i = 0; i < podiumTiers.length; i++) {
      const tier = podiumTiers[i];
      const centerY = cursorY + tier.height / 2;
      const topY = cursorY + tier.height;
      const geom = createBevelledCylinderGeometry(tier.radius, tier.height, tier.bevel, 52);
      built.push({ ...tier, index: i, centerY, topY, geom });
      cursorY = topY;
    }
    return built;
  }, [podiumBaseY, podiumTiers]);

  const podiumTopY = tierData[tierData.length - 1]?.topY ?? podiumBaseY + 0.335;

  // Tilted metallic gold orbital ring wrapping gracefully around the Android phone
  const orbitRingGeom = useMemo(() => {
    const pts = buildOrbitEllipsePoints(
      { rx: orbitCfg.rx, ry: orbitCfg.ry, rz: orbitCfg.rz },
      96
    );
    const curve = new THREE.CatmullRomCurve3(pts, true, "catmullrom", 0.1);
    return new THREE.TubeGeometry(curve, 96, orbitCfg.tubeRadius, 10, true);
  }, [orbitCfg.rx, orbitCfg.ry, orbitCfg.rz, orbitCfg.tubeRadius]);

  // Volumetric hologram cone shader uniforms
  const coneUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: coneOpacity },
      uPulse: { value: 0 },
      uIsDark: { value: 0 },
    }),
    [coneOpacity]
  );

  useEffect(() => {
    coneUniforms.uIsDark.value = isDark ? 1.0 : 0.0;
  }, [coneUniforms, isDark]);

  // Instanced rising golden hologram dust particles
  const particleCount = liteMode ? partCfg.liteCount : partCfg.count;
  const particleMeshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particleSeeds = useMemo(
    () => createHologramParticleSeeds(particleCount, partCfg.size),
    [particleCount, partCfg.size]
  );

  const emitterMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const coneMatRef = useRef<THREE.ShaderMaterial>(null);
  const orbitRingGroupRef = useRef<THREE.Group>(null);
  const rippleRefs = useRef<(THREE.Mesh | null)[]>([]);
  const rippleMatRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([]);

  useEffect(() => {
    return () => {
      tierData.forEach((t) => t.geom.dispose());
      orbitRingGeom.dispose();
      unitPlane.dispose();
      brushedRoughness?.dispose();
      alphaMap?.dispose();
      shadowTexture?.dispose();
      glowRingTexture?.dispose();
      dustTexture?.dispose();
    };
  }, [
    tierData,
    orbitRingGeom,
    unitPlane,
    brushedRoughness,
    alphaMap,
    shadowTexture,
    glowRingTexture,
    dustTexture,
  ]);

  // Animate hologram beam scanlines, entrance ignition, podium switch pulse, ripples & rising dust
  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const entPodium = entranceRef.current?.podium ?? 1;
    const entRing = entranceRef.current?.ring ?? 1;
    const easedPodium = 1 - Math.pow(1 - entPodium, 2.2);
    const easedRing = 1 - Math.pow(1 - entRing, 3);

    // Decay switch pulse smoothly back to 0
    if (switchPulseRef.current > 0.001) {
      switchPulseRef.current = THREE.MathUtils.damp(
        switchPulseRef.current,
        0,
        4.2,
        dt
      );
    }
    const pulse = switchPulseRef.current;
    const idleWave = Math.sin(t * 1.6) * 0.5 + 0.5;

    const darkMode = isDarkRef.current;

    if (emitterMatRef.current) {
      emitterMatRef.current.emissiveIntensity =
        (podiumCfg.emitterRing.emissiveIntensity + idleWave * 0.35 + pulse * 1.4) *
        (darkMode ? 0.6 : 1) *
        easedPodium;
    }

    if (coneMatRef.current) {
      coneMatRef.current.uniforms.uTime.value = reducedMotion ? t * 0.35 : t;
      coneMatRef.current.uniforms.uPulse.value = pulse;
      coneMatRef.current.uniforms.uOpacity.value =
        podiumCfg.hologramCone.opacity * easedPodium;
    }

    if (orbitRingGroupRef.current) {
      const ringScale = 0.14 + easedRing * 0.86;
      orbitRingGroupRef.current.scale.setScalar(ringScale);
      orbitRingGroupRef.current.visible = entRing > 0.01;
    }

    // Expanding floor ripples
    const cycle = podiumCfg.ripples.cycleDurationSec;
    for (let i = 0; i < podiumCfg.ripples.count; i++) {
      const mesh = rippleRefs.current[i];
      const mat = rippleMatRefs.current[i];
      if (!mesh || !mat) continue;

      const phase = ((t / cycle + i / podiumCfg.ripples.count) % 1 + 1) % 1;
      const eased = 1 - Math.pow(1 - phase, 2.1);
      const scale = THREE.MathUtils.lerp(1.0, podiumCfg.ripples.maxScale, eased);
      mesh.scale.set(scale, scale, 1);

      const fadeIn = Math.min(1, phase / 0.14);
      const fadeOut = Math.pow(1 - phase, 1.8);
      mat.opacity =
        podiumCfg.ripples.baseOpacity * (darkMode ? 0.55 : 1) * fadeIn * fadeOut * easedPodium;
    }

    // Rising golden dust particles inside the hologram aura
    const inst = particleMeshRef.current;
    if (inst) {
      const camQuat = state.camera.quaternion;
      const speedMul = reducedMotion ? 0.4 : 1;
      for (let i = 0; i < particleSeeds.length; i++) {
        const p = particleSeeds[i];
        const yLoop = (p.yOffset + t * p.speedY * speedMul) % 3.4;
        const y = podiumTopY + 0.08 + yLoop;
        const driftAngle = p.angle + t * 0.12 * speedMul;
        const x = Math.cos(driftAngle) * p.radius;
        const z = Math.sin(driftAngle) * p.radius * 0.65;
        const shimmer = 0.72 + 0.28 * Math.sin(t * 1.4 + p.phase);

        dummy.position.set(x, y, z);
        dummy.quaternion.copy(camQuat);
        dummy.scale.setScalar(p.scale * shimmer * 2.2 * easedPodium);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
    }
  });

  const tiltX = THREE.MathUtils.degToRad(orbitCfg.tiltDeg.x);
  const tiltY = THREE.MathUtils.degToRad(orbitCfg.tiltDeg.y);
  const tiltZ = THREE.MathUtils.degToRad(orbitCfg.tiltDeg.z);

  return (
    <>
      {/* Balanced studio lighting & Lightformer reflections */}
      <ambientLight intensity={0.5} color="#FFFDF9" />
      <hemisphereLight args={["#FFFDF9", isDark ? "#0F172A" : "#F2D5AE", 0.62]} />
      <directionalLight position={[4.5, 6.2, 5.5]} color="#FFF6E8" intensity={2.15} />
      <directionalLight position={[-5.2, 2.6, 4.2]} color="#E8F1FF" intensity={0.9} />
      <pointLight position={[2.8, 1.8, -3.6]} color={isDark ? "#FF6A00" : "#FF8B1F"} intensity={isDark ? 1.8 : 3.2} distance={14} decay={1.5} />
      <pointLight position={[0, -1.35, 0.35]} color={isDark ? "#FF6A00" : "#FF9F1C"} intensity={isDark ? 0.85 : 2.5} distance={4.8} decay={2} />

      <Environment key={isDark ? "holo-dark" : "holo-light"} resolution={liteMode ? 32 : 64} frames={1}>
        <group>
          <Lightformer
            form="rect"
            intensity={2.9}
            color="#FFFFFF"
            scale={[10, 5, 1]}
            position={[-0.6, 5.6, 2.8]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={isDark ? 2.1 : 4.0}
            color={isDark ? "#FF7A00" : "#FFBA5A"}
            scale={[2.6, 8, 1]}
            position={[5.4, 0.8, 2.4]}
            rotation={[0, -Math.PI / 2.3, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.1}
            color="#F2F7FF"
            scale={[4.2, 8, 1]}
            position={[-5.8, 1.4, 2.5]}
            rotation={[0, Math.PI / 2.2, 0]}
          />
          <Lightformer
            form="ring"
            intensity={isDark ? 2.0 : 3.4}
            color={isDark ? "#FF6A00" : "#FF8C1A"}
            scale={[6, 6, 1]}
            position={[1.4, 0.6, -5.2]}
          />
          <Lightformer
            form="circle"
            intensity={isDark ? 0.4 : 1.3}
            color={isDark ? "#1E293B" : "#FCEBD2"}
            scale={[10, 10, 1]}
            position={[0, -4.5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>

      {/* Zero-cost feathered radial contact shadow grounded beneath the hologram podium */}
      {shadowTexture && (
        <mesh
          position={[0, podiumCfg.baseY - 0.01, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          renderOrder={1}
        >
          <planeGeometry args={[3.5, 3.5]} />
          <meshBasicMaterial
            map={shadowTexture}
            transparent
            opacity={0.36}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* 3-Tier Hologram Projector Podium */}
      <group>
        {tierData.map((tier) => {
          const darkTierColor =
            tier.index === 0 ? "#161924" : tier.index === 1 ? "#1E2333" : "#282E42";
          return (
            <mesh
              key={`holo-podium-${tier.index}`}
              geometry={tier.geom}
              position={[0, tier.centerY, 0]}
              receiveShadow
              castShadow
            >
              <meshStandardMaterial
                color={isDark ? darkTierColor : tier.color}
                metalness={tier.metalness}
                roughness={tier.roughness}
                roughnessMap={brushedRoughness ?? undefined}
                envMapIntensity={isDark ? 1.15 : 1.65}
              />
            </mesh>
          );
        })}

        {/* Recessed metallic groove */}
        <mesh position={[0, podiumTopY + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry
            args={[
              podiumCfg.emitterRing.radius * 0.85,
              podiumCfg.emitterRing.radius * 1.14,
              64,
            ]}
          />
          <meshStandardMaterial color={isDark ? "#0A0C12" : "#3C250D"} metalness={0.88} roughness={0.32} />
        </mesh>

        {/* Glowing emitter torus */}
        <mesh position={[0, podiumTopY + 0.008, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry
            args={[
              podiumCfg.emitterRing.radius,
              podiumCfg.emitterRing.tubeRadius,
              20,
              88,
            ]}
          />
          <meshStandardMaterial
            ref={emitterMatRef}
            color={isDark ? "#FF6A00" : colors.orangeBright}
            emissive={isDark ? "#FF6A00" : colors.orangeBright}
            emissiveIntensity={podiumCfg.emitterRing.emissiveIntensity * (isDark ? 0.6 : 1)}
            metalness={0.35}
            roughness={0.16}
            toneMapped={false}
          />
        </mesh>

        {/* Luminous emitter core disc */}
        <mesh position={[0, podiumTopY + 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[podiumCfg.emitterRing.radius * 0.88, 64]} />
          <meshStandardMaterial
            color={isDark ? "#121622" : "#FFF8EB"}
            emissive={isDark ? "#FF6A00" : colors.orangeBright}
            emissiveIntensity={isDark ? 0.24 : 0.9}
            metalness={0.15}
            roughness={0.28}
            toneMapped={false}
          />
        </mesh>

        {/* Custom GLSL Volumetric Hologram Projection Cone + Drifting Scanlines */}
        <mesh
          position={[0, podiumTopY + podiumCfg.hologramCone.height / 2, 0]}
          renderOrder={4}
        >
          <cylinderGeometry
            args={[
              podiumCfg.hologramCone.topRadius,
              podiumCfg.hologramCone.bottomRadius,
              podiumCfg.hologramCone.height,
              48,
              1,
              true,
            ]}
          />
          <shaderMaterial
            ref={coneMatRef}
            vertexShader={HOLOGRAM_CONE_VERTEX}
            fragmentShader={HOLOGRAM_CONE_FRAGMENT}
            uniforms={coneUniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Subtle floor aura ring */}
        <mesh
          position={[0, podiumCfg.baseY + 0.002, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[1.34, 1.58, 80]} />
          <meshBasicMaterial
            color={isDark ? "#2D3548" : "#E5CCA0"}
            transparent
            opacity={0.2}
            depthWrite={false}
          />
        </mesh>

        {/* Expanding concentric floor ripples */}
        {Array.from({ length: podiumCfg.ripples.count }).map((_, idx) => (
          <mesh
            key={`holo-ripple-${idx}`}
            ref={(el) => {
              rippleRefs.current[idx] = el;
            }}
            position={[0, podiumCfg.baseY + 0.004 + idx * 0.001, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <ringGeometry
              args={[
                podiumCfg.ripples.innerRadius,
                podiumCfg.ripples.innerRadius + podiumCfg.ripples.thickness,
                84,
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

      {/* Tilted 3D Metallic Orbital Ring Wrapping Around the Flagship Phone */}
      <group
        ref={orbitRingGroupRef}
        position={[0, orbitCfg.centerY, 0]}
        rotation={[tiltX, tiltY, tiltZ]}
      >
        <mesh geometry={orbitRingGeom}>
          <meshStandardMaterial
            color={isDark ? "#94A3B8" : "#E7A23A"}
            emissive={isDark ? "#FF6A00" : colors.orangePrimary}
            emissiveIntensity={isDark ? 0.24 : 0.42}
            metalness={0.94}
            roughness={0.14}
            envMapIntensity={isDark ? 1.35 : 2.0}
          />
        </mesh>
      </group>

      {/* 4 Clickable Floating 3D App Icons (keyed by fixed slot so icons never remount or teleport) */}
      {visibleOrbitApps.map((app, idx) => {
        const slot = orbitCfg.iconSlots[idx];
        const tex = iconTextureMap.get(app.id);
        if (!slot || !tex) return null;
        return (
          <FloatingOrbitIcon
            key={`orbit-slot-${idx}`}
            app={app}
            slot={slot}
            slotIndex={idx}
            entranceRef={entranceRef}
            iconHoveredRef={iconHoveredRef}
            iconTexture={tex}
            alphaMap={alphaMap}
            shadowTexture={shadowTexture}
            glowRingTexture={glowRingTexture}
            unitPlane={unitPlane}
            onSelect={onSelectAppById}
            reducedMotion={reducedMotion}
            isDark={isDark}
          />
        );
      })}

      {/* Instanced Rising Hologram Dust Particles */}
      {dustTexture && (
        <instancedMesh
          ref={particleMeshRef}
          args={[unitPlane, undefined, particleCount]}
          frustumCulled={false}
          renderOrder={6}
        >
          <meshBasicMaterial
            map={dustTexture}
            color={isDark ? "#CBD5E1" : "#FFCA70"}
            transparent
            opacity={isDark ? 0.16 : partCfg.opacity}
            depthWrite={false}
            toneMapped={false}
          />
        </instancedMesh>
      )}
    </>
  );
}
