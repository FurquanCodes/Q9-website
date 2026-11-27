"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { APP_ORBIT_CONFIG } from "@/config/appOrbit";
import type { EntranceProgressState } from "@/hooks/useOrbitSimulation";
import {
  createGlassSheenTexture,
  createRoundedRectCurve3D,
  createRoundedRectFrameShape,
  createRoundedRectShape,
  createRoundedSquareAlphaTexture,
} from "./materials";

interface GlassPanelProps {
  liteMode?: boolean;
  isDark?: boolean;
  entranceRef?: React.RefObject<EntranceProgressState>;
  children?: React.ReactNode;
}

const BACKDROP_SLAB_VERTEX = /* glsl */ `
  varying vec2 vLocalUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  uniform vec2 uSize;

  void main() {
    vLocalUv = vec2(
      (position.x / max(0.001, uSize.x)) + 0.5,
      (position.y / max(0.001, uSize.y)) + 0.5
    );
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const BACKDROP_SLAB_FRAGMENT = /* glsl */ `
  uniform float uOpacity;
  uniform vec3 uTopTint;
  uniform vec3 uBottomTint;
  uniform vec3 uEdgeTint;

  varying vec2 vLocalUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    float y = clamp(vLocalUv.y, 0.0, 1.0);
    float x = clamp(vLocalUv.x, 0.0, 1.0);

    // Smoked-pearl architectural frost: richer near top & outer edge, fading cleanly into the studio floor
    float verticalFade = smoothstep(0.02, 0.58, y);
    float edgeHighlight = pow(1.0 - abs(dot(normalize(vNormalWorld), normalize(vViewDir))), 1.75);
    float diag = smoothstep(0.24, 0.52, x * 0.55 + y * 0.45) * (1.0 - smoothstep(0.62, 0.92, x * 0.55 + y * 0.45));

    vec3 baseCol = mix(uBottomTint, uTopTint, y);
    vec3 finalCol = mix(baseCol, uEdgeTint, clamp(edgeHighlight * 0.65 + diag * 0.25, 0.0, 1.0));

    float alpha = uOpacity * (0.12 + verticalFade * 0.68 + edgeHighlight * 0.36);
    gl_FragColor = vec4(finalCol, clamp(alpha, 0.0, 0.62));
  }
