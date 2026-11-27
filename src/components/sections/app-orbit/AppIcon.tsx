"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import { ArrowUpRight, Star } from "lucide-react";
import * as THREE from "three";
import { APP_ORBIT_CONFIG } from "@/config/appOrbit";
import type { EcosystemApp } from "@/data/apps";
import {
  evaluateOrbitPoint,
  type EntranceProgressState,
  type OrbitSimulationState,
} from "@/hooks/useOrbitSimulation";
import {
  createHoverGlowRingTexture,
  createIconShadowTexture,
  createRoundedSquareAlphaTexture,
} from "./materials";

interface AppIconsGroupProps {
  apps: EcosystemApp[];
  simRef: React.RefObject<OrbitSimulationState>;
  entranceRef?: React.RefObject<EntranceProgressState>;
  hoveredAppId: string | null;
  onHoverApp: (appId: string | null) => void;
  hoveredWorldPosRef?: React.RefObject<THREE.Vector3 | null>;
  tooltipPortalRef?: React.RefObject<HTMLDivElement | null>;
  isMobile?: boolean;
  isDark?: boolean;
}

interface SingleAppIconProps {
  app: EcosystemApp;
  appIndex: number;
  totalApps: number;
  phase: number;
  simRef: React.RefObject<OrbitSimulationState>;
  entranceRef?: React.RefObject<EntranceProgressState>;
  iconTexture: THREE.Texture;
  alphaMap: THREE.Texture | null;
  shadowTexture: THREE.Texture | null;
  glowRingTexture: THREE.Texture | null;
  unitPlane: THREE.PlaneGeometry;
  orbitEuler: THREE.Euler;
  orbitCenterY: number;
  baseSize: number;
  isHovered: boolean;
  onHoverChange: (appId: string | null) => void;
  hoveredWorldPosRef?: React.RefObject<THREE.Vector3 | null>;
  tooltipPortalRef?: React.RefObject<HTMLDivElement | null>;
  isMobile: boolean;
  isDark: boolean;
}

/**
 * Single billboarded 3D app icon riding its elliptical orbit path.
 * Dynamically depth-sorted via renderOrder, scales smoothly on proximity & hover,
 * illuminates a glowing orange-gold ring on hover, and opens Play Store on click.
 */
