"use client";

import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import * as THREE from "three";
import { APP_ORBIT_CONFIG } from "@/config/appOrbit";
import { apps, ECOSYSTEM_SECTION_COPY } from "@/data/apps";
import { useOrbitSimulation } from "@/hooks/useOrbitSimulation";
import { useTheme } from "@/components/theme/ThemeProvider";
import { GlassPanel } from "./app-orbit/GlassPanel";
import { Q9Logo } from "./app-orbit/Q9Logo";
import { Podium } from "./app-orbit/Podium";
import { OrbitRing } from "./app-orbit/OrbitRing";
import { AppIconsGroup } from "./app-orbit/AppIcon";
import { Particles } from "./app-orbit/Particles";
import { SceneLighting } from "./app-orbit/SceneLighting";
import { AppOrbitFallback } from "./app-orbit/AppOrbitFallback";

export interface AppOrbitProps {
  /** Whether /public/logo/q9.svg is available on disk */
  hasLogoSvg?: boolean;
}

const EASE_OUT_WORD = [0.22, 1, 0.36, 1] as const;

/**
 * Checks whether the current browser can allocate a WebGL context safely.
 */
function supportsWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    const ctx =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(ctx);
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component<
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

interface CameraRigProps {
  pointerRef: React.RefObject<{ x: number; y: number }>;
  scrollProgressRef: React.RefObject<number>;
  hoveredAppId: string | null;
  hoveredWorldPosRef: React.RefObject<THREE.Vector3 | null>;
  isMobile: boolean;
}

/**
 * Adjusts camera FOV/distance responsively for 1440px and 390px viewports,
 * drives spring-damped mouse parallax (desktop only), subtle scroll-linked dolly/yaw,
 * and gentle camera nudge toward the hovered app icon.
 */
function CameraRig({
  pointerRef,
  scrollProgressRef,
  hoveredAppId,
  hoveredWorldPosRef,
  isMobile,
}: CameraRigProps) {
  const getThree = useThree((s) => s.get);
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);

  const [lx, ly, lz] = APP_ORBIT_CONFIG.camera.lookAt;
  const [px, py, baseZ] = APP_ORBIT_CONFIG.camera.position;

  const baseZRef = useRef<number>(baseZ);
  const curLookAtRef = useRef(new THREE.Vector3(lx, ly, lz));
  const targetLookAtRef = useRef(new THREE.Vector3(lx, ly, lz));
  const hoveredIdRef = useRef<string | null>(hoveredAppId);

  useEffect(() => {
    hoveredIdRef.current = hoveredAppId;
  }, [hoveredAppId]);

  useEffect(() => {
    const { camera } = getThree();
    const persp = camera as THREE.PerspectiveCamera;
    const aspect = width / Math.max(1, height);
    const isNarrow = width < 640;

    const targetFov = isNarrow
      ? APP_ORBIT_CONFIG.camera.mobileFov
      : APP_ORBIT_CONFIG.camera.fov;
    persp.fov = targetFov;

    const vFovRad = THREE.MathUtils.degToRad(targetFov);
    const hHalfTan = Math.tan(vFovRad / 2) * aspect;
    const fitHalfWidth = isNarrow
      ? APP_ORBIT_CONFIG.camera.minFitHalfWidthMobile
      : APP_ORBIT_CONFIG.camera.minFitHalfWidth;
    const neededZ =
      hHalfTan > 0 ? fitHalfWidth / hHalfTan : baseZ;

    baseZRef.current = Math.max(baseZ, neededZ);
    persp.position.set(px, py, baseZRef.current);
    persp.lookAt(lx, ly, lz);
    persp.updateProjectionMatrix();
  }, [getThree, width, height, px, py, baseZ, lx, ly, lz]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const cam = state.camera;
    const damping = APP_ORBIT_CONFIG.motion.parallaxDamping;
    const maxOffset = isMobile ? 0 : APP_ORBIT_CONFIG.motion.parallaxMaxOffset;

    const ptr = pointerRef.current;
    // Scroll progress normalized around viewport center (-1..1)
    const scrollCentered = (scrollProgressRef.current - 0.5) * 2;
    const scrollDolly = isMobile
      ? 0
      : scrollCentered * APP_ORBIT_CONFIG.camera.scrollDollyMax;
    const scrollShiftX = isMobile
      ? 0
      : scrollCentered * APP_ORBIT_CONFIG.camera.scrollYawMax * 2.2;

    let nudgeX = 0;
    let nudgeY = 0;
    let nudgeZ = 0;

    if (!isMobile && hoveredIdRef.current && hoveredWorldPosRef.current) {
      const hPos = hoveredWorldPosRef.current;
      const f = APP_ORBIT_CONFIG.camera.hoverNudgeFactor;
      nudgeX = hPos.x * f;
      nudgeY = (hPos.y - ly) * f * 0.7;
      nudgeZ = -0.22;
      targetLookAtRef.current.set(
        lx + hPos.x * 0.08,
        ly + (hPos.y - ly) * 0.06,
        lz
      );
    } else {
      targetLookAtRef.current.set(lx, ly, lz);
    }

    const desiredX = px + ptr.x * maxOffset + scrollShiftX + nudgeX;
    const desiredY = py + ptr.y * maxOffset * 0.65 + nudgeY;
    const desiredZ = baseZRef.current + scrollDolly + nudgeZ;

    cam.position.x = THREE.MathUtils.damp(cam.position.x, desiredX, damping, dt);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, desiredY, damping, dt);
    cam.position.z = THREE.MathUtils.damp(cam.position.z, desiredZ, damping, dt);

    curLookAtRef.current.x = THREE.MathUtils.damp(
      curLookAtRef.current.x,
      targetLookAtRef.current.x,
      damping,
      dt
    );
    curLookAtRef.current.y = THREE.MathUtils.damp(
      curLookAtRef.current.y,
      targetLookAtRef.current.y,
      damping,
      dt
    );
    curLookAtRef.current.z = THREE.MathUtils.damp(
      curLookAtRef.current.z,
      targetLookAtRef.current.z,
      damping,
      dt
    );

    cam.lookAt(curLookAtRef.current);
  });

  return null;
}

