"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { HOLOGRAPHIC_PHONE_3D_CONFIG } from "@/config/holographicPhone3D";
import type { ProductItem } from "@/content/apps";
import {
  createBrushedMetalRoughnessTexture,
  createGlassSheenTexture,
  createRoundedRectShape,
  createRoundedSquareAlphaTexture,
} from "@/components/sections/app-orbit/materials";

export interface DragOrbitState {
  isDragging: boolean;
  targetRotY: number;
  targetRotX: number;
  currentRotY: number;
  currentRotX: number;
  /** Manual flip toggle (0 = front, Math.PI = back) */
  flipOffsetY: number;
  lastInteractionMs: number;
}

export interface PhoneEntranceState {
  raw: number;
  podium: number;
  phone: number;
  ring: number;
  icons: number;
}

interface AndroidChassisProps {
  apps: ProductItem[];
  activeAppId: string;
  dragStateRef: React.RefObject<DragOrbitState>;
  pointerRef: React.RefObject<{ x: number; y: number }>;
  entranceRef: React.RefObject<PhoneEntranceState>;
  onSwitchPulse?: () => void;
  reducedMotion?: boolean;
  liteMode?: boolean;
}

const OLED_SCREEN_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const OLED_SCREEN_FRAGMENT = /* glsl */ `
  uniform sampler2D uPrevMap;
  uniform sampler2D uCurrMap;
  uniform vec4 uPrevCover;   // (scaleX, scaleY, offsetX, offsetY)
  uniform vec4 uCurrCover;   // (scaleX, scaleY, offsetX, offsetY)
  uniform float uProgress;   // 0 -> 1 bottom-to-top holographic materialize scan
  uniform float uCornerRadius;
  uniform float uAspect;     // screen width / height

  varying vec2 vUv;

  float roundedBoxSDF(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  vec2 applyCover(vec2 uv, vec4 c) {
    return clamp(uv * c.xy + c.zw, 0.002, 0.998);
  }

  void main() {
    // Crisp anti-aliased rounded OLED display corners
    vec2 centered = (vUv - 0.5) * vec2(uAspect, 1.0);
    vec2 halfSize = vec2(uAspect * 0.5, 0.5);
    float dist = roundedBoxSDF(centered, halfSize, uCornerRadius);
    float cornerAlpha = 1.0 - smoothstep(-0.004, 0.004, dist);
    if (cornerAlpha <= 0.01) discard;

    // Silky slide-up OLED screen transition: outgoing screen glides softly upward while
    // incoming app screen slides smoothly up from below with a subtle warm golden glass highlight
    float invP = 1.0 - clamp(uProgress, 0.0, 1.0);
    vec2 prevUv = vec2(vUv.x, clamp(vUv.y - uProgress * 0.06, 0.0, 1.0));
    vec2 currUv = vec2(vUv.x, clamp(vUv.y + invP * 0.12, 0.0, 1.0));

    vec4 prevTex = texture2D(uPrevMap, applyCover(prevUv, uPrevCover));
    vec4 currTex = texture2D(uCurrMap, applyCover(currUv, uCurrCover));

    // Gentle dim on outgoing screen as incoming screen glides cleanly upward
    vec3 outgoingCol = prevTex.rgb * (1.0 - uProgress * 0.14);

    // Wide, velvety bottom-to-top reveal frontier (no harsh razor cut or blinding flash)
    float sweepY = mix(-0.16, 1.16, uProgress);
    float reveal = smoothstep(sweepY + 0.13, sweepY - 0.13, vUv.y);
    vec3 screenCol = mix(outgoingCol, currTex.rgb, reveal);

    // Delicate warm champagne-gold light ribbon riding the smooth reveal wave
    float activeScan = sin(clamp(uProgress, 0.0, 1.0) * 3.14159265);
    float band = exp(-pow((vUv.y - sweepY) / 0.048, 2.0)) * activeScan;

    vec3 holoGold = vec3(1.0, 0.78, 0.36);
    vec3 holoCore = vec3(1.0, 0.96, 0.86);
    screenCol = mix(screenCol, holoGold, clamp(band * 0.34, 0.0, 0.45));
    screenCol += holoCore * exp(-pow((vUv.y - sweepY) / 0.014, 2.0)) * activeScan * 0.32;

    // Subtle crisp dark edge vignette inside OLED perimeter
    float edgeShade = smoothstep(-0.025, 0.0, dist);
    screenCol *= (1.0 - edgeShade * 0.12);

    gl_FragColor = vec4(screenCol, cornerAlpha);
  }
`;

