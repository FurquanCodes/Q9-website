"use client";

import React, { Component, Suspense, useEffect, useMemo } from "react";
import { useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { APP_ORBIT_CONFIG } from "@/config/appOrbit";

interface Q9LogoProps {
  /** Set true only when /public/logo/q9.svg is present on disk */
  hasLogoSvg?: boolean;
  svgPath?: string;
  isDark?: boolean;
}

/**
 * Classifies an SVG path color as warm orange/gold (swoosh) vs dark ink (Q9 glyphs).
 */
function isWarmAccentColor(hexOrCss: string | undefined): boolean {
  if (!hexOrCss || hexOrCss === "none") return false;
  const c = new THREE.Color();
  try {
    c.set(hexOrCss);
  } catch {
    return false;
  }
  const hsl = { h: 0, s: 0, l: 0 };
  c.getHSL(hsl);
  // Orange / amber / gold hues sit around 0.02..0.16 with strong saturation
  return hsl.s > 0.35 && hsl.l > 0.25 && (hsl.h <= 0.18 || hsl.h >= 0.94);
}

/**
 * Loads /public/logo/q9.svg via SVGLoader and extrudes it into glossy black +
 * glowing orange-gold 3D geometry centered inside the hero glass panel.
 */
function SvgExtrudedQ9({ svgPath, isDark = false }: { svgPath: string; isDark?: boolean }) {
  const svgData = useLoader(SVGLoader, svgPath);
  const cfg = APP_ORBIT_CONFIG.logo;

  const { blackMeshes, accentMeshes, normScale, centerOffset } = useMemo(() => {
    const blackGeoms: THREE.BufferGeometry[] = [];
    const accentGeoms: THREE.BufferGeometry[] = [];

    for (const path of svgData.paths) {
      const userData = path.userData as
        | { style?: { fill?: string; fillOpacity?: string | number } }
        | undefined;
      const style = userData?.style;
      const fill = style?.fill || path.color?.getStyle();
      const fillOpacity =
        style?.fillOpacity !== undefined ? Number(style.fillOpacity) : 1;
      if (!fill || fill === "none" || fillOpacity === 0) continue;

      const shapes = SVGLoader.createShapes(path);
      const isAccent = isWarmAccentColor(fill);

      for (const shape of shapes) {
        const extrude = new THREE.ExtrudeGeometry(shape, {
          depth: cfg.extrudeDepth / 0.015,
          bevelEnabled: true,
          bevelThickness: cfg.bevelThickness / 0.015,
          bevelSize: cfg.bevelSize / 0.015,
          bevelSegments: cfg.bevelSegments,
          curveSegments: 24,
        });
        // SVG Y-axis points downward; flip Y for Three.js world space
        extrude.scale(1, -1, 1);
        extrude.computeVertexNormals();
        if (isAccent) {
          accentGeoms.push(extrude);
        } else {
          blackGeoms.push(extrude);
        }
      }
    }

    const box = new THREE.Box3();
    [...blackGeoms, ...accentGeoms].forEach((g) => {
      g.computeBoundingBox();
      if (g.boundingBox) box.union(g.boundingBox);
    });

    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const scale = size.x > 0 ? cfg.targetWidth / size.x : 0.01;
    const zScale = scale;

    return {
      blackMeshes: blackGeoms,
      accentMeshes: accentGeoms,
      normScale: [scale, scale, zScale] as const,
      centerOffset: [-center.x * scale, -center.y * scale, -center.z * zScale] as const,
    };
  }, [svgData, cfg]);

  useEffect(() => {
    return () => {
      blackMeshes.forEach((g) => g.dispose());
      accentMeshes.forEach((g) => g.dispose());
    };
  }, [blackMeshes, accentMeshes]);

  return (
    <group position={[centerOffset[0], centerOffset[1], cfg.zOffset]}>
      <group scale={[normScale[0], normScale[1], normScale[2]]}>
        {blackMeshes.map((geom, i) => (
          <mesh key={`svg-black-${i}`} geometry={geom} renderOrder={16}>
            <meshPhysicalMaterial
              color={isDark ? "#F8FAFC" : cfg.blackMaterial.color}
              emissive={isDark ? "#FFFFFF" : "#000000"}
              emissiveIntensity={isDark ? 0.16 : 0}
              metalness={isDark ? 0.15 : cfg.blackMaterial.metalness}
              roughness={isDark ? 0.12 : cfg.blackMaterial.roughness}
              clearcoat={cfg.blackMaterial.clearcoat}
              clearcoatRoughness={cfg.blackMaterial.clearcoatRoughness}
              envMapIntensity={cfg.blackMaterial.envMapIntensity}
            />
          </mesh>
        ))}
        {accentMeshes.map((geom, i) => (
          <mesh key={`svg-accent-${i}`} geometry={geom} renderOrder={17}>
            <meshPhysicalMaterial
              color={isDark ? "#FF6A00" : cfg.swooshMaterial.color}
              emissive={isDark ? "#FF6A00" : cfg.swooshMaterial.emissive}
              emissiveIntensity={isDark ? 1.05 : cfg.swooshMaterial.emissiveIntensity}
              metalness={cfg.swooshMaterial.metalness}
              roughness={cfg.swooshMaterial.roughness}
              clearcoat={cfg.swooshMaterial.clearcoat}
              clearcoatRoughness={cfg.swooshMaterial.clearcoatRoughness}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/**
 * Builds the interlocking geometric "Q" (dark) and "9" (orange) 3D monogram
 * matching the studio's signature circular + diagonal-chevron structure
 * while preserving the existing 3D bevels, lighting, and material palette.
 */
function ProceduralQ9Mark({ isDark = false }: { isDark?: boolean }) {
  const cfg = APP_ORBIT_CONFIG.logo;

  const { qRingGeom, qTailGeom, nineGeom } = useMemo(() => {
    const extrudeOpts = {
      depth: cfg.extrudeDepth,
      bevelEnabled: true,
      bevelThickness: cfg.bevelThickness,
      bevelSize: cfg.bevelSize,
      bevelSegments: cfg.bevelSegments,
      curveSegments: 64,
    };

    // 1. Upright geometric circular "Q" ring (left)
    const qx = -0.34;
    const qy = 0.07;
    const qOuterR = 0.39;
    const qInnerR = 0.21;

    const qRingShape = new THREE.Shape();
    qRingShape.absarc(qx, qy, qOuterR, 0, Math.PI * 2, false);
    const qHole = new THREE.Path();
    qHole.absarc(qx, qy, qInnerR, 0, Math.PI * 2, true);
    qRingShape.holes.push(qHole);

    const qRingExtrude = new THREE.ExtrudeGeometry(qRingShape, extrudeOpts);

    // 2. Signature diagonal "Q" ribbon tail cutting from inside the Q ring down-right
    // to meet the 9's diagonal leg at the bottom chevron vertex (0.25, -0.44)
    const qTailShape = new THREE.Shape();
    qTailShape.moveTo(-0.34, -0.02);
    qTailShape.lineTo(-0.15, -0.02);
    qTailShape.quadraticCurveTo(-0.10, -0.02, -0.07, -0.06);
    qTailShape.lineTo(0.25, -0.44);
    qTailShape.lineTo(0.10, -0.44);
    qTailShape.quadraticCurveTo(0.05, -0.44, 0.02, -0.40);
    qTailShape.closePath();

    const qTailExtrude = new THREE.ExtrudeGeometry(qTailShape, extrudeOpts);

    // 3. Interlocking geometric "9" (right, overlapping the Q ring, with a clearly separated
    // circular loop and a sleek 45° diagonal stem extending down-left to (0.25, -0.44))
    const nx = 0.343;
    const ny = 0.12;
    const nOuterR = 0.33;
    const nInnerR = 0.17;

    const nineShape = new THREE.Shape();
    const startAngle = -Math.PI / 4; // exact -45° tangent for a straight 45° diagonal stem
    const endAngle = Math.PI * 1.44; // bottom of the 9 ring curves cleanly into the inner stem
    const tangentX = nx + nOuterR * Math.cos(startAngle);
    const tangentY = ny + nOuterR * Math.sin(startAngle);

    nineShape.moveTo(tangentX, tangentY);
    nineShape.absarc(nx, ny, nOuterR, startAngle, endAngle, false);
    // Straight inner edge of the 9's diagonal stem (parallel to the outer edge, uniform width)
    nineShape.lineTo(0.14, -0.33);
    nineShape.lineTo(0.25, -0.44);
    // Straight 45° outer edge back up-right to the circle's tangent point
    nineShape.lineTo(tangentX, tangentY);
    nineShape.closePath();

    const nineHole = new THREE.Path();
    nineHole.absarc(nx, ny, nInnerR, 0, Math.PI * 2, true);
    nineShape.holes.push(nineHole);

    const nineExtrude = new THREE.ExtrudeGeometry(nineShape, extrudeOpts);

    return {
      qRingGeom: qRingExtrude,
      qTailGeom: qTailExtrude,
      nineGeom: nineExtrude,
    };
  }, [cfg.extrudeDepth, cfg.bevelThickness, cfg.bevelSize, cfg.bevelSegments]);

  useEffect(() => {
    return () => {
      qRingGeom.dispose();
      qTailGeom.dispose();
      nineGeom.dispose();
    };
  }, [qRingGeom, qTailGeom, nineGeom]);

  return (
    <group position={[0.02, 0.03, cfg.zOffset]} scale={[1.08, 1.08, 1]}>
      {/* Dark "Q" circular ring */}
      <mesh geometry={qRingGeom} renderOrder={16}>
        <meshPhysicalMaterial
          color={isDark ? "#F8FAFC" : cfg.blackMaterial.color}
          emissive={isDark ? "#FFFFFF" : "#000000"}
          emissiveIntensity={isDark ? 0.16 : 0}
          metalness={isDark ? 0.15 : cfg.blackMaterial.metalness}
          roughness={isDark ? 0.12 : cfg.blackMaterial.roughness}
          clearcoat={cfg.blackMaterial.clearcoat}
          clearcoatRoughness={cfg.blackMaterial.clearcoatRoughness}
          envMapIntensity={cfg.blackMaterial.envMapIntensity}
        />
      </mesh>

      {/* Dark "Q" diagonal tail sitting slightly proud for crisp 3D overlap */}
      <mesh geometry={qTailGeom} position={[0, 0, 0.008]} renderOrder={18}>
        <meshPhysicalMaterial
          color={isDark ? "#F8FAFC" : cfg.blackMaterial.color}
          emissive={isDark ? "#FFFFFF" : "#000000"}
          emissiveIntensity={isDark ? 0.16 : 0}
          metalness={isDark ? 0.15 : cfg.blackMaterial.metalness}
          roughness={isDark ? 0.12 : cfg.blackMaterial.roughness}
          clearcoat={cfg.blackMaterial.clearcoat}
          clearcoatRoughness={cfg.blackMaterial.clearcoatRoughness}
          envMapIntensity={cfg.blackMaterial.envMapIntensity}
        />
      </mesh>

      {/* Orange interlocking "9" overlapping the Q ring */}
      <mesh geometry={nineGeom} position={[0, 0, 0.004]} renderOrder={17}>
        <meshPhysicalMaterial
          color={isDark ? "#FF6A00" : cfg.swooshMaterial.color}
          emissive={isDark ? "#FF6A00" : cfg.swooshMaterial.emissive}
          emissiveIntensity={isDark ? 1.05 : cfg.swooshMaterial.emissiveIntensity}
          metalness={cfg.swooshMaterial.metalness}
          roughness={cfg.swooshMaterial.roughness}
          clearcoat={cfg.swooshMaterial.clearcoat}
          clearcoatRoughness={cfg.swooshMaterial.clearcoatRoughness}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

class SvgErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/**
 * Q9 logo mounted on the hero glass panel.
 * Extrudes /public/logo/q9.svg when provided; falls back cleanly to a
 * bespoke procedural beveled 3D "Q9" with an emissive orange-gold swoosh.
 */
export function Q9Logo({
  hasLogoSvg = false,
  svgPath = "/logo/q9.svg",
  isDark = false,
}: Q9LogoProps) {
  if (!hasLogoSvg) {
    return <ProceduralQ9Mark isDark={isDark} />;
  }

  return (
    <SvgErrorBoundary fallback={<ProceduralQ9Mark isDark={isDark} />}>
      <Suspense fallback={<ProceduralQ9Mark isDark={isDark} />}>
        <SvgExtrudedQ9 svgPath={svgPath} isDark={isDark} />
      </Suspense>
    </SvgErrorBoundary>
  );
}
