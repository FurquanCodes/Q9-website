"use client";

import React, { Component, Suspense, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { Rotate3d, RefreshCw } from "lucide-react";
import * as THREE from "three";
import { HOLOGRAPHIC_PHONE_3D_CONFIG } from "@/config/holographicPhone3D";
import { useTheme } from "@/components/theme/ThemeProvider";
import type { ProductItem } from "@/content/apps";
import {
  AndroidChassis,
  type DragOrbitState,
  type PhoneEntranceState,
} from "./phone-3d/AndroidChassis";
import { HologramStage } from "./phone-3d/HologramStage";

export interface HolographicPhone3DProps {
  apps: ProductItem[];
  activeApp: ProductItem;
  orbitApps: ProductItem[];
  isVisible: boolean;
  hasEntered: boolean;
  onSelectAppById: (id: string) => void;
  onDragChange?: (isDragging: boolean) => void;
}

function supportsWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const c = document.createElement("canvas");
    return Boolean(
      c.getContext("webgl2") ||
        c.getContext("webgl") ||
        c.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

class PhoneWebGLErrorBoundary extends Component<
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
 * Clean static 2D fallback shown only if WebGL is unavailable or fails.
 */
function StaticAndroidFallback({ activeApp }: { activeApp: ProductItem }) {
  return (
    <div className="relative flex h-[480px] sm:h-[540px] w-full max-w-[440px] flex-col items-center justify-center">
      <div className="relative h-[410px] w-[205px] rounded-[24px] border-[5px] border-[#DFB874] bg-[#08080A] p-1.5 shadow-[0_24px_50px_-14px_rgba(92,54,18,0.3)]">
        <div className="relative h-full w-full overflow-hidden rounded-[17px] bg-black">
          <Image
            src={activeApp.screenshot}
            alt={`${activeApp.name} preview`}
            fill
            sizes="205px"
            className="object-cover"
            style={{ objectPosition: activeApp.screenshotObjectPosition ?? "center" }}
          />
          <span
            aria-hidden="true"
            className="absolute top-2.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-black ring-1 ring-white/15"
          />
        </div>
      </div>
      <div className="mt-4 h-6 w-44 rounded-full bg-gradient-to-r from-[#EAE3D9] via-[#D4962A] to-[#EAE3D9] shadow-lg" />
    </div>
  );
}

function segmentProgress(t: number, start: number, end: number): number {
  return THREE.MathUtils.clamp((t - start) / Math.max(0.0001, end - start), 0, 1);
}

/**
 * Drives the choreographed scroll-into-view 3D entrance timeline inside useFrame:
 * podium ignites -> Android phone rises & turns cleanly into place -> gold ring expands -> icons pop out.
 */
function EntranceTimelineDriver({
  hasEntered,
  entranceRef,
}: {
  hasEntered: boolean;
  entranceRef: React.RefObject<PhoneEntranceState>;
}) {
  const hasEnteredRef = useRef(hasEntered);

  useEffect(() => {
    hasEnteredRef.current = hasEntered;
  }, [hasEntered]);

  useFrame((_, rawDelta) => {
    const ent = entranceRef.current;
    if (!ent || !hasEnteredRef.current || ent.raw >= 1) return;

    const dt = Math.min(rawDelta, 0.05);
    ent.raw = Math.min(
      1,
      ent.raw + dt / HOLOGRAPHIC_PHONE_3D_CONFIG.motion.entranceDurationSec
    );
    ent.podium = segmentProgress(ent.raw, 0.0, 0.36);
    ent.phone = segmentProgress(ent.raw, 0.1, 0.66);
    ent.ring = segmentProgress(ent.raw, 0.36, 0.76);
    ent.icons = segmentProgress(ent.raw, 0.48, 1.0);
  });

  return null;
}

function PhoneFrameloopWake({ isActive }: { isActive: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (isActive) invalidate();
  }, [isActive, invalidate]);
  return null;
}

/**
 * Keeps the 3D Android phone & hologram projector centered cleanly across narrow & wide columns.
 */
function PhoneCameraRig() {
  const getThree = useThree((s) => s.get);
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);
  const camCfg = HOLOGRAPHIC_PHONE_3D_CONFIG.camera;

  useEffect(() => {
    const { camera } = getThree();
    const persp = camera as THREE.PerspectiveCamera;
    const aspect = width / Math.max(1, height);
    const isNarrow = width < 460;

    persp.fov = isNarrow ? camCfg.mobileFov : camCfg.fov;
    // Guarantee vertical + horizontal fit while keeping the flagship phone large and commanding
    const vHalfTan = Math.tan(THREE.MathUtils.degToRad(persp.fov) / 2);
    const hHalfTan = vHalfTan * aspect;
    const neededZForWidth =
      hHalfTan > 0 ? (isNarrow ? 1.98 : 1.92) / hHalfTan : camCfg.position[2];
    const neededZForHeight = vHalfTan > 0 ? 2.44 / vHalfTan : camCfg.position[2];

    persp.position.set(
      camCfg.position[0],
      camCfg.position[1],
      Math.max(camCfg.position[2], neededZForWidth, neededZForHeight)
    );
    persp.lookAt(camCfg.lookAt[0], camCfg.lookAt[1], camCfg.lookAt[2]);
    persp.updateProjectionMatrix();
  }, [getThree, width, height, camCfg]);

  return null;
}