function SingleAppIcon({
  app,
  appIndex,
  totalApps,
  phase,
  simRef,
  entranceRef,
  iconTexture,
  alphaMap,
  shadowTexture,
  glowRingTexture,
  unitPlane,
  orbitEuler,
  orbitCenterY,
  baseSize,
  isHovered,
  onHoverChange,
  hoveredWorldPosRef,
  tooltipPortalRef,
  isMobile,
  isDark,
}: SingleAppIconProps) {
  const rootRef = useRef<THREE.Group>(null);
  const billboardRef = useRef<THREE.Group>(null);
  const shadowMeshRef = useRef<THREE.Mesh>(null);
  const glowMeshRef = useRef<THREE.Mesh>(null);
  const borderMeshRef = useRef<THREE.Mesh>(null);
  const iconMeshRef = useRef<THREE.Mesh>(null);
  const veilMeshRef = useRef<THREE.Mesh>(null);

  const iconMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const borderMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const shadowMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const glowMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const farVeilMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const hoverScaleRef = useRef(1);
  const hoverGlowRef = useRef(0);
  const isHoveredRef = useRef(isHovered);
  const [tooltipPlacement, setTooltipPlacement] = useState<{
    placeBelow: boolean;
    alignClass: string;
  }>({ placeBelow: false, alignClass: "-translate-x-1/2" });

  useEffect(() => {
    isHoveredRef.current = isHovered;
  }, [isHovered]);

  const scratchRef = useRef({
    localPos: new THREE.Vector3(),
    worldPos: new THREE.Vector3(),
    centerPos: new THREE.Vector3(0, orbitCenterY, 0),
  });

  const cfg = APP_ORBIT_CONFIG.icons;
  const isInner = app.orbit === "inner";
  const ellipse = isInner
    ? APP_ORBIT_CONFIG.orbits.inner
    : APP_ORBIT_CONFIG.orbits.outer;
  const maxRz = APP_ORBIT_CONFIG.orbits.outer.rz;

  useFrame((state, rawDelta) => {
    const root = rootRef.current;
    const billboard = billboardRef.current;
    if (!root || !billboard) return;

    const dt = Math.min(rawDelta, 0.05);
    const sim = simRef.current;
    const offset = isInner ? sim.innerOffset : sim.outerOffset;
    const angle = phase + offset;
    const { localPos, worldPos, centerPos } = scratchRef.current;

    // Evaluate point in orbit-local space, then rotate into world space
    evaluateOrbitPoint(angle, ellipse, localPos);
    worldPos.copy(localPos).applyEuler(orbitEuler);
    worldPos.y += orbitCenterY;

    // Staggered burst-out entrance from Q9 center -> orbital position
    const rawIconsP = entranceRef?.current.icons ?? 1;
    const staggerDelay = (appIndex / Math.max(1, totalApps)) * 0.42;
    const localEntrance = THREE.MathUtils.clamp(
      (rawIconsP - staggerDelay) / Math.max(0.01, 1 - staggerDelay),
      0,
      1
    );
    const easedBurst = 1 - Math.pow(1 - localEntrance, 3);

    centerPos.set(0, orbitCenterY, 0);
    root.position.lerpVectors(centerPos, worldPos, easedBurst);
    root.visible = localEntrance > 0.01;

    // Report world position for gentle camera nudge while hovered
    if (isHoveredRef.current && hoveredWorldPosRef) {
      if (!hoveredWorldPosRef.current) {
        hoveredWorldPosRef.current = root.position.clone();
      } else {
        hoveredWorldPosRef.current.copy(root.position);
      }
    }

    // Keep icon tile facing the camera cleanly every frame
    billboard.quaternion.copy(state.camera.quaternion);

    // Normalized depth factor: 0 (farthest back) -> 1 (closest to camera)
    const tDepth = THREE.MathUtils.clamp(
      (root.position.z + maxRz) / (2 * maxRz),
      0,
      1
    );

    // Smoothly damp hover scale & glow intensity
    const targetHoverScale = isHoveredRef.current ? cfg.hoverScale : 1;
    hoverScaleRef.current = THREE.MathUtils.damp(
      hoverScaleRef.current,
      targetHoverScale,
      APP_ORBIT_CONFIG.motion.hoverScaleDamping,
      dt
    );

    const targetGlow = isHoveredRef.current ? 1 : 0;
    hoverGlowRef.current = THREE.MathUtils.damp(
      hoverGlowRef.current,
      targetGlow,
      8.5,
      dt
    );

    // Subtle scale boost as icons swing toward the camera + entrance pop + hover scale
    const proximityScale =
      baseSize *
      (1 - cfg.proximityScaleBoost * 0.5 + tDepth * cfg.proximityScaleBoost) *
      (0.25 + easedBurst * 0.75) *
      hoverScaleRef.current;
    billboard.scale.set(proximityScale, proximityScale, 1);

    // Dynamic Z-depth renderOrder so icons cleanly stack by real 3D depth relative to glass panel (renderOrder 12..15)
    // Back icons (z < -0.15) render below 12; front icons (z >= -0.15) render above 16, sorted nearest-on-top!
    const zPos = root.position.z;
    const baseOrder =
      zPos < -0.18
        ? Math.max(3, Math.round(8 + (zPos + maxRz) * 1.4))
        : Math.round(24 + (zPos + 0.5) * 18) + (isHoveredRef.current ? 40 : 0);

    if (shadowMeshRef.current) shadowMeshRef.current.renderOrder = baseOrder;
    if (glowMeshRef.current) glowMeshRef.current.renderOrder = baseOrder + 1;
    if (borderMeshRef.current) borderMeshRef.current.renderOrder = baseOrder + 2;
    if (iconMeshRef.current) iconMeshRef.current.renderOrder = baseOrder + 3;
    if (veilMeshRef.current) veilMeshRef.current.renderOrder = baseOrder + 4;

    // Gentle atmospheric depth-dimming on far icons; hovered icons jump to 100% crisp clarity
    const baseOpacity = THREE.MathUtils.lerp(
      cfg.farOpacityMin,
      1.0,
      Math.pow(tDepth, 0.75)
    );
    const opacity = THREE.MathUtils.lerp(baseOpacity, 1.0, hoverGlowRef.current) * easedBurst;

    if (iconMatRef.current) {
      iconMatRef.current.opacity = opacity;
    }
    if (borderMatRef.current) {
      borderMatRef.current.opacity = opacity * 0.98;
    }
    if (shadowMatRef.current) {
      shadowMatRef.current.opacity =
        cfg.shadowOpacity * THREE.MathUtils.lerp(0.45, 1.0, tDepth) * easedBurst;
    }
    if (glowMatRef.current) {
      glowMatRef.current.opacity = hoverGlowRef.current * 0.95;
    }
    if (farVeilMatRef.current) {
      const farFactor = Math.max(0, 1 - tDepth * 2.2) * (1 - hoverGlowRef.current);
      farVeilMatRef.current.opacity = farFactor * cfg.farVeilMaxOpacity * easedBurst;
    }
  });

  const handleOpenPlayStore = () => {
    if (typeof window !== "undefined") {
      window.open(app.playStoreUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <group ref={rootRef}>
      <group ref={billboardRef}>
        {/* Soft drop shadow slightly behind the card */}
        {shadowTexture && (
          <mesh
            ref={shadowMeshRef}
            geometry={unitPlane}
            position={[0, -0.04, -0.04]}
            scale={[cfg.shadowScale, cfg.shadowScale, 1]}
          >
            <meshBasicMaterial
              ref={shadowMatRef}
              map={shadowTexture}
              transparent
              opacity={cfg.shadowOpacity}
              depthWrite={false}
            />
          </mesh>
        )}

        {/* Luminous orange-gold hover ring illuminated around hovered app */}
        {glowRingTexture && (
          <mesh
            ref={glowMeshRef}
            geometry={unitPlane}
            position={[0, 0, 0.056]}
            scale={[cfg.glowRingScale, cfg.glowRingScale, 1]}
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

        {/* Crisp thin frame clearing the curved orbit tube */}
        <mesh
          ref={borderMeshRef}
          geometry={unitPlane}
          position={[0, 0, 0.064]}
          scale={[cfg.whiteBorderScale, cfg.whiteBorderScale, 1]}
        >
          <meshBasicMaterial
            ref={borderMatRef}
            color={isDark ? "#2A3042" : "#FFFFFF"}
            alphaMap={alphaMap ?? undefined}
            transparent
            opacity={0.98}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>

        {/* Interactive App icon artwork textured plane */}
        <mesh
          ref={iconMeshRef}
          geometry={unitPlane}
          position={[0, 0, 0.068]}
          onPointerOver={(e) => {
            e.stopPropagation();
            if (!isMobile && e.pointerType === "mouse") {
              document.body.style.cursor = "pointer";
              const pos = rootRef.current?.position;
              const iconY = pos?.y ?? 0;
              const iconX = pos?.x ?? 0;
              setTooltipPlacement({
                placeBelow: iconY > 0.62,
                alignClass:
                  iconX > 2.4
                    ? "-translate-x-3/4"
                    : iconX < -2.4
                      ? "-translate-x-1/4"
                      : "-translate-x-1/2",
              });
              onHoverChange(app.id);
            }
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            if (!isMobile && e.pointerType === "mouse") {
              document.body.style.cursor = "auto";
              onHoverChange(null);
            }
          }}
          onClick={(e) => {
            e.stopPropagation();
            handleOpenPlayStore();
          }}
        >
          <meshBasicMaterial
            ref={iconMatRef}
            map={iconTexture}
            alphaMap={alphaMap ?? undefined}
            transparent
            opacity={1}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>

        {/* Subtle atmospheric softening veil for far-back icons */}
        <mesh ref={veilMeshRef} geometry={unitPlane} position={[0, 0, 0.072]}>
          <meshBasicMaterial
            ref={farVeilMatRef}
            color={isDark ? "#090a0f" : APP_ORBIT_CONFIG.colors.background}
            alphaMap={alphaMap ?? undefined}
            transparent
            opacity={0}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Compact 1:1 crisp frosted glass DOM tooltip with smart vertical flip + unclipped portal */}
      {isHovered && !isMobile && (
        <Html
          portal={tooltipPortalRef as React.RefObject<HTMLElement> | undefined}
          position={[
            0,
            tooltipPlacement.placeBelow ? -baseSize * 0.68 : baseSize * 0.68,
            0.12,
          ]}
          zIndexRange={[100, 0]}
          style={{ pointerEvents: "none" }}
        >
          <div
            className={`${tooltipPlacement.alignClass} ${
              tooltipPlacement.placeBelow ? "mt-2.5" : "-translate-y-full mb-2.5"
            } w-48 rounded-xl border border-[#D4A24C]/40 dark:border-white/15 bg-[#FBFAF8]/95 dark:bg-[#131622]/95 px-2.5 py-2 shadow-[0_12px_28px_-8px_rgba(20,17,13,0.22),0_0_0_1px_rgba(255,255,255,0.7)_inset] dark:shadow-[0_14px_32px_-8px_rgba(0,0,0,0.75)] backdrop-blur-lg text-left select-none`}
          >
            <div className="flex items-start justify-between gap-1.5">
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-[#F77F00]/12 dark:bg-[#ff6a00]/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-[#C86400] dark:text-[#ff8533] leading-none">
                  {app.category}
                </span>
                <p className="mt-1 truncate text-xs font-bold leading-tight text-[#14110D] dark:text-white">
                  {app.name}
                </p>
              </div>
              <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F77F00]" />
            </div>

            <p className="mt-1 line-clamp-2 text-[10.5px] leading-snug text-[#5C5147] dark:text-zinc-400">
              {app.tagline}
            </p>

            <div className="mt-1.5 flex items-center justify-between border-t border-[#14110D]/8 dark:border-white/10 pt-1.5 text-[10px] font-semibold">
              <span className="inline-flex items-center gap-0.5 text-[#14110D] dark:text-white">
                <Star className="h-3 w-3 fill-[#F77F00] text-[#F77F00]" />
                <span>{app.rating}</span>
              </span>
              <span className="text-[#5C5147] dark:text-zinc-400">{app.installs}</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

/**
 * Preloads all 8 app WebP textures, shares geometries/alpha masks, and places
 * inner (4) and outer (4) app icons evenly around their 3D elliptical orbits.
 */
export function AppIconsGroup({
  apps,
  simRef,
  entranceRef,
  hoveredAppId,
  onHoverApp,
  hoveredWorldPosRef,
  tooltipPortalRef,
  isMobile = false,
  isDark = false,
}: AppIconsGroupProps) {
  const { gl } = useThree();
  const iconUrls = useMemo(() => apps.map((a) => a.icon), [apps]);
  const loadedTextures = useTexture(iconUrls);

  // Configure crisp sRGB color management and anisotropic filtering on all icon textures
  useEffect(() => {
    const maxAniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
    loadedTextures.forEach((tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
    });
  }, [loadedTextures, gl]);

  // Reset cursor on unmount just in case user navigates while hovering an icon
  useEffect(() => {
    return () => {
      if (typeof document !== "undefined") {
        document.body.style.cursor = "auto";
      }
    };
  }, []);

  // Shared geometries & procedural textures across all 8 icons
  const unitPlane = useMemo(() => new THREE.PlaneGeometry(1, 1), []);
  const alphaMap = useMemo(
    () =>
      createRoundedSquareAlphaTexture(
        APP_ORBIT_CONFIG.icons.cornerRadiusRatio,
        256
      ),
    []
  );
  const shadowTexture = useMemo(() => createIconShadowTexture(256), []);
  const glowRingTexture = useMemo(
    () =>
      createHoverGlowRingTexture(APP_ORBIT_CONFIG.icons.cornerRadiusRatio, 256),
    []
  );

  useEffect(() => {
    return () => {
      unitPlane.dispose();
      alphaMap?.dispose();
      shadowTexture?.dispose();
      glowRingTexture?.dispose();
    };
  }, [unitPlane, alphaMap, shadowTexture, glowRingTexture]);

  const orbitCfg = APP_ORBIT_CONFIG.orbits;
  const orbitEuler = useMemo(
    () =>
      new THREE.Euler(
        THREE.MathUtils.degToRad(orbitCfg.tiltDeg.x),
        THREE.MathUtils.degToRad(orbitCfg.tiltDeg.y),
        THREE.MathUtils.degToRad(orbitCfg.tiltDeg.z)
      ),
    [orbitCfg.tiltDeg.x, orbitCfg.tiltDeg.y, orbitCfg.tiltDeg.z]
  );

  // Evenly distribute inner (360/n) and outer (360/n) apps around each ring
  const positionedApps = useMemo(() => {
    const innerApps = apps.filter((a) => a.orbit === "inner");
    const outerApps = apps.filter((a) => a.orbit === "outer");

    const map = new Map<string, number>();
    innerApps.forEach((app, idx) => {
      map.set(
        app.id,
        orbitCfg.inner.phaseOffset +
          (idx / Math.max(1, innerApps.length)) * Math.PI * 2
      );
    });
    outerApps.forEach((app, idx) => {
      map.set(
        app.id,
        orbitCfg.outer.phaseOffset +
          (idx / Math.max(1, outerApps.length)) * Math.PI * 2
      );
    });
    return map;
  }, [apps, orbitCfg.inner.phaseOffset, orbitCfg.outer.phaseOffset]);

  const baseSize = isMobile
    ? APP_ORBIT_CONFIG.icons.baseSize *
      APP_ORBIT_CONFIG.icons.mobileSizeMultiplier
    : APP_ORBIT_CONFIG.icons.baseSize;

  return (
    <group>
      {apps.map((app, index) => (
        <SingleAppIcon
          key={app.id}
          app={app}
          appIndex={index}
          totalApps={apps.length}
          phase={positionedApps.get(app.id) ?? 0}
          simRef={simRef}
          entranceRef={entranceRef}
          iconTexture={loadedTextures[index]}
          alphaMap={alphaMap}
          shadowTexture={shadowTexture}
          glowRingTexture={glowRingTexture}
          unitPlane={unitPlane}
          orbitEuler={orbitEuler}
          orbitCenterY={orbitCfg.centerY}
          baseSize={baseSize}
          isHovered={hoveredAppId === app.id}
          onHoverChange={onHoverApp}
          hoveredWorldPosRef={hoveredWorldPosRef}
          tooltipPortalRef={tooltipPortalRef}
          isMobile={isMobile}
          isDark={isDark}
        />
      ))}
    </group>
  );
}
