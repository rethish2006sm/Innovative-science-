import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useLocation } from "react-router-dom";
import youtubeLogo from "../assets/youtubelogo.webp";

const Quickresponse = () => {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const buttonRef = useRef(null);

  const [isHovered, setIsHovered] = useState(false);
  const [showPeekBadge, setShowPeekBadge] = useState(false);

  // Warm the button asset before the floating animation begins. The browser
  // keeps this decoded image in cache, preventing a visible pop-in on first render.
  useEffect(() => {
    const preload = new Image();
    preload.decoding = "async";
    preload.fetchPriority = "high";
    preload.src = youtubeLogo;
  }, []);

  // Magnetic cursor tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 260, damping: 18, mass: 0.5 };
  const magneticX = useSpring(mouseX, springConfig);
  const magneticY = useSpring(mouseY, springConfig);

  // Brief auto-peek label on mobile/tablet load (since component is lg:hidden)
  useEffect(() => {
    if (location.pathname !== "/" || reduceMotion) return;

    const showTimer = setTimeout(() => setShowPeekBadge(true), 1400);
    const hideTimer = setTimeout(() => setShowPeekBadge(false), 4800);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [location.pathname, reduceMotion]);

  if (location.pathname !== "/") return null;

  const handleMouseMove = (e) => {
    if (reduceMotion || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) * 0.35);
    mouseY.set((e.clientY - centerY) * 0.35);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const isLabelVisible = isHovered || showPeekBadge;

  return (
    <div className="fixed bottom-[calc(20px+env(safe-area-inset-bottom,0px))] right-5 z-[140] flex items-center gap-3 sm:bottom-7 sm:right-7">
      {/* Glassmorphic Floating Pill Label */}
      <AnimatePresence>
        {isLabelVisible && !reduceMotion && (
          <motion.div
            initial={{ opacity: 0, x: 14, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            className="pointer-events-none select-none rounded-full border border-white/40 bg-neutral-950/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white shadow-[0_8px_25px_rgba(0,0,0,0.35)] backdrop-blur-md"
          >
            <span className="bg-gradient-to-r from-white via-rose-100 to-amber-200 bg-clip-text text-transparent">
              Watch on YouTube
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Button Wrapper */}
      <motion.div
        initial={reduceMotion ? false : { scale: 0, y: 36, rotate: -25 }}
        animate={
          reduceMotion
            ? { scale: 1, y: 0, rotate: 0 }
            : {
                scale: 1,
                rotate: 0,
                y: [0, -5, 0], // Continuous zero-gravity levitation
              }
        }
        transition={{
          scale: { type: "spring", stiffness: 320, damping: 20, delay: 0.15 },
          rotate: { type: "spring", stiffness: 260, damping: 18, delay: 0.15 },
          y: {
            duration: 3.4,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="relative grid place-items-center"
      >
        {/* 1. Ambient Rotating Neon Aura */}
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            animate={{
              rotate: 360,
              scale: isHovered ? [1.18, 1.28, 1.18] : [1.05, 1.15, 1.05],
            }}
            transition={{
              rotate: { duration: 6, repeat: Infinity, ease: "linear" },
              scale: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
            }}
            className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-tr from-red-600 via-pink-500 to-amber-400 opacity-70 blur-md"
          />
        )}

        {/* 2. Dual Radar / Sonar Pulse Waves */}
        {!reduceMotion &&
          [0, 1.4].map((delay) => (
            <motion.span
              key={delay}
              aria-hidden="true"
              initial={{ scale: 1, opacity: 0.65 }}
              animate={{ scale: 1.75, opacity: 0 }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                delay,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-rose-400/70"
            />
          ))}

        {/* 3. Interactive Magnetic Action Button */}
        <motion.a
          ref={buttonRef}
          href="https://www.youtube.com/@rethishsir"
          target="_blank"
          rel="noreferrer"
          style={reduceMotion ? undefined : { x: magneticX, y: magneticY }}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          whileHover={reduceMotion ? undefined : { scale: 1.1 }}
          whileTap={reduceMotion ? undefined : { scale: 0.88, rotate: -6 }}
          transition={{ type: "spring", stiffness: 420, damping: 17 }}
          className="group relative grid h-14 w-14 place-items-center rounded-full border-[2.5px] border-white/90 bg-gradient-to-br from-red-600 via-rose-500 to-amber-500 shadow-[0_12px_32px_-4px_rgba(239,68,68,0.75),0_0_24px_rgba(236,72,153,0.45)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-300/80 sm:h-16 sm:w-16"
          aria-label="Open YouTube"
          title="Open YouTube"
        >
          {/* Inner Clipped Layer for Glass Rim & Specular Shine */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
          >
            {/* Top 3D Glass Bevel Highlight */}
            <span className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/45" />
            <span className="absolute -top-1/2 left-1/2 h-full w-[130%] -translate-x-1/2 rounded-full bg-gradient-to-b from-white/35 to-transparent" />

            {/* Periodic Diagonal Light Sweep */}
            {!reduceMotion && (
              <motion.span
                initial={{ x: "-140%" }}
                animate={{ x: "220%" }}
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  repeatDelay: 3.2,
                  ease: "easeInOut",
                }}
                className="absolute inset-y-0 w-1/2 -skew-x-25 bg-gradient-to-r from-transparent via-white/55 to-transparent"
              />
            )}
          </span>

          {/* YouTube Logo with Micro-Tilt & Depth Shadow */}
          <motion.img
            src={youtubeLogo}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            animate={
              isHovered && !reduceMotion
                ? { scale: 1.12, rotate: [0, -8, 6, 0] }
                : { scale: 1, rotate: 0 }
            }
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative z-10 h-8 w-8 object-contain drop-shadow-[0_3px_6px_rgba(0,0,0,0.35)] sm:h-9 sm:w-9"
          />

          {/* Live / Active Status Beacon */}
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -top-0.5 z-20 flex h-3.5 w-3.5 items-center justify-center"
          >
            {!reduceMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-80" />
            )}
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-white bg-amber-300 shadow-sm" />
          </span>
        </motion.a>
      </motion.div>
    </div>
  );
};

export default Quickresponse;
