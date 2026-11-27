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
 * Builds crisp bespoke geometric shapes for "Q", "9", and the sweeping tapered
 * gold-orange crescent swoosh around the "9" when /public/logo/q9.svg is absent.
 */
function ProceduralQ9Mark({ isDark = false }: { isDark?: boolean }) {
  const cfg = APP_ORBIT_CONFIG.logo;

  const { qGeom, nineGeom, swooshGeom } = useMemo(() => {
    // 1. Sleek bold geometric "Q" (ring + clean diagonal tail)
    const qOuter = new THREE.Shape();
    const qx = -0.39;
    const qy = 0.02;
    const qOuterR = 0.35;
    const qInnerR = 0.195;

    qOuter.absarc(qx, qy, qOuterR, 0, Math.PI * 2, false);
    const qHole = new THREE.Path();
    qHole.absarc(qx, qy, qInnerR, 0, Math.PI * 2, true);
    qOuter.holes.push(qHole);

    // Sharp diagonal Q leg cutting cleanly through the lower-right rim
    const qTail = new THREE.Shape();
    qTail.moveTo(qx + 0.02, qy - 0.12);
    qTail.lineTo(qx + 0.14, qy - 0.06);
    qTail.lineTo(qx + 0.37, qy - 0.39);
    qTail.lineTo(qx + 0.22, qy - 0.42);
    qTail.closePath();

    const qExtrude = new THREE.ExtrudeGeometry([qOuter, qTail], {
      depth: cfg.extrudeDepth,
      bevelEnabled: true,
      bevelThickness: cfg.bevelThickness,
      bevelSize: cfg.bevelSize,
      bevelSegments: cfg.bevelSegments,
      curveSegments: 64,
    });
    // Preserve ExtrudeGeometry's native smooth bevel normals; apply subtle slant via Matrix4
    qExtrude.applyMatrix4(
      new THREE.Matrix4().makeShear(0.14, 0, 0, 0, 0, 0)
    );

    // 2. Bold geometric "9" (upper ring + sweeping descending spine)
    const nineShape = new THREE.Shape();
    const nx = 0.33;
    const ny = 0.12;
    const nOuterR = 0.295;
    const nInnerR = 0.155;

    // Outer silhouette of "9": top loop + descending curved stem
    nineShape.moveTo(nx + nOuterR, ny);
    nineShape.absarc(nx, ny, nOuterR, 0, Math.PI * 1.62, false);
    // Lower curve into bottom of loop
    nineShape.bezierCurveTo(
      nx + 0.06,
      ny - nOuterR + 0.01,
      nx + 0.16,
      ny - 0.18,
      nx + 0.14,
      ny - 0.24
    );
    // Sweep down along the inner spine of the descending leg
    nineShape.bezierCurveTo(
      nx + 0.07,
      ny - 0.37,
      nx - 0.08,
      ny - 0.46,
      nx - 0.25,
      ny - 0.48
    );
    nineShape.lineTo(nx - 0.21, ny - 0.61);
    // Outer spine sweep back up to right edge of loop
    nineShape.bezierCurveTo(
      nx + 0.04,
      ny - 0.59,
      nx + 0.28,
      ny - 0.41,
      nx + nOuterR,
      ny - 0.06
    );
    nineShape.closePath();

    const nineHole = new THREE.Path();
    nineHole.absarc(nx, ny, nInnerR, 0, Math.PI * 2, true);
    nineShape.holes.push(nineHole);

    const nineExtrude = new THREE.ExtrudeGeometry(nineShape, {
      depth: cfg.extrudeDepth,
      bevelEnabled: true,
      bevelThickness: cfg.bevelThickness,
      bevelSize: cfg.bevelSize,
      bevelSegments: cfg.bevelSegments,
      curveSegments: 64,
    });
    nineExtrude.applyMatrix4(
      new THREE.Matrix4().makeShear(0.14, 0, 0, 0, 0, 0)
    );

    // 3. Tapered elliptical gold-orange swoosh wrapping dynamically around the "9"
    const swooshShape = new THREE.Shape();
    const steps = 128;
    const startAngle = -Math.PI * 0.86;
    const endAngle = Math.PI * 0.68;
    const rx = 0.82;
    const ry = 0.34;
    const tilt = THREE.MathUtils.degToRad(26);
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);
    const cx = 0.08;
    const cy = -0.02;

    const toPoint = (angle: number, radialOffset: number) => {
      const px = (rx + radialOffset) * Math.cos(angle);
      const py = (ry + radialOffset * 0.72) * Math.sin(angle);
      return new THREE.Vector2(
        cx + px * cosT - py * sinT,
        cy + px * sinT + py * cosT
      );
    };

    const outerPts: THREE.Vector2[] = [];
    const innerPts: THREE.Vector2[] = [];

    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const angle = THREE.MathUtils.lerp(startAngle, endAngle, u);
      // Smooth taper to razor-sharp tips at both ends, thickest near the right arc
      const taper = Math.pow(Math.sin(u * Math.PI), 0.78);
      const halfWidth = 0.002 + 0.068 * taper;
      outerPts.push(toPoint(angle, halfWidth));
      innerPts.push(toPoint(angle, -halfWidth));
    }

    swooshShape.moveTo(outerPts[0].x, outerPts[0].y);
    for (let i = 1; i < outerPts.length; i++) {
      swooshShape.lineTo(outerPts[i].x, outerPts[i].y);
    }
    for (let i = innerPts.length - 1; i >= 0; i--) {
      swooshShape.lineTo(innerPts[i].x, innerPts[i].y);
    }
    swooshShape.closePath();

    const swooshExtrude = new THREE.ExtrudeGeometry(swooshShape, {
      depth: cfg.extrudeDepth * 0.56,
      bevelEnabled: false,
      curveSegments: 64,
    });

    return {
      qGeom: qExtrude,
      nineGeom: nineExtrude,
      swooshGeom: swooshExtrude,
    };
  }, [cfg.extrudeDepth, cfg.bevelThickness, cfg.bevelSize, cfg.bevelSegments]);

  useEffect(() => {
    return () => {
      qGeom.dispose();
      nineGeom.dispose();
      swooshGeom.dispose();
    };
  }, [qGeom, nineGeom, swooshGeom]);

  return (
    <group position={[0, 0.02, cfg.zOffset]} scale={[1.05, 1.05, 1]}>
      <mesh geometry={qGeom} renderOrder={16}>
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
      <mesh geometry={nineGeom} renderOrder={16}>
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
      <mesh
        geometry={swooshGeom}
        position={[0, 0, 0.012]}
        rotation={[0.06, -0.04, 0]}
        renderOrder={17}
      >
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