/**
 * Interactive 360° Drag-to-Inspect 3D Flagship Android Phone + Volumetric Hologram Stage.
 * Renders only while in viewport & active tab (frameloop="demand" when off-screen).
 */
export function HolographicPhone3D({
  apps,
  activeApp,
  orbitApps,
  isVisible,
  hasEntered,
  onSelectAppById,
  onDragChange,
}: HolographicPhone3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const stageContainerRef = useRef<HTMLDivElement>(null);
  const [webglAvailable, setWebglAvailable] = useState(() => supportsWebGL());
  const [shouldMountCanvas, setShouldMountCanvas] = useState(false);
  const [isLowEnd, setIsLowEnd] = useState(() =>
    typeof window !== "undefined"
      ? window.innerWidth < 640 || (navigator.hardwareConcurrency ?? 8) <= 4
      : false
  );
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [isDraggingUI, setIsDraggingUI] = useState(false);
  const [isShowingBack, setIsShowingBack] = useState(false);

  const phoneCfg = HOLOGRAPHIC_PHONE_3D_CONFIG.phone;
  const motionCfg = HOLOGRAPHIC_PHONE_3D_CONFIG.motion;
  const camCfg = HOLOGRAPHIC_PHONE_3D_CONFIG.camera;

  const dragStateRef = useRef<DragOrbitState>({
    isDragging: false,
    targetRotY: phoneCfg.defaultRotY,
    targetRotX: phoneCfg.defaultRotX,
    currentRotY: phoneCfg.defaultRotY,
    currentRotX: phoneCfg.defaultRotX,
    flipOffsetY: 0,
    lastInteractionMs: 0,
  });

  const dragOriginRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startRotY: number;
    startRotX: number;
    captured: boolean;
  } | null>(null);

  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const iconHoveredRef = useRef<boolean>(false);
  const switchPulseRef = useRef<number>(0);
  const entranceRef = useRef<PhoneEntranceState>({
    raw: 0,
    podium: 0,
    phone: 0,
    ring: 0,
    icons: 0,
  });

  // Pre-warm WebGL canvas quietly ~450px before scrolling into #app-showcase (never blocks initial Hero load)
  useEffect(() => {
    const el = stageContainerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldMountCanvas(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMountCanvas(true);
          obs.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    const onResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const cores = navigator.hardwareConcurrency ?? 8;
        const low = window.innerWidth < 640 || cores <= 4;
        setIsLowEnd((prev) => (prev === low ? prev : low));
      });
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    const onVis = () => setIsTabHidden(document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const triggerSwitchPulse = useCallback(() => {
    switchPulseRef.current = 1.0;
  }, []);

  // Reset to front face cleanly when the user selects a new app from the dock or arrows
  useEffect(() => {
    if (dragStateRef.current.flipOffsetY !== 0) {
      dragStateRef.current.flipOffsetY = 0;
      dragStateRef.current.targetRotY = phoneCfg.defaultRotY;
      dragStateRef.current.targetRotX = phoneCfg.defaultRotX;
    }
  }, [activeApp.id, phoneCfg.defaultRotY, phoneCfg.defaultRotX]);

  const handleFlipToggle = () => {
    const nextBack = !isShowingBack;
    setIsShowingBack(nextBack);
    const offset = nextBack ? Math.PI : 0;
    dragStateRef.current.flipOffsetY = offset;
    dragStateRef.current.targetRotY = phoneCfg.defaultRotY + offset;
    dragStateRef.current.targetRotX = phoneCfg.defaultRotX;
    dragStateRef.current.lastInteractionMs = performance.now();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Let DOM buttons and hovered 3D floating app icons handle clicks without triggering drag capture
    if ((e.target as HTMLElement).closest("button")) return;
    if (iconHoveredRef.current) return;

    dragOriginRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startRotY: dragStateRef.current.currentRotY,
      startRotX: dragStateRef.current.currentRotX,
      captured: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
    pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);

    const origin = dragOriginRef.current;
    if (!origin) return;

    const dx = e.clientX - origin.startX;
    const dy = e.clientY - origin.startY;

    // Activate 360° drag only after moving past a 5px threshold so clicks on 3D icons always fire cleanly
    if (!origin.captured) {
      if (Math.hypot(dx, dy) < 5) return;
      origin.captured = true;
      e.currentTarget.setPointerCapture(origin.pointerId);
      dragStateRef.current.isDragging = true;
      setIsDraggingUI(true);
      onDragChange?.(true);
    }

    dragStateRef.current.targetRotY =
      origin.startRotY + dx * motionCfg.dragSensitivityX;
    dragStateRef.current.targetRotX = THREE.MathUtils.clamp(
      origin.startRotX + dy * motionCfg.dragSensitivityY,
      -motionCfg.maxPitchRad,
      motionCfg.maxPitchRad
    );
    dragStateRef.current.lastInteractionMs = performance.now();
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const origin = dragOriginRef.current;
    dragOriginRef.current = null;
    if (!origin || !origin.captured) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragStateRef.current.isDragging = false;
    dragStateRef.current.lastInteractionMs = performance.now();
    setIsDraggingUI(false);
    onDragChange?.(false);
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  const isActive = isVisible && !isTabHidden;

  return (
    <div ref={stageContainerRef} className="relative flex w-full max-w-[540px] flex-col items-center">
      {/* Interactive 360° 3D WebGL Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onPointerLeave={handlePointerLeave}
        aria-label={`Interactive 3D flagship Android phone showcasing ${activeApp.name}. Drag horizontally to rotate 360 degrees.`}
        className={`relative w-full h-[490px] sm:h-[600px] lg:h-[665px] touch-pan-y select-none ${
          isDraggingUI ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {!webglAvailable ? (
          <StaticAndroidFallback activeApp={activeApp} />
        ) : !shouldMountCanvas ? (
          <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
            <div className="h-[400px] w-[200px] rounded-[24px] bg-gradient-to-b from-amber-200/30 via-white/75 to-orange-200/25 dark:from-[#161926] dark:via-[#11131d] dark:to-[#161926] border border-[#D4A24C]/25 dark:border-white/10" />
          </div>
        ) : (
          <PhoneWebGLErrorBoundary
            fallback={<StaticAndroidFallback activeApp={activeApp} />}
          >
            <Canvas
              frameloop={isActive ? "always" : "demand"}
              dpr={isLowEnd ? [1, 1.5] : [camCfg.dpr[0], camCfg.dpr[1]]}
              camera={{
                position: [
                  camCfg.position[0],
                  camCfg.position[1],
                  camCfg.position[2],
                ],
                fov: camCfg.fov,
                near: camCfg.near,
                far: camCfg.far,
              }}
              gl={{
                alpha: true,
                antialias: true,
                stencil: false,
                depth: true,
                preserveDrawingBuffer: false,
                powerPreference: "high-performance",
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.04,
              }}
              onCreated={({ gl }) => {
                gl.domElement.addEventListener(
                  "webglcontextlost",
                  (event) => {
                    event.preventDefault();
                    setWebglAvailable(false);
                  },
                  false
                );
              }}
              style={{ background: "transparent" }}
            >
              <PhoneFrameloopWake isActive={isActive} />
              <PhoneCameraRig />
              <EntranceTimelineDriver
                hasEntered={hasEntered}
                entranceRef={entranceRef}
              />
              <Suspense fallback={null}>
                <HologramStage
                  apps={apps}
                  orbitApps={orbitApps}
                  onSelectAppById={(id) => {
                    iconHoveredRef.current = false;
                    setIsShowingBack(false);
                    onSelectAppById(id);
                  }}
                  switchPulseRef={switchPulseRef}
                  entranceRef={entranceRef}
                  iconHoveredRef={iconHoveredRef}
                  liteMode={isLowEnd}
                  reducedMotion={reducedMotion}
                  isDark={isDark}
                />
                <AndroidChassis
                  apps={apps}
                  activeAppId={activeApp.id}
                  dragStateRef={dragStateRef}
                  pointerRef={pointerRef}
                  entranceRef={entranceRef}
                  onSwitchPulse={triggerSwitchPulse}
                  reducedMotion={reducedMotion}
                  liteMode={isLowEnd}
                />
              </Suspense>
            </Canvas>
          </PhoneWebGLErrorBoundary>
        )}
      </div>

      {/* Subtle Interactive 360° Hint + One-Click Flip Front/Back Hardware Control */}
      <div
        className={`-mt-3 relative z-20 inline-flex items-center gap-2 rounded-full border border-[#D4A24C]/35 bg-[#FBFAF8]/96 dark:border-white/[0.12] dark:bg-[#131622]/95 px-3 py-1 text-[11px] font-semibold text-[#5C5147] dark:text-zinc-300 shadow-[0_8px_20px_-8px_rgba(20,17,13,0.16)] transition-[opacity,transform] duration-500 ease-out ${
          hasEntered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        <span className="inline-flex items-center gap-1.5">
          <Rotate3d className="h-3.5 w-3.5 text-[#F77F00]" aria-hidden="true" />
          <span>Drag to rotate 360°</span>
        </span>
        <span className="h-3 w-px bg-[#D4A24C]/35 dark:bg-white/15" aria-hidden="true" />
        <button
          type="button"
          onClick={handleFlipToggle}
          className="inline-flex items-center gap-1 text-[#C86400] dark:text-[#ff8533] hover:text-[#F77F00] dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00] rounded-full px-1"
        >
          <RefreshCw className="h-3 w-3" aria-hidden="true" />
          <span>{isShowingBack ? "Show Screen" : "Inspect Back"}</span>
        </button>
      </div>
    </div>
  );
}