`;

const HERO_GLASS_VERTEX = /* glsl */ `
  varying vec2 vLocalUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  uniform vec2 uSize;

  void main() {
    vLocalUv = vec2(
      (position.x / max(0.001, uSize.x)) + 0.5,
      (position.y / max(0.001, uSize.y)) + 0.5
    );
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const HERO_GLASS_FRAGMENT = /* glsl */ `
  uniform float uIsDark;

  varying vec2 vLocalUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    float x = clamp(vLocalUv.x, 0.0, 1.0);
    float y = clamp(vLocalUv.y, 0.0, 1.0);

    float facing = abs(dot(normalize(vNormalWorld), normalize(vViewDir)));
    float fresnel = pow(1.0 - facing, 2.2);

    // Subtle warm-amber caustic glow rising from the podium along the bottom edge
    float bottomGlow = pow(1.0 - y, 2.8) * (1.0 - abs(x - 0.5) * 1.15);
    // Crisp white specular sheen sweeping across the upper-left corner
    float topLeftSpec = smoothstep(0.35, 1.0, y) * smoothstep(0.75, 0.05, x) * 0.42;
    // Delicate diagonal studio softbox reflection
    float diagBand = smoothstep(0.18, 0.34, x * 0.65 + y * 0.55) * (1.0 - smoothstep(0.42, 0.62, x * 0.65 + y * 0.55)) * 0.24;

    if (uIsDark > 0.5) {
      vec3 obsidianGlass = vec3(0.075, 0.09, 0.13);
      vec3 platinumSpec = vec3(0.72, 0.78, 0.90);
      vec3 crispOrangeTint = vec3(1.0, 0.42, 0.04);

      vec3 darkCol = mix(obsidianGlass, platinumSpec, clamp(topLeftSpec * 0.65 + diagBand * 0.7 + fresnel * 0.55, 0.0, 1.0));
      darkCol = mix(darkCol, crispOrangeTint, clamp(bottomGlow * 0.24, 0.0, 0.35));

      float darkAlpha = clamp(0.54 + fresnel * 0.32 + diagBand * 0.16, 0.48, 0.84);
      gl_FragColor = vec4(darkCol, darkAlpha);
      return;
    }

    vec3 ivoryGlass = vec3(0.995, 0.988, 0.975);
    vec3 warmGoldTint = vec3(1.0, 0.78, 0.42);
    vec3 pureWhite = vec3(1.0, 1.0, 1.0);

    vec3 col = mix(ivoryGlass, pureWhite, clamp(topLeftSpec + diagBand + fresnel * 0.55, 0.0, 1.0));
    col = mix(col, warmGoldTint, clamp(bottomGlow * 0.52 + fresnel * 0.28, 0.0, 0.75));

    // Crystal-clear frosted glass opacity: lets backdrop slabs & rear icons refract softly through while keeping Q9 razor sharp
    float alpha = 0.40 + fresnel * 0.42 + bottomGlow * 0.16 + diagBand * 0.22;
    gl_FragColor = vec4(col, clamp(alpha, 0.34, 0.86));
  }
`;

const ORANGE_ARC_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ORANGE_ARC_FRAGMENT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    float edgeFade = smoothstep(0.0, 0.22, vUv.x) * (1.0 - smoothstep(0.76, 1.0, vUv.x));
    float radialFade = smoothstep(0.0, 0.28, vUv.y) * (1.0 - smoothstep(0.72, 1.0, vUv.y));
    vec3 col = mix(vec3(0.92, 0.44, 0.03), vec3(1.0, 0.72, 0.26), vUv.y);
    float alpha = edgeFade * radialFade * 0.34;
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Hero rounded-rectangle crystal frosted glass slab with brushed gold perimeter bevel,
 * soft glowing gold-orange edge halo, smoked-pearl backdrop slabs, and warm amber arc.
 */
export function GlassPanel({
  liteMode = false,
  isDark = false,
  entranceRef,
  children,
}: GlassPanelProps) {
  const heroGroupRef = useRef<THREE.Group>(null);
  const backdropGroupRef = useRef<THREE.Group>(null);
  const cfg = APP_ORBIT_CONFIG.glassPanel;
  const colors = APP_ORBIT_CONFIG.colors;

  const baseRotX = THREE.MathUtils.degToRad(cfg.rotationDeg.x);
  const baseRotY = THREE.MathUtils.degToRad(cfg.rotationDeg.y);
  const baseRotZ = THREE.MathUtils.degToRad(cfg.rotationDeg.z);

  const sheenTexture = useMemo(() => createGlassSheenTexture(256), []);
  const sheenAlpha = useMemo(
    () => createRoundedSquareAlphaTexture(cfg.cornerRadius / cfg.width, 256),
    [cfg.cornerRadius, cfg.width]
  );

  // Main hero rounded-rectangle slab geometry (extruded with smooth bevel)
  const heroGeometry = useMemo(() => {
    const shape = createRoundedRectShape(
      cfg.width,
      cfg.height,
      cfg.cornerRadius
    );
    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: cfg.thickness,
      bevelEnabled: true,
      bevelThickness: cfg.bevelThickness,
      bevelSize: cfg.bevelSize,
      bevelSegments: cfg.bevelSegments,
      curveSegments: cfg.curveSegments,
    });
    geom.center();
    geom.computeVertexNormals();
    return geom;
  }, [
    cfg.width,
    cfg.height,
    cfg.cornerRadius,
    cfg.thickness,
    cfg.bevelThickness,
    cfg.bevelSize,
    cfg.bevelSegments,
    cfg.curveSegments,
  ]);

  const heroShaderUniforms = useMemo(
    () => ({
      uSize: { value: new THREE.Vector2(cfg.width, cfg.height) },
      uIsDark: { value: 0 },
    }),
    [cfg.width, cfg.height]
  );

  useEffect(() => {
    heroShaderUniforms.uIsDark.value = isDark ? 1.0 : 0.0;
  }, [heroShaderUniforms, isDark]);

  // Crisp glowing gold-orange front & back edge rim tubes + soft outer glow aura + metallic perimeter band
  const { frontRimGeom, frontHaloGeom, backRimGeom, sideBandGeom } = useMemo(() => {
    const rimW = cfg.width + cfg.bevelSize * 1.15;
    const rimH = cfg.height + cfg.bevelSize * 1.15;
    const rimR = cfg.cornerRadius + cfg.bevelSize * 0.55;
    const halfDepth = cfg.thickness / 2 + cfg.bevelThickness * 0.45;

    const frontCurve = createRoundedRectCurve3D(rimW, rimH, rimR, halfDepth);
    const backCurve = createRoundedRectCurve3D(rimW, rimH, rimR, -halfDepth);

    const frontTube = new THREE.TubeGeometry(
      frontCurve,
      148,
      cfg.edgeRim.tubeRadius,
      10,
      true
    );
    const frontHalo = new THREE.TubeGeometry(
      frontCurve,
      128,
      cfg.edgeRim.tubeRadius * 2.7,
      8,
      true
    );
    const backTube = new THREE.TubeGeometry(
      backCurve,
      148,
      cfg.edgeRim.tubeRadius * 0.85,
      10,
      true
    );

    const frameShape = createRoundedRectFrameShape(
      cfg.width + cfg.bevelSize * 1.9,
      cfg.height + cfg.bevelSize * 1.9,
      cfg.cornerRadius + cfg.bevelSize,
      0.036
    );
    const band = new THREE.ExtrudeGeometry(frameShape, {
      depth: cfg.thickness * 0.88,
      bevelEnabled: false,
      curveSegments: cfg.curveSegments,
    });
    band.center();
    band.computeVertexNormals();

    return {
      frontRimGeom: frontTube,
      frontHaloGeom: frontHalo,
      backRimGeom: backTube,
      sideBandGeom: band,
    };
  }, [
    cfg.width,
    cfg.height,
    cfg.cornerRadius,
    cfg.thickness,
    cfg.bevelSize,
    cfg.bevelThickness,
    cfg.curveSegments,
    cfg.edgeRim.tubeRadius,
  ]);

  // Architectural smoked-pearl frosted glass backdrop slabs with vertical gradient shaders
  const backdropSlabs = useMemo(() => {
    return cfg.backdropSlabs.map((slab) => {
      const [w, h, d] = slab.size;
      const shape = createRoundedRectShape(w, h, slab.radius);
      const geom = new THREE.ExtrudeGeometry(shape, {
        depth: d,
        bevelEnabled: true,
        bevelThickness: 0.016,
        bevelSize: 0.016,
        bevelSegments: 3,
        curveSegments: 20,
      });
      geom.center();
      geom.computeVertexNormals();

      const rimCurve = createRoundedRectCurve3D(
        w + 0.016,
        h + 0.016,
        slab.radius + 0.008,
        d / 2 + 0.006
      );
      const rimGeom = new THREE.TubeGeometry(rimCurve, 96, 0.0055, 6, true);

      const uniforms = {
        uSize: { value: new THREE.Vector2(w, h) },
        uOpacity: { value: slab.opacity as number },
        uTopTint: { value: new THREE.Color("#D5CEC5") },
        uBottomTint: { value: new THREE.Color("#F3EEE7") },
        uEdgeTint: { value: new THREE.Color("#EDE5DA") },
      };

      return { ...slab, geom, rimGeom, uniforms };
    });
  }, [cfg.backdropSlabs]);

  useEffect(() => {
    backdropSlabs.forEach((s) => {
      s.uniforms.uTopTint.value.set(isDark ? "#1A1E2C" : "#D5CEC5");
      s.uniforms.uBottomTint.value.set(isDark ? "#0D1018" : "#F3EEE7");
      s.uniforms.uEdgeTint.value.set(isDark ? "#384158" : "#EDE5DA");
      s.uniforms.uOpacity.value = isDark ? s.opacity * 0.72 : s.opacity;
    });
  }, [backdropSlabs, isDark]);

  // Sculptural warm-orange architectural curved glass arc in upper-right background (Light Mode only)
  const bgArcGeom = useMemo(() => {
    return new THREE.RingGeometry(2.65, 3.65, 64, 1, -0.32, 1.52);
  }, []);

  useEffect(() => {
    return () => {
      heroGeometry.dispose();
      frontRimGeom.dispose();
      frontHaloGeom.dispose();
      backRimGeom.dispose();
      sideBandGeom.dispose();
      bgArcGeom.dispose();
      sheenTexture?.dispose();
      sheenAlpha?.dispose();
      backdropSlabs.forEach((s) => {
        s.geom.dispose();
        s.rimGeom.dispose();
      });
    };
  }, [
    heroGeometry,
    frontRimGeom,
    frontHaloGeom,
    backRimGeom,
    sideBandGeom,
    bgArcGeom,
    sheenTexture,
    sheenAlpha,
    backdropSlabs,
  ]);

  // Gentle idle floating + scroll-into-view rise entrance
  useFrame((state) => {
    const group = heroGroupRef.current;
    if (!group) return;
    const t = state.clock.elapsedTime;
    const p = entranceRef?.current.panel ?? 1;
    const eased = 1 - Math.pow(1 - p, 3);
    const riseOffset = (1 - eased) * -0.78;
    const scaleFactor = 0.86 + eased * 0.14;

    const bob =
      Math.sin(t * APP_ORBIT_CONFIG.motion.idleBobSpeed) *
      APP_ORBIT_CONFIG.motion.idleBobAmplitude *
      eased;

    group.position.y = cfg.position[1] + riseOffset + bob;
    group.scale.setScalar(scaleFactor);
    group.rotation.y =
      baseRotY + Math.sin(t * 0.52) * APP_ORBIT_CONFIG.motion.idleTiltAmplitude * eased;
    group.rotation.x = baseRotX + Math.cos(t * 0.44) * 0.012 * eased;

    if (backdropGroupRef.current) {
      backdropGroupRef.current.position.y = (1 - eased) * -0.35;
    }
  });

  return (
    <group>
      {/* Subtle architectural warm-orange sculptural curve in upper-right distance (Light Mode only) */}
      {!isDark && (
        <mesh
          geometry={bgArcGeom}
          position={[1.38, 0.28, -3.1]}
          rotation={[0.08, -0.22, -0.18]}
          renderOrder={0}
        >
          <shaderMaterial
            vertexShader={ORANGE_ARC_VERTEX}
            fragmentShader={ORANGE_ARC_FRAGMENT}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Background layered frosted glass slabs */}
      <group ref={backdropGroupRef}>
        {backdropSlabs.map((slab) => (
          <group
            key={slab.id}
            position={[slab.position[0], slab.position[1], slab.position[2]]}
            rotation={[
              THREE.MathUtils.degToRad(slab.rotationDeg[0]),
              THREE.MathUtils.degToRad(slab.rotationDeg[1]),
              THREE.MathUtils.degToRad(slab.rotationDeg[2]),
            ]}
          >
            <mesh geometry={slab.geom} renderOrder={1}>
              <shaderMaterial
                vertexShader={BACKDROP_SLAB_VERTEX}
                fragmentShader={BACKDROP_SLAB_FRAGMENT}
                uniforms={slab.uniforms}
                transparent
                depthWrite={false}
              />
            </mesh>
            <mesh geometry={slab.rimGeom} renderOrder={2}>
              <meshStandardMaterial
                color={isDark ? "#333B52" : "#CFC6BA"}
                roughness={0.26}
                metalness={0.55}
                transparent
                opacity={isDark ? 0.34 : 0.44}
                depthWrite={false}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Hero floating tilted crystal glass slab */}
      <group
        ref={heroGroupRef}
        position={[cfg.position[0], cfg.position[1], cfg.position[2]]}
        rotation={[baseRotX, baseRotY, baseRotZ]}
      >
        {/* Crystal-clear luminous frosted glass core (shows rear slabs & rear icons softly through glass) */}
        <mesh geometry={heroGeometry} renderOrder={12}>
          {liteMode ? (
            <meshPhysicalMaterial
              color={isDark ? "#141824" : "#FFFDF9"}
              transparent
              opacity={isDark ? 0.68 : 0.48}
              roughness={0.07}
              metalness={0.04}
              clearcoat={1}
              clearcoatRoughness={0.04}
              envMapIntensity={isDark ? 1.0 : 1.4}
              depthWrite={false}
            />
          ) : (
            <shaderMaterial
              vertexShader={HERO_GLASS_VERTEX}
              fragmentShader={HERO_GLASS_FRAGMENT}
              uniforms={heroShaderUniforms}
              transparent
              depthWrite={false}
            />
          )}
        </mesh>

        {/* Glossy clearcoat specular reflection overlay on front glass surface */}
        {!liteMode && (
          <mesh geometry={heroGeometry} scale={[1.001, 1.001, 1.002]} renderOrder={13}>
            <meshPhysicalMaterial
              color="#FFFFFF"
              transparent
              opacity={isDark ? 0.08 : 0.14}
              roughness={0.03}
              metalness={0.05}
              clearcoat={1}
              clearcoatRoughness={0.02}
              reflectivity={1}
              envMapIntensity={isDark ? 1.2 : 1.9}
              depthWrite={false}
            />
          </mesh>
        )}

        {/* Subtle diagonal studio reflection sheen across front face */}
        {sheenTexture && sheenAlpha && (
          <mesh
            position={[0, 0, cfg.thickness / 2 + cfg.bevelThickness + 0.003]}
            renderOrder={13}
          >
            <planeGeometry args={[cfg.width * 0.99, cfg.height * 0.99]} />
            <meshBasicMaterial
              map={sheenTexture}
              alphaMap={sheenAlpha}
              transparent
              opacity={isDark ? 0.14 : 0.48}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        )}

        {/* Metallic perimeter band along glass thickness */}
        <mesh geometry={sideBandGeom} renderOrder={14}>
          <meshStandardMaterial
            color={isDark ? "#232838" : "#E3A342"}
            emissive={colors.orangePrimary}
            emissiveIntensity={isDark ? 0.12 : 0.28}
            metalness={0.94}
            roughness={0.15}
            envMapIntensity={isDark ? 1.3 : 1.9}
            transparent
            opacity={cfg.edgeRim.metallicBandOpacity}
          />
        </mesh>

        {/* Soft glowing edge halo */}
        <mesh geometry={frontHaloGeom} renderOrder={14}>
          <meshBasicMaterial
            color={isDark ? "#FF6A00" : "#FFAE38"}
            transparent
            opacity={isDark ? 0.06 : 0.16}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>

        {/* Crisp luminous bevel edge tube */}
        <mesh geometry={frontRimGeom} renderOrder={15}>
          <meshStandardMaterial
            color={isDark ? "#E2E8F0" : "#FFB444"}
            emissive={isDark ? "#FF6A00" : colors.orangeBright}
            emissiveIntensity={isDark ? 0.48 : 1.15}
            metalness={0.72}
            roughness={0.12}
            envMapIntensity={isDark ? 1.35 : 1.8}
          />
        </mesh>

        {/* Subtle rear bevel rim */}
        <mesh geometry={backRimGeom} renderOrder={15}>
          <meshStandardMaterial
            color={isDark ? "#475569" : colors.gold}
            emissive={colors.orangePrimary}
            emissiveIntensity={isDark ? 0.2 : 0.68}
            metalness={0.78}
            roughness={0.18}
          />
        </mesh>

        {/* Q9 Logo mounted proud on the hero glass panel */}
        {children}
      </group>
    </group>
  );
}