interface AppOrbitSceneProps {
  hasLogoSvg: boolean;
  isDark: boolean;
  isMobile: boolean;
  liteMode: boolean;
  isPaused: boolean;
  hasEntered: boolean;
  skipEntrance: boolean;
  pointerRef: React.RefObject<{ x: number; y: number }>;
  scrollProgressRef: React.RefObject<number>;
  tooltipPortalRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Inner R3F scene coordinating orbit simulation, entrance choreography,
 * hover pause/nudge, particles, glass centerpiece, podium, and icons.
 */
function AppOrbitScene({
  hasLogoSvg,
  isDark,
  isMobile,
  liteMode,
  isPaused,
  hasEntered,
  skipEntrance,
  pointerRef,
  scrollProgressRef,
  tooltipPortalRef,
}: AppOrbitSceneProps) {
  const [hoveredAppId, setHoveredAppId] = useState<string | null>(null);
  const hoveredWorldPosRef = useRef<THREE.Vector3 | null>(null);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    if (!isPaused) invalidate();
  }, [isPaused, invalidate]);

  const { simRef, entranceRef } = useOrbitSimulation({
    isHoverPaused: hoveredAppId !== null,
    frozen: isPaused,
    hasEntered,
    skipEntrance,
  });

  const handleHoverApp = (id: string | null) => {
    setHoveredAppId(id);
    if (!id) {
      hoveredWorldPosRef.current = null;
    }
  };

  return (
    <>
      <CameraRig
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        hoveredAppId={hoveredAppId}
        hoveredWorldPosRef={hoveredWorldPosRef}
        isMobile={isMobile}
      />
      <Suspense fallback={null}>
        <SceneLighting liteMode={liteMode} isDark={isDark} />
        <Podium entranceRef={entranceRef} isDark={isDark} />
        <GlassPanel liteMode={liteMode} entranceRef={entranceRef} isDark={isDark}>
          <Q9Logo hasLogoSvg={hasLogoSvg} isDark={isDark} />
        </GlassPanel>
        <Particles liteMode={liteMode} isDark={isDark} />
        <OrbitRing simRef={simRef} entranceRef={entranceRef} isDark={isDark} />
        <AppIconsGroup
          apps={apps}
          simRef={simRef}
          entranceRef={entranceRef}
          hoveredAppId={hoveredAppId}
          onHoverApp={handleHoverApp}
          hoveredWorldPosRef={hoveredWorldPosRef}
          tooltipPortalRef={tooltipPortalRef}
          isMobile={isMobile}
          isDark={isDark}
        />
      </Suspense>
    </>
  );
}

/**
 * Published App Ecosystem section (Full procedural 3D WebGL stage with
 * refractive glass panel, Q9 mark, brushed gold podium, tilted metallic orbits,
 * golden dust particles, hover tooltips, parallax, entrance, lite mode & fallback).
 */