/**
 * Parses CSS object-position string (e.g. "83% center") into normalized [0..1] X/Y alignment.
 */
function parseObjectPosition(pos?: string): [number, number] {
  if (!pos) return [0.5, 0.5];
  const parts = pos.trim().split(/\s+/);
  const parseToken = (tok: string | undefined, fallback: number): number => {
    if (!tok || tok === "center") return 0.5;
    if (tok === "left" || tok === "top") return 0;
    if (tok === "right" || tok === "bottom") return 1;
    if (tok.endsWith("%")) {
      const n = parseFloat(tok);
      return Number.isFinite(n) ? THREE.MathUtils.clamp(n / 100, 0, 1) : fallback;
    }
    return fallback;
  };
  return [parseToken(parts[0], 0.5), parseToken(parts[1], 0.5)];
}

/**
 * Computes CSS object-fit: cover UV transform (scaleX, scaleY, offsetX, offsetY)
 * so both portrait & wide screenshots fill the OLED display with zero distortion.
 */
function computeCoverVec4(
  tex: THREE.Texture | undefined,
  targetAspect: number,
  objectPosition?: string
): THREE.Vector4 {
  const img = tex?.image as { width?: number; height?: number } | undefined;
  const imgW = img?.width ?? 900;
  const imgH = img?.height ?? 1950;
  const imgAspect = imgW / Math.max(1, imgH);
  const [posX, posY] = parseObjectPosition(objectPosition);

  if (imgAspect > targetAspect) {
    // Wider image: crop horizontally using posX
    const scaleX = targetAspect / imgAspect;
    const offsetX = (1 - scaleX) * posX;
    return new THREE.Vector4(scaleX, 1, offsetX, 0);
  } else {
    // Taller image: crop vertically using posY
    const scaleY = imgAspect / targetAspect;
    const offsetY = (1 - scaleY) * (1 - posY);
    return new THREE.Vector4(1, scaleY, 0, offsetY);
  }
}

/**
 * Generates a crisp laser-etched metallic warm-gold "Q9" rear backplate emblem texture.
 */
function createBackplateEmblemTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, 512, 256);

  // Subtle gold gradient Q9 monogram etched into rear matte glass
  const grad = ctx.createLinearGradient(140, 40, 380, 180);
  grad.addColorStop(0, "rgba(244, 212, 152, 0.82)");
  grad.addColorStop(0.5, "rgba(218, 165, 76, 0.92)");
  grad.addColorStop(1, "rgba(248, 224, 178, 0.78)");

  ctx.fillStyle = grad;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "800 96px system-ui, -apple-system, sans-serif";
  ctx.fillText("Q9", 256, 108);

  // Subtle swoosh arc around the 9
  ctx.strokeStyle = "rgba(247, 127, 0, 0.72)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(276, 108, 72, 30, -0.34, -0.8, 2.35);
  ctx.stroke();

  // Micro studio engraving below
  ctx.fillStyle = "rgba(226, 200, 154, 0.62)";
  ctx.font = "600 18px system-ui, -apple-system, sans-serif";
  ctx.fillText("Q9T  TECHNOLOGIES", 256, 184);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural 3D Flagship Android Smartphone (Galaxy S-series inspired industrial design):
 * - Sculpted brushed titanium-champagne bevelled frame (sharper Android corners, NO iPhone notch/island)
 * - Right-side Android volume rocker + power button, bottom USB-C port & speaker vents
 * - Ultra-thin uniform OLED display with single centered circular punch-hole selfie camera
 * - GLSL holographic scanline screenshot transition shader with exact object-fit: cover mapping
 * - Detailed matte obsidian rear glass with signature vertical floating triple camera rings + Q9 engraving
 */
