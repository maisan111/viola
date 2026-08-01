

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export default function LoadingScreen({
  isLoading = true,
  minDuration = 2500, // ← Minimum time (ms) the loader stays visible
}) {
  const containerRef = useRef(null);
  const startTime = useRef(Date.now());
  const [canExit, setCanExit] = useState(false);
  const [internalVisible, setInternalVisible] = useState(true);

  // Respect user's motion preferences (accessibility)
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ─────────────────────────────────────────────
     MINIMUM DURATION TIMER
     ───────────────────────────────────────────── */
  useEffect(() => {
    const elapsed = Date.now() - startTime.current;
    const remaining = Math.max(0, minDuration - elapsed);

    if (!isLoading) {
      // If loading finished, wait for minDuration before allowing exit
      const timer = setTimeout(() => setCanExit(true), remaining);
      return () => clearTimeout(timer);
    } else {
      // Reset when loading starts again
      startTime.current = Date.now();
      setCanExit(false);
      setInternalVisible(true);
    }
  }, [isLoading, minDuration]);

  // Actually hide the component only when both conditions are met
  useEffect(() => {
    if (canExit && !isLoading) {
      // Give the exit animation time to play before fully unmounting
      const timer = setTimeout(() => setInternalVisible(false), 900);
      return () => clearTimeout(timer);
    }
  }, [canExit, isLoading]);

  /* ─────────────────────────────────────────────
     MOUSE PARALLAX — subtle cinematic depth
     ───────────────────────────────────────────── */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothMouseX = useSpring(mouseX, { damping: 30, stiffness: 100 });
  const smoothMouseY = useSpring(mouseY, { damping: 30, stiffness: 100 });

  const bgX = useTransform(
    smoothMouseX,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [18, -18],
  );
  const bgY = useTransform(
    smoothMouseY,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [18, -18],
  );

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  if (!internalVisible) return null;

  return (
    <AnimatePresence mode="wait">
      {(isLoading || !canExit) && (
        <motion.div
          ref={containerRef}
          role="status"
          aria-busy="true"
          aria-label="Loading, please wait"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -20,
            transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          dir="auto"
        >
          {/* ═══════════════════════════════════════════
              LAYER 1 — BASE IMAGE (Violin / Instrument)
              ═══════════════════════════════════════════ */}
          <motion.div
            className="absolute inset-0 scale-110 will-change-transform"
            style={{ x: bgX, y: bgY }}
          >
            {/* Background image — replace with your own asset */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('https://images.pexels.com/photos/11970796/pexels-photo-11970796.jpeg?auto=compress&cs=tinysrgb&w=2400')`,
              }}
            />
            {/* Cinematic darkening stack */}
            <div className="absolute inset-0 bg-[#19152E]/60" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#19152E]/70 via-transparent to-[#19152E]/85" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#19152E]/50 via-transparent to-[#19152E]/50" />
          </motion.div>

          {/* ═══════════════════════════════════════════
              LAYER 2 — GRADIENT OVERLAY & ATMOSPHERE
              ═══════════════════════════════════════════ */}
          {/* Rich colour-overlay for harmony */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#19152E]/50 via-[#2a2344]/30 to-[#19152E]/60 mix-blend-overlay" />

          {/* Cinematic vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#19152E_78%)] pointer-events-none" />

          {/* Subtle film-grain texture */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Ambient glow orbs — breathing light */}
          <motion.div
            animate={{
              scale: [1, 1.25, 1],
              opacity: [0.04, 0.1, 0.04],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full bg-[#ECE5D5] blur-[140px] pointer-events-none"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.03, 0.07, 0.03],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
            className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-[#ECE5D5] blur-[120px] pointer-events-none"
          />

          {/* ═══════════════════════════════════════════
              LAYER 3 — LOGO WITH GLASSMORPHISM
              ═══════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 flex flex-col items-center justify-center px-4 sm:px-6"
          >
            {/* Glassmorphism card */}
            <div className="relative p-10 sm:p-14 md:p-18 lg:p-20  ">
              {/* Floating logo */}
              <motion.div
                animate={prefersReducedMotion ? {} : { y: [0, -8, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative flex flex-col items-center"
              >
                <motion.img
                  src="images/viola.png"
                  alt="Viola Martini Logo"
                  className="w-[500px] sm:w-[500px] md:w-[570px]  xl:w-[800px] h-auto object-contain drop-shadow-[0_0_50px_rgba(236,229,213,0.2)] brightness-0 invert"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 1.2,
                    delay: 0.3,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />
              </motion.div>

              {/* Elegant loading indicator */}
              <div className="relative mt-8 sm:mt-10 md:mt-12 flex flex-col items-center gap-4">
                {/* Shimmer bar */}
                <div className="relative w-32 sm:w-40 md:w-48 h-[2px] bg-[#ECE5D5]/15 rounded-full overflow-hidden">
                  <motion.div
                    className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[#ECE5D5]/90 to-transparent"
                    initial={{ x: "-150%" }}
                    animate={{ x: "350%" }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                  />
                </div>

        
              </div>
              
            </div>
            
          </motion.div>


       
        </motion.div>
      )}
    </AnimatePresence>
  );
}