export function AppOrbit({ hasLogoSvg = false }: AppOrbitProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const scrollProgressRef = useRef<number>(0.5);

  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );
  const [isLowEnd, setIsLowEnd] = useState(() =>
    typeof window !== "undefined"
      ? window.innerWidth < 640 || (navigator.hardwareConcurrency ?? 8) <= 4
      : false
  );
  const [webglAvailable, setWebglAvailable] = useState(() => supportsWebGL());
  const [shouldMountCanvas, setShouldMountCanvas] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const isInViewRef = useRef(false);

  const colors = APP_ORBIT_CONFIG.colors;
  const cam = APP_ORBIT_CONFIG.camera;
  const headingWords = useMemo(
    () => ECOSYSTEM_SECTION_COPY.title.split(" "),
    []
  );

  // Sync responsive & hardware capability checks on resize (rAF-throttled)
  useEffect(() => {
    let rafId = 0;
    const checkCapabilities = () => {
      rafId = 0;
      const narrow = window.innerWidth < 640;
      setIsMobile((prev) => (prev === narrow ? prev : narrow));
      const cores = navigator.hardwareConcurrency ?? 8;
      const low = narrow || cores <= 4;
      setIsLowEnd((prev) => (prev === low ? prev : low));
    };

    const onResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(checkCapabilities);
    };

    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Pause rendering when browser tab is hidden
  useEffect(() => {
    const handleVisibility = () => setIsTabHidden(document.hidden);
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Staggered Canvas mount + scroll-triggered entrance & tight off-screen frameloop pause
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => setShouldMountCanvas(true));
    const el = sectionRef.current;

    if (!el || typeof IntersectionObserver === "undefined") {
      const fallbackRaf = window.requestAnimationFrame(() => {
        setHasEntered(true);
        setIsInView(true);
      });
      return () => {
        window.cancelAnimationFrame(rafId);
        window.cancelAnimationFrame(fallbackRaf);
      };
    }

    const activeObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInViewRef.current = entry.isIntersecting;
        setIsInView(entry.isIntersecting);
        if (
          entry.isIntersecting &&
          (entry.intersectionRatio >= 0.14 || entry.intersectionRect.height >= 80)
        ) {
          setHasEntered(true);
        }
      },
      { threshold: [0.02, 0.14], rootMargin: "0px" }
    );

    activeObserver.observe(el);
    return () => {
      window.cancelAnimationFrame(rafId);
      activeObserver.disconnect();
    };
  }, []);

  // rAF-throttled scroll-linked camera dolly progress tracker (zero work when off-screen)
  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = (vh - rect.top) / (vh + rect.height);
      scrollProgressRef.current = THREE.MathUtils.clamp(progress, 0, 1);
    };

    const onScroll = () => {
      if (!isInViewRef.current || rafId) return;
      rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const reducedMotion = Boolean(prefersReducedMotion);
  const liteMode = isLowEnd;
  const isActive = isInView && !isTabHidden;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
    pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
  };

  const handleMouseLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  return (
    <section
      ref={sectionRef}
      id="app-ecosystem"
      aria-label={ECOSYSTEM_SECTION_COPY.title}
      className="relative z-10 scroll-mt-24 overflow-hidden border-t border-[#14110D]/[0.07] dark:border-white/[0.06] bg-[#FBFAF8] dark:bg-[#090a0f] py-9 sm:py-13 lg:py-16 transition-colors duration-300"
    >
      {/* Seamless soft radial warm-white / amber-orange studio glow behind the stage (Light Mode) */}
      <div
        aria-hidden="true"
        className="dark:hidden pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 54% at 50% 58%, rgba(255, 184, 96, 0.22) 0%, rgba(255, 159, 28, 0.09) 38%, rgba(251, 250, 248, 0) 74%)",
        }}
      />
      {/* Architectural cool-slate & subtle brand-orange studio glow (Dark Mode) */}
      <div
        aria-hidden="true"
        className="hidden dark:block pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 46% at 50% 56%, rgba(30, 41, 68, 0.32) 0%, rgba(255, 106, 0, 0.045) 44%, rgba(9, 10, 15, 0) 74%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FBFAF8] dark:from-[#090a0f] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FBFAF8] dark:from-[#090a0f] to-transparent"
      />

      {/* Section Header with Framer Motion scroll-in reveal */}
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={
            hasEntered
              ? { opacity: 1, y: 0 }
              : reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12 }
          }
          transition={{ duration: 0.4, ease: EASE_OUT_WORD }}
          className="mb-2.5 inline-flex items-center gap-2"
        >
          <span
            className="h-[2px] w-5 rounded-full"
            style={{ backgroundColor: colors.orangePrimary }}
          />
          <span
            className="text-xs font-bold uppercase tracking-[0.18em]"
            style={{ color: colors.orangePrimary }}
          >
            {APP_ORBIT_CONFIG.typography.eyebrow}
          </span>
        </motion.div>

        <h2
          className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.12] text-[#14110D] dark:text-[#FBFAF8]"
          style={{
            fontFamily: "var(--font-sora), var(--font-dm-sans), sans-serif",
          }}
        >
          {reducedMotion ? (
            ECOSYSTEM_SECTION_COPY.title
          ) : (
            headingWords.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
              >
                <motion.span
                  className="inline-block"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={hasEntered ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.07,
                    ease: EASE_OUT_WORD,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))
          )}
        </h2>

        {reducedMotion ? (
          <p
            className="mt-3 mx-auto max-w-2xl text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#5C5147] dark:text-zinc-400"
            style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
          >
            {ECOSYSTEM_SECTION_COPY.subtitle}
          </p>
        ) : (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.45, delay: 0.25, ease: EASE_OUT_WORD }}
            className="mt-3 mx-auto max-w-2xl text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#5C5147] dark:text-zinc-400"
            style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
          >
            {ECOSYSTEM_SECTION_COPY.subtitle}
          </motion.p>
        )}
      </div>

      {/* Full-bleed 3D WebGL Stage (with scroll-in entrance, WebGL ErrorBoundary & 2D fallback) */}
      <motion.div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
        animate={
          hasEntered
            ? { opacity: 1, y: 0, scale: 1 }
            : reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 24, scale: 0.96 }
        }
        transition={{
          duration: reducedMotion ? 0.25 : 0.56,
          delay: reducedMotion ? 0 : 0.14,
          ease: EASE_OUT_WORD,
        }}
        className="relative z-10 mx-auto mt-1 sm:mt-3 w-full h-[395px] sm:h-[480px] lg:h-[540px] touch-pan-y overflow-visible"
      >
        {!webglAvailable ? (
          <AppOrbitFallback apps={apps} isDark={isDark} />
        ) : !shouldMountCanvas ? (
          <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
            <div className="h-52 w-52 rounded-[34px] bg-gradient-to-br from-amber-200/30 via-white/70 to-orange-200/25 dark:from-[#161926] dark:via-[#11131d] dark:to-[#161926] border border-[#D4A24C]/25 dark:border-white/10" />
          </div>
        ) : (
          <WebGLErrorBoundary fallback={<AppOrbitFallback apps={apps} isDark={isDark} />}>
            <Canvas
              frameloop={isActive ? "always" : "demand"}
              dpr={isMobile ? [1, 1.5] : [cam.dpr[0], cam.dpr[1]]}
              camera={{
                position: [cam.position[0], cam.position[1], cam.position[2]],
                fov: cam.fov,
                near: cam.near,
                far: cam.far,
              }}
              gl={{
                alpha: true,
                antialias: true,
                stencil: false,
                depth: true,
                preserveDrawingBuffer: false,
                powerPreference: "high-performance",
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.02,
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
              <AppOrbitScene
                hasLogoSvg={hasLogoSvg}
                isDark={isDark}
                isMobile={isMobile}
                liteMode={liteMode}
                isPaused={!isActive}
                hasEntered={hasEntered}
                skipEntrance={reducedMotion}
                pointerRef={pointerRef}
                scrollProgressRef={scrollProgressRef}
                tooltipPortalRef={stageRef}
              />
            </Canvas>
          </WebGLErrorBoundary>
        )}
      </motion.div>

      {/* Accessible keyboard-focusable & screen-reader list of all 8 published apps */}
      <nav
        aria-label="Published Q9 Technologies applications on Google Play"
        className="sr-only focus-within:not-sr-only focus-within:relative focus-within:z-20 focus-within:mx-auto focus-within:mt-4 focus-within:flex focus-within:max-w-4xl focus-within:flex-wrap focus-within:justify-center focus-within:gap-2 focus-within:px-4"
      >
        {apps.map((app) => (
          <a
            key={app.id}
            href={app.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${app.name} — ${app.tagline}. Rated ${app.rating} stars with ${app.installs}. Opens Google Play in a new tab.`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A24C]/40 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#14110D] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00]"
          >
            <span>{app.name}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#F77F00]" />
          </a>
        ))}
      </nav>
    </section>
  );
}