export function AndroidChassis({
  apps,
  activeAppId,
  dragStateRef,
  pointerRef,
  entranceRef,
  onSwitchPulse,
  reducedMotion = false,
  liteMode = false,
}: AndroidChassisProps) {
  const cfg = HOLOGRAPHIC_PHONE_3D_CONFIG.phone;
  const colors = HOLOGRAPHIC_PHONE_3D_CONFIG.colors;
  const motionCfg = HOLOGRAPHIC_PHONE_3D_CONFIG.motion;
  const { gl } = useThree();

  const phoneGroupRef = useRef<THREE.Group>(null);
  const screenMatRef = useRef<THREE.ShaderMaterial>(null);

  const screenshotUrls = useMemo(() => apps.map((a) => a.screenshot), [apps]);
  const loadedScreenshots = useTexture(screenshotUrls);

  // Configure razor-sharp anisotropic sRGB textures
  useEffect(() => {
    const maxAniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
    loadedScreenshots.forEach((tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.needsUpdate = true;
    });
  }, [loadedScreenshots, gl]);

  const activeIndex = useMemo(() => {
    const idx = apps.findIndex((a) => a.id === activeAppId);
    return idx >= 0 ? idx : 0;
  }, [apps, activeAppId]);

  const screenW = cfg.width - cfg.bezelX * 2;
  const screenH = cfg.height - cfg.bezelY * 2;
  const screenAspect = screenW / screenH;
  const frontZ = cfg.depth / 2 + cfg.bevelThickness;
  const backZ = -(cfg.depth / 2 + cfg.bevelThickness);

  // Procedural geometries & textures (all disposed on unmount)
  const brushedRoughness = useMemo(() => createBrushedMetalRoughnessTexture(), []);
  const glassSheen = useMemo(() => createGlassSheenTexture(256), []);
  const screenSheenAlpha = useMemo(
    () => createRoundedSquareAlphaTexture(cfg.screenCornerRadius / screenW, 256),
    [cfg.screenCornerRadius, screenW]
  );
  const backplateEmblem = useMemo(() => createBackplateEmblemTexture(), []);

  const { chassisGeom, frontGlassBezelGeom, backGlassGeom } = useMemo(() => {
    // 1. Main machined titanium-gold metallic body
    const bodyShape = createRoundedRectShape(
      cfg.width,
      cfg.height,
      cfg.cornerRadius
    );
    const body = new THREE.ExtrudeGeometry(bodyShape, {
      depth: cfg.depth,
      bevelEnabled: true,
      bevelThickness: cfg.bevelThickness,
      bevelSize: cfg.bevelSize,
      bevelSegments: cfg.bevelSegments,
      curveSegments: cfg.curveSegments,
    });
    body.center();
    body.computeVertexNormals();

    // 2. Inset glossy obsidian front glass bezel plate
    const bezelShape = createRoundedRectShape(
      cfg.width - 0.024,
      cfg.height - 0.024,
      cfg.cornerRadius - 0.012
    );
    const frontBezel = new THREE.ShapeGeometry(bezelShape, 24);

    // 3. Satin matte obsidian rear glass backplate
    const backShape = createRoundedRectShape(
      cfg.width - 0.032,
      cfg.height - 0.032,
      cfg.cornerRadius - 0.016
    );
    const backPlate = new THREE.ShapeGeometry(backShape, 24);

    return {
      chassisGeom: body,
      frontGlassBezelGeom: frontBezel,
      backGlassGeom: backPlate,
    };
  }, [
    cfg.width,
    cfg.height,
    cfg.cornerRadius,
    cfg.depth,
    cfg.bevelThickness,
    cfg.bevelSize,
    cfg.bevelSegments,
    cfg.curveSegments,
  ]);

  // Precompute object-fit: cover vectors for each app screenshot
  const coverVectors = useMemo(
    () =>
      apps.map((app, i) =>
        computeCoverVec4(
          loadedScreenshots[i],
          screenAspect,
          app.screenshotObjectPosition
        )
      ),
    [apps, loadedScreenshots, screenAspect]
  );

  const initialTex = loadedScreenshots[activeIndex] ?? loadedScreenshots[0];
  const initialCover = coverVectors[activeIndex] ?? new THREE.Vector4(1, 1, 0, 0);

  const screenUniforms = useMemo(
    () => ({
      uPrevMap: { value: initialTex },
      uCurrMap: { value: initialTex },
      uPrevCover: { value: initialCover.clone() },
      uCurrCover: { value: initialCover.clone() },
      uProgress: { value: 1.0 },
      uCornerRadius: { value: cfg.screenCornerRadius / screenH },
      uAspect: { value: screenAspect },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cfg.screenCornerRadius, screenH, screenAspect]
  );

  // Track previous app index so switching triggers a bottom-to-top holographic scanline sweep
  const prevIndexRef = useRef<number>(activeIndex);
  const scanProgressRef = useRef<number>(1.0);
  const onSwitchPulseRef = useRef(onSwitchPulse);

  useEffect(() => {
    onSwitchPulseRef.current = onSwitchPulse;
  }, [onSwitchPulse]);

  useEffect(() => {
    const mat = screenMatRef.current;
    const nextTex = loadedScreenshots[activeIndex];
    const nextCover = coverVectors[activeIndex];
    if (!mat || !nextTex || !nextCover) return;

    if (prevIndexRef.current !== activeIndex) {
      const prevTex = loadedScreenshots[prevIndexRef.current] ?? nextTex;
      const prevCover = coverVectors[prevIndexRef.current] ?? nextCover;

      mat.uniforms.uPrevMap.value = prevTex;
      mat.uniforms.uPrevCover.value.copy(prevCover);
      mat.uniforms.uCurrMap.value = nextTex;
      mat.uniforms.uCurrCover.value.copy(nextCover);

      scanProgressRef.current = 0.0;
      mat.uniforms.uProgress.value = 0.0;

      prevIndexRef.current = activeIndex;
      onSwitchPulseRef.current?.();
    } else {
      mat.uniforms.uPrevMap.value = nextTex;
      mat.uniforms.uCurrMap.value = nextTex;
      mat.uniforms.uPrevCover.value.copy(nextCover);
      mat.uniforms.uCurrCover.value.copy(nextCover);
    }
  }, [activeIndex, loadedScreenshots, coverVectors, reducedMotion]);

  useEffect(() => {
    return () => {
      chassisGeom.dispose();
      frontGlassBezelGeom.dispose();
      backGlassGeom.dispose();
      brushedRoughness?.dispose();
      glassSheen?.dispose();
      screenSheenAlpha?.dispose();
      backplateEmblem?.dispose();
    };
  }, [
    chassisGeom,
    frontGlassBezelGeom,
    backGlassGeom,
    brushedRoughness,
    glassSheen,
    screenSheenAlpha,
    backplateEmblem,
  ]);

  // Animate OLED holographic materialize sweep, 360° drag spring physics, auto-return & idle float
  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    // 1. Advance OLED holographic scanline reveal on app switch
    if (scanProgressRef.current < 1 && screenMatRef.current) {
      scanProgressRef.current = Math.min(
        1,
        scanProgressRef.current + dt / motionCfg.scanDurationSec
      );
      // Crisp ease-out cubic scan wave
      const eased = 1 - Math.pow(1 - scanProgressRef.current, 2.4);
      screenMatRef.current.uniforms.uProgress.value = eased;
    }

    const group = phoneGroupRef.current;
    const drag = dragStateRef.current;
    if (!group || !drag) return;

    // 2. Smooth auto-return to resting pose after user finishes dragging (unless flipped to back view)
    const now = performance.now();
    if (
      !drag.isDragging &&
      drag.lastInteractionMs > 0 &&
      now - drag.lastInteractionMs > motionCfg.returnDelayMs
    ) {
      drag.targetRotY = cfg.defaultRotY + drag.flipOffsetY;
      drag.targetRotX = cfg.defaultRotX;
    }

    // 3. Subtle desktop mouse parallax when not actively dragging
    const ptr = pointerRef.current;
    const entP = entranceRef.current?.phone ?? 1;
    // Smooth cubic ease-out slide-up & reveal from inside the hologram beam
    const easedEnt = 1 - Math.pow(1 - entP, 3);
    const slideUpOffset = (1 - easedEnt) * (reducedMotion ? -0.65 : -1.35);
    const entranceScale = (reducedMotion ? 0.9 : 0.76) + easedEnt * (reducedMotion ? 0.1 : 0.24);
    const entranceTurnY = reducedMotion ? 0 : (1 - easedEnt) * 0.68;

    const parallaxY = drag.isDragging ? 0 : ptr.x * 0.2;
    const parallaxX = drag.isDragging ? 0 : -ptr.y * 0.1;
    const idleSwayY = drag.isDragging
      ? 0
      : Math.sin(t * 0.62) * (reducedMotion ? 0.015 : 0.035) * easedEnt;

    const desiredY = drag.targetRotY + parallaxY + idleSwayY + entranceTurnY;
    const desiredX = drag.targetRotX + parallaxX;

    drag.currentRotY = THREE.MathUtils.damp(
      drag.currentRotY,
      desiredY,
      motionCfg.springDamping,
      dt
    );
    drag.currentRotX = THREE.MathUtils.damp(
      drag.currentRotX,
      desiredX,
      motionCfg.springDamping,
      dt
    );

    const floatBob =
      Math.sin(t * motionCfg.floatSpeed) *
      (reducedMotion ? motionCfg.floatAmp * 0.45 : motionCfg.floatAmp) *
      easedEnt;

    group.visible = entP > 0.005;
    group.position.y = cfg.restY + slideUpOffset + floatBob;
    group.scale.setScalar(entranceScale);
    group.rotation.y = drag.currentRotY;
    group.rotation.x = drag.currentRotX;
  });

  const camCfg = cfg.rearCameras;
  const rightEdgeX = cfg.width / 2 + cfg.bevelSize;
  const bottomEdgeY = -(cfg.height / 2 + cfg.bevelSize);

  return (
    <group
      ref={phoneGroupRef}
      position={[0, cfg.restY, 0]}
      rotation={[cfg.defaultRotX, cfg.defaultRotY, 0]}
    >
      {/* 1. Machined Brushed Titanium-Gold Flagship Android Frame */}
      <mesh geometry={chassisGeom} castShadow receiveShadow>
        <meshStandardMaterial
          color={colors.titaniumGold}
          metalness={0.92}
          roughness={0.22}
          roughnessMap={brushedRoughness ?? undefined}
          envMapIntensity={1.65}
        />
      </mesh>

      {/* Subtle side antenna break lines (authentic machined metal smartphone chassis) */}
      {[1.18, -1.18].map((ay) => (
        <React.Fragment key={`antenna-${ay}`}>
          <mesh position={[rightEdgeX + 0.001, ay, 0]}>
            <boxGeometry args={[0.004, 0.022, cfg.depth * 0.76]} />
            <meshStandardMaterial color="#8B6B38" roughness={0.5} metalness={0.25} />
          </mesh>
          <mesh position={[-(rightEdgeX + 0.001), ay, 0]}>
            <boxGeometry args={[0.004, 0.022, cfg.depth * 0.76]} />
            <meshStandardMaterial color="#8B6B38" roughness={0.5} metalness={0.25} />
          </mesh>
        </React.Fragment>
      ))}

      {/* 2. Authentic Android Right-Side Hardware Buttons (Volume Rocker + Textured Power Button) */}
      <mesh position={[rightEdgeX + 0.012, 0.62, 0]}>
        <boxGeometry args={[0.024, 0.44, 0.036]} />
        <meshStandardMaterial
          color={colors.titaniumEdge}
          metalness={0.94}
          roughness={0.18}
          envMapIntensity={1.8}
        />
      </mesh>
      <mesh position={[rightEdgeX + 0.012, 0.06, 0]}>
        <boxGeometry args={[0.024, 0.21, 0.036]} />
        <meshStandardMaterial
          color="#C28D38"
          metalness={0.94}
          roughness={0.24}
          envMapIntensity={1.7}
        />
      </mesh>

      {/* Bottom Edge: Recessed USB-C Port + Precision Speaker Grille Slots */}
      <mesh position={[0, bottomEdgeY - 0.001, 0]}>
        <boxGeometry args={[0.24, 0.01, 0.048]} />
        <meshStandardMaterial color="#181512" metalness={0.6} roughness={0.4} />
      </mesh>
      {[-0.44, -0.34, 0.34, 0.44, 0.54].map((sx) => (
        <mesh key={`speaker-${sx}`} position={[sx, bottomEdgeY - 0.001, 0]}>
          <boxGeometry args={[0.038, 0.008, 0.024]} />
          <meshStandardMaterial color="#241D15" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}

      {/* 3. Front Piano-Black Uniform Android Bezel Glass */}
      <mesh geometry={frontGlassBezelGeom} position={[0, 0, frontZ + 0.002]}>
        <meshPhysicalMaterial
          color={colors.bezelBlack}
          roughness={0.08}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Razor-thin Top Earpiece Speaker Slit */}
      <mesh position={[0, cfg.height / 2 - 0.042, frontZ + 0.005]}>
        <planeGeometry args={[0.26, 0.012]} />
        <meshStandardMaterial color="#1D1B1A" roughness={0.7} metalness={0.3} />
      </mesh>

      {/* 4. Live OLED Display with GLSL Holographic Scanline Transition Shader */}
      <mesh position={[0, 0, frontZ + 0.005]} renderOrder={10}>
        <planeGeometry args={[screenW, screenH]} />
        <shaderMaterial
          ref={screenMatRef}
          vertexShader={OLED_SCREEN_VERTEX}
          fragmentShader={OLED_SCREEN_FRAGMENT}
          uniforms={screenUniforms}
          transparent
          toneMapped={false}
        />
      </mesh>

      {/* Subtle Glossy Curved-Glass Specular Reflection Over OLED Screen */}
      {glassSheen && screenSheenAlpha && !liteMode && (
        <mesh position={[0, 0, frontZ + 0.008]} renderOrder={11}>
          <planeGeometry args={[screenW * 0.995, screenH * 0.995]} />
          <meshBasicMaterial
            map={glassSheen}
            alphaMap={screenSheenAlpha}
            transparent
            opacity={0.22}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      )}

      {/* 5. Single Centered Circular Android Punch-Hole Selfie Camera (NO Notch / NO Dynamic Island) */}
      <group
        position={[
          0,
          screenH / 2 - cfg.punchHole.offsetFromTop,
          frontZ + 0.009,
        ]}
      >
        <mesh renderOrder={12}>
          <circleGeometry args={[cfg.punchHole.radius, 28]} />
          <meshBasicMaterial color="#050507" />
        </mesh>
        <mesh position={[0, 0, 0.001]} renderOrder={13}>
          <ringGeometry
            args={[cfg.punchHole.radius * 0.62, cfg.punchHole.radius * 0.88, 28]}
          />
          <meshBasicMaterial color="#1E2538" />
        </mesh>
        {/* Tiny sapphire optical lens glint */}
        <mesh
          position={[-cfg.punchHole.radius * 0.25, cfg.punchHole.radius * 0.25, 0.002]}
          renderOrder={14}
        >
          <circleGeometry args={[cfg.punchHole.radius * 0.18, 16]} />
          <meshBasicMaterial color="#7DD3FC" transparent opacity={0.8} />
        </mesh>
      </group>

      {/* 6. Rear Face — Satin Frosted Obsidian-Titanium Android Backplate (360° Inspectable!) */}
      <group rotation={[0, Math.PI, 0]}>
        <mesh geometry={backGlassGeom} position={[0, 0, -backZ + 0.002]}>
          <meshPhysicalMaterial
            color={colors.backGlass}
            roughness={0.34}
            metalness={0.18}
            clearcoat={0.45}
            clearcoatRoughness={0.28}
            envMapIntensity={1.15}
          />
        </mesh>

        {/* Laser-etched Q9 Studio Backplate Monogram */}
        {backplateEmblem && (
          <mesh position={[0, -0.26, -backZ + 0.005]}>
            <planeGeometry args={[0.82, 0.41]} />
            <meshBasicMaterial
              map={backplateEmblem}
              transparent
              opacity={0.78}
              depthWrite={false}
            />
          </mesh>
        )}

        {/* Signature Flagship Android Vertical Floating Triple Camera Rings (Galaxy S-series style) */}
        {[0, 1, 2].map((lensIdx) => {
          const cy = camCfg.topY - lensIdx * camCfg.spacingY;
          return (
            <group
              key={`android-cam-${lensIdx}`}
              position={[-camCfg.columnX, cy, -backZ + camCfg.protrusion / 2]}
            >
              {/* Machined brushed champagne-gold outer floating camera ring */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry
                  args={[
                    camCfg.outerRadius,
                    camCfg.outerRadius * 1.04,
                    camCfg.protrusion,
                    40,
                  ]}
                />
                <meshStandardMaterial
                  color={colors.cameraGoldRing}
                  metalness={0.95}
                  roughness={0.14}
                  envMapIntensity={2.0}
                />
              </mesh>

              {/* Dark anodized optical barrel recess */}
              <mesh
                position={[0, 0, camCfg.protrusion * 0.42]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <cylinderGeometry
                  args={[
                    camCfg.outerRadius * 0.84,
                    camCfg.outerRadius * 0.84,
                    0.012,
                    36,
                  ]}
                />
                <meshStandardMaterial
                  color={colors.cameraBarrel}
                  metalness={0.7}
                  roughness={0.22}
                />
              </mesh>

              {/* Multi-element sapphire optical glass lens */}
              <mesh position={[0, 0, camCfg.protrusion * 0.56]}>
                <circleGeometry args={[camCfg.lensRadius, 32]} />
                <meshPhysicalMaterial
                  color="#0A0E17"
                  metalness={0.2}
                  roughness={0.04}
                  clearcoat={1}
                  clearcoatRoughness={0.02}
                  envMapIntensity={2.2}
                />
              </mesh>

              {/* Inner aperture ring & subtle cyan-amber AR lens glint */}
              <mesh position={[0, 0, camCfg.protrusion * 0.6]}>
                <ringGeometry
                  args={[camCfg.lensRadius * 0.44, camCfg.lensRadius * 0.58, 28]}
                />
                <meshBasicMaterial color="#1E293B" />
              </mesh>
              <mesh
                position={[
                  -camCfg.lensRadius * 0.28,
                  camCfg.lensRadius * 0.26,
                  camCfg.protrusion * 0.62,
                ]}
              >
                <circleGeometry args={[camCfg.lensRadius * 0.16, 16]} />
                <meshBasicMaterial
                  color={lensIdx === 1 ? "#FBBF24" : "#38BDF8"}
                  transparent
                  opacity={0.72}
                />
              </mesh>
            </group>
          );
        })}

        {/* Secondary Sensor Column: Laser AF Sensor + Warm LED Flash Ring beside camera stack */}
        <group
          position={[
            -(camCfg.columnX - 0.28),
            camCfg.topY - camCfg.spacingY * 0.46,
            -backZ + 0.008,
          ]}
        >
          {/* Warm dual-tone LED Flash */}
          <mesh position={[0, 0.12, 0]}>
            <circleGeometry args={[0.046, 24]} />
            <meshStandardMaterial
              color="#FFF4D8"
              emissive="#FFE4A0"
              emissiveIntensity={0.4}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, 0.12, 0.001]}>
            <ringGeometry args={[0.046, 0.058, 24]} />
            <meshStandardMaterial
              color={colors.cameraGoldRing}
              metalness={0.92}
              roughness={0.2}
            />
          </mesh>

          {/* Laser Autofocus Sensor Dot */}
          <mesh position={[0, -0.14, 0.004]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.068, 0.072, 0.018, 28]} />
            <meshStandardMaterial
              color={colors.cameraGoldRing}
              metalness={0.94}
              roughness={0.18}
            />
          </mesh>
          <mesh position={[0, -0.14, 0.014]}>
            <circleGeometry args={[0.052, 24]} />
            <meshStandardMaterial color="#111014" roughness={0.12} metalness={0.6} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
