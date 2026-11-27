"use client";

import React, { useEffect, useMemo } from "react";
import { Environment, Lightformer } from "@react-three/drei";
import { APP_ORBIT_CONFIG } from "@/config/appOrbit";
import { createIconShadowTexture } from "./materials";

interface SceneLightingProps {
  liteMode?: boolean;
  isDark?: boolean;
}

/**
 * Procedural studio lighting, lean Lightformer environment dome (resolution=128),
 * and zero-cost feathered radial podium contact shadow (zero extra GPU RenderTargets).
 */
export function SceneLighting({ liteMode = false, isDark = false }: SceneLightingProps) {
  const cfg = APP_ORBIT_CONFIG.lighting;
  const shadowTex = useMemo(() => createIconShadowTexture(256), []);

  useEffect(() => {
    return () => {
      shadowTex?.dispose();
    };
  }, [shadowTex]);

  return (
    <>
      {/* Balanced studio lights: warm key, cool fill, orange rim, podium up-light */}
      <ambientLight intensity={cfg.ambientIntensity} color="#FFFDF9" />
      <hemisphereLight
        args={[
          cfg.hemisphere.skyColor,
          isDark ? "#0F172A" : cfg.hemisphere.groundColor,
          cfg.hemisphere.intensity,
        ]}
      />
      <directionalLight
        position={[
          cfg.keyDirectional.position[0],
          cfg.keyDirectional.position[1],
          cfg.keyDirectional.position[2],
        ]}
        color={cfg.keyDirectional.color}
        intensity={cfg.keyDirectional.intensity}
      />
      <directionalLight
        position={[
          cfg.coolFill.position[0],
          cfg.coolFill.position[1],
          cfg.coolFill.position[2],
        ]}
        color={cfg.coolFill.color}
        intensity={cfg.coolFill.intensity}
      />
      <pointLight
        position={[
          cfg.orangeRim.position[0],
          cfg.orangeRim.position[1],
          cfg.orangeRim.position[2],
        ]}
        color={isDark ? "#FF6A00" : cfg.orangeRim.color}
        intensity={isDark ? 1.8 : cfg.orangeRim.intensity}
        distance={15}
        decay={1.5}
      />
      <pointLight
        position={[
          cfg.podiumGlowPoint.position[0],
          cfg.podiumGlowPoint.position[1],
          cfg.podiumGlowPoint.position[2],
        ]}
        color={isDark ? "#FF6A00" : cfg.podiumGlowPoint.color}
        intensity={isDark ? 0.85 : cfg.podiumGlowPoint.intensity}
        distance={cfg.podiumGlowPoint.distance}
        decay={cfg.podiumGlowPoint.decay}
      />

      {/* Procedural Lightformer studio dome (keyed by theme so PMREM updates cleanly) */}
      <Environment key={`env-${isDark ? "dark" : "light"}`} resolution={liteMode ? 32 : 64} frames={1}>
        <group rotation={[0, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.9}
            color="#FFFFFF"
            scale={[11, 5.5, 1]}
            position={[-0.8, 5.8, 2.8]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={isDark ? 2.1 : 4.2}
            color={isDark ? "#FF7A00" : "#FFBA5A"}
            scale={[2.8, 8.5, 1]}
            position={[5.8, 0.8, 2.4]}
            rotation={[0, -Math.PI / 2.35, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.1}
            color="#F2F7FF"
            scale={[4.5, 8, 1]}
            position={[-6.2, 1.4, 2.6]}
            rotation={[0, Math.PI / 2.2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={0.35}
            color={isDark ? "#1E293B" : "#3B240C"}
            scale={[1.8, 6, 1]}
            position={[2.4, -0.8, 4.5]}
            rotation={[0, -Math.PI / 5, 0]}
          />
          <Lightformer
            form="ring"
            intensity={isDark ? 2.0 : 3.6}
            color={isDark ? "#FF6A00" : "#FF8C1A"}
            scale={[6.5, 6.5, 1]}
            position={[1.6, 0.6, -5.6]}
          />
          <Lightformer
            form="circle"
            intensity={isDark ? 0.4 : 1.3}
            color={isDark ? "#1E293B" : "#FCEBD2"}
            scale={[11, 11, 1]}
            position={[0, -4.5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>

      {/* Zero-cost feathered radial contact shadow grounded cleanly beneath the podium */}
      {shadowTex && (
        <mesh
          position={[0, cfg.contactShadow.positionY, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          renderOrder={1}
        >
          <planeGeometry args={[5.2, 5.2]} />
          <meshBasicMaterial
            map={shadowTex}
            transparent
            opacity={cfg.contactShadow.opacity * 1.15}
            depthWrite={false}
          />
        </mesh>
      )}
    </>
  );
}
