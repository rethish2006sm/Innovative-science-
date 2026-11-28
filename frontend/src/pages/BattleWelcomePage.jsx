import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Atom,
  Flame,
  Shield,
  Sparkles,
  Swords,
  Trophy,
  Zap,
} from "lucide-react";
import BattleModeHome from "./BattleModeHome";

/**
 * Interactive 3D Starfield, Energy Sparks & Hyper-Warp Canvas
 * Responds to mouse/touch movement, tap shockwaves, and accelerates into warp-speed on arena entry.
 */
const ArenaParticleCanvas = ({ isLaunching, burstSignal, pointerRef }) => {
  const canvasRef = useRef(null);
  const launchRef = useRef(isLaunching);
  const burstRef = useRef(burstSignal);

  useEffect(() => {
    launchRef.current = isLaunching;
  }, [isLaunching]);

  useEffect(() => {
    burstRef.current = burstSignal;
  }, [burstSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let width = 0;
    let height = 0;
    let lastBurst = burstRef.current;

    const colors = [
      "rgba(249, 115, 22,", // Orange plasma
      "rgba(251, 191, 36,", // Solar gold
      "rgba(56, 189, 248,", // Quantum cyan
      "rgba(255, 255, 255,", // Core white
    ];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const particleCount = width < 640 ? 55 : width < 1024 ? 85 : 120;
    const particles = Array.from({ length: particleCount }, () => ({
      x: (Math.random() - 0.5) * width * 1.5,
      y: (Math.random() - 0.5) * height * 1.5,
      z: Math.random() * 1000 + 100,
      pz: 1000,
      size: Math.random() * 2.2 + 0.8,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
    }));

    let warpSpeed = 3.2;

    const render = () => {
      const launching = launchRef.current;
      const cx = width / 2;
      const cy = height / 2;

      // Smoothly ramp speed when launching into Battle Mode
      if (launching) {
        warpSpeed = Math.min(warpSpeed * 1.14 + 2.5, 95);
      } else {
        warpSpeed += (3.2 - warpSpeed) * 0.08;
      }

      // Apply radial blast to particles if user tapped screen
      if (burstRef.current !== lastBurst) {
        lastBurst = burstRef.current;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.vx += (Math.random() - 0.5) * 14;
          p.vy += (Math.random() - 0.5) * 14;
          p.z = Math.max(80, p.z - 120);
        }
      }

      // Trailing motion blur effect during hyper-warp
      ctx.fillStyle = launching
        ? "rgba(8, 6, 14, 0.28)"
        : "rgba(8, 6, 14, 0.45)";
      ctx.fillRect(0, 0, width, height);

      const projected = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.pz = p.z;
        p.z -= warpSpeed;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;

        if (p.z <= 12) {
          p.x = (Math.random() - 0.5) * width * 1.5;
          p.y = (Math.random() - 0.5) * height * 1.5;
          p.z = 1000;
          p.pz = 1000;
        }

        const fov = 340;
        const sx = (p.x / p.z) * fov + cx;
        const sy = (p.y / p.z) * fov + cy;
        const px = (p.x / p.pz) * fov + cx;
        const py = (p.y / p.pz) * fov + cy;

        const alpha = Math.min(1, (1000 - p.z) / 550);
        const radius = Math.max(0.5, ((1000 - p.z) / 1000) * p.size * 2.4);

        // Draw hyper-streak line
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = `${p.color} ${launching ? Math.min(1, alpha * 1.3) : alpha * 0.7})`;
        ctx.lineWidth = launching ? radius * 1.5 : radius;
        ctx.lineCap = "round";
        ctx.stroke();

        // Draw glowing core dot
        ctx.beginPath();
        ctx.arc(sx, sy, radius * 0.85, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${alpha})`;
        ctx.fill();

        if (!launching && sx > 0 && sx < width && sy > 0 && sy < height) {
          projected.push({ sx, sy, alpha, color: p.color });
        }
      }

      // Interactive neural/quantum constellation web around pointer/touch
      const ptr = pointerRef.current;
      if (!launching && ptr && ptr.active) {
        for (let i = 0; i < projected.length; i++) {
          const pt = projected[i];
          const dx = pt.sx - ptr.x;
          const dy = pt.sy - ptr.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(ptr.x, ptr.y);
            ctx.lineTo(pt.sx, pt.sy);
            ctx.strokeStyle = `rgba(251, 191, 36, ${(1 - dist / 150) * 0.45})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, [pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};

const BATTLE_WELCOME_SEEN_KEY = "innovative-science-battle-welcome-seen";

const getBattleWelcomeSeen = () => {
  try {
    const seen = window.sessionStorage.getItem(BATTLE_WELCOME_SEEN_KEY) === "true";
    if (!seen) window.sessionStorage.setItem(BATTLE_WELCOME_SEEN_KEY, "true");
    return seen;
  } catch {
    return false;
  }
};

const BattleWelcomePage = () => {
  const [entered, setEntered] = useState(() => getBattleWelcomeSeen());
  const [isLaunching, setIsLaunching] = useState(false);
  const [ripples, setRipples] = useState([]);
  const [burstSignal, setBurstSignal] = useState(0);
  const [chargeCount, setChargeCount] = useState(0);
  const [autoPaused, setAutoPaused] = useState(false);

  const containerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const reduceMotion = useReducedMotion();

  // Smooth 3D perspective tilt values (works on desktop mouse & mobile/tablet drag)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 140, damping: 18 });
  const springY = useSpring(rawY, { stiffness: 140, damping: 18 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [11, -11]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-11, 11]);

  // Trigger the full-screen Battle Mode Breach & Hyper-Warp transition
  const triggerBattleLaunch = useCallback(() => {
    if (isLaunching || entered) return;
    setIsLaunching(true);
    setBurstSignal((prev) => prev + 1);

    const finishDelay = reduceMotion ? 300 : 1250;
    window.setTimeout(() => {
      setEntered(true);
    }, finishDelay);
  }, [isLaunching, entered, reduceMotion]);

  // Auto-enter timer (pauses if student is actively tapping/playing with the arena)
  useEffect(() => {
    if (autoPaused || isLaunching || entered) return;
    const timer = window.setTimeout(() => {
      triggerBattleLaunch();
    }, 6200);
    return () => window.clearTimeout(timer);
  }, [autoPaused, isLaunching, entered, triggerBattleLaunch]);

  // Pointer tracking for 3D tilt + quantum web
  const handlePointerMove = (e) => {
    if (!containerRef.current || reduceMotion) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerRef.current = { x, y, active: true };
    rawX.set(x / rect.width - 0.5);
    rawY.set(y / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    rawX.set(0);
    rawY.set(0);
  };

  // Interactive tap/click shockwave anywhere in the arena
  const handleArenaTap = (e) => {
    if (isLaunching || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev.slice(-5), { id, x, y }]);
    setBurstSignal((prev) => prev + 1);
    setChargeCount((prev) => Math.min(prev + 1, 99));

    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 950);
  };

  if (entered) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <BattleModeHome />
      </motion.div>
    );
  }

  return (
    <motion.main
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handleArenaTap}
      animate={
        isLaunching && !reduceMotion
          ? {
              x: [0, -10, 12, -8, 8, -4, 0],
              y: [0, 8, -10, 7, -6, 3, 0],
            }
          : { x: 0, y: 0 }
      }
      transition={{ duration: 0.65, ease: "easeInOut" }}
      className="relative grid min-h-screen w-full select-none place-items-center overflow-hidden bg-[#08060e] px-4 py-8 text-white sm:px-8 sm:py-12"
    >
      {/* 1. Deep Cosmic & Volcanic Plasma Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(249,115,22,0.28),transparent_42%),radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.14),transparent_35%),radial-gradient(circle_at_18%_82%,rgba(251,191,36,0.16),transparent_38%),linear-gradient(160deg,#08060e_0%,#140b18_52%,#090d1a_100%)]"
      />

      {/* 2. Perspective Cyber-Science Floor & Ceiling Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(251,146,60,0.22)_1px,transparent_1px),linear-gradient(to_bottom,rgba(251,146,60,0.22)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)] sm:[background-size:60px_60px]"
      />

      {/* 3. Interactive 3D Particle & Hyper-Warp Canvas */}
      <ArenaParticleCanvas
        isLaunching={isLaunching}
        burstSignal={burstSignal}
        pointerRef={pointerRef}
      />

      {/* 4. Interactive Tap/Click Plasma Shockwaves */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            aria-hidden="true"
            initial={{ opacity: 0.9, scale: 0.1 }}
            animate={{ opacity: 0, scale: 3.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            style={{ left: ripple.x - 60, top: ripple.y - 60 }}
            className="pointer-events-none absolute z-20 h-[120px] w-[120px] rounded-full border-2 border-amber-300/80 shadow-[0_0_30px_rgba(249,115,22,0.8),inset_0_0_20px_rgba(56,189,248,0.5)]"
          />
        ))}
      </AnimatePresence>

      {/* 5. Responsive Orbital Reactor Rings (Mobile -> Tablet -> Desktop) */}
      <motion.div
        aria-hidden="true"
        animate={
          isLaunching
            ? { scale: 2.8, opacity: 0, rotate: 180 }
            : reduceMotion
              ? undefined
              : { rotate: 360, scale: [0.96, 1.03, 0.96] }
        }
        transition={
          isLaunching
            ? { duration: 0.9, ease: "easeIn" }
            : {
                rotate: { duration: 24, repeat: Infinity, ease: "linear" },
                scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              }
        }
        className="pointer-events-none absolute h-[19rem] w-[19rem] rounded-full border border-orange-400/25 sm:h-[28rem] sm:w-[28rem] md:h-[36rem] md:w-[36rem]"
      >
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-orange-400 shadow-[0_0_16px_#fb923c]" />
        <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-sky-400 shadow-[0_0_16px_#38bdf8]" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={
          isLaunching
            ? { scale: 2.2, opacity: 0, rotate: -180 }
            : reduceMotion
              ? undefined
              : { rotate: -360 }
        }
        transition={
          isLaunching
            ? { duration: 0.85, ease: "easeIn" }
            : { duration: 15, repeat: Infinity, ease: "linear" }
        }
        className="pointer-events-none absolute h-[14.5rem] w-[14.5rem] rounded-full border-2 border-dashed border-amber-300/30 sm:h-[21rem] sm:w-[21rem] md:h-[27rem] md:w-[27rem]"
      />

      {/* 6. Main 3D Interactive HUD Stage */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : { rotateX, rotateY, transformPerspective: 1100 }
        }
        animate={
          isLaunching
            ? {
                scale: [1, 0.9, 1.35],
                opacity: [1, 1, 0],
                filter: ["blur(0px)", "blur(0px)", "blur(10px)"],
              }
            : { scale: 1, opacity: 1 }
        }
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center"
      >
        {/* Top Live Telemetry Pill */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-black/50 px-3.5 py-1.5 backdrop-blur-md sm:px-4"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[10px] font-black uppercase tracking-[0.26em] text-orange-300 sm:text-[11px] sm:tracking-[0.35em]">
            Innovative Science · Arena
          </span>
        </motion.div>

        {/* Central Levitating Plasma Reactor & Clashing Swords Core */}
        <motion.div
          initial={
            reduceMotion ? false : { scale: 0.6, opacity: 0, rotate: -15 }
          }
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 180,
            damping: 16,
            delay: 0.1,
          }}
          whileHover={reduceMotion ? undefined : { scale: 1.08 }}
          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
          className="group relative mt-6 grid h-24 w-24 cursor-pointer place-items-center sm:mt-8 sm:h-32 sm:w-32"
        >
          {/* Ambient Rotating Conic Halo */}
          <motion.div
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-2 rounded-[2.2rem] bg-[conic-gradient(from_0deg,transparent_0%,#f97316_35%,#fbbf24_50%,#38bdf8_75%,transparent_100%)] opacity-75 blur-md transition-opacity group-hover:opacity-100"
          />

          {/* Core Hex/Rounded Armor Frame */}
          <div className="relative grid h-full w-full place-items-center rounded-[1.85rem] border border-amber-200/50 bg-gradient-to-br from-[#2a150b] via-[#150e1d] to-[#0c1626] shadow-[0_0_70px_rgba(249,115,22,0.45)] sm:rounded-[2.2rem]">
            {/* Internal Energy Pulse */}
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : { scale: [0.85, 1.15, 0.85], opacity: [0.35, 0.75, 0.35] }
              }
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-3 rounded-2xl bg-radial from-orange-400/40 to-transparent blur-sm"
            />

            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, -5, 0], rotate: [-4, 4, -4] }
              }
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Swords
                className="h-11 w-11 text-orange-300 drop-shadow-[0_0_16px_rgba(251,146,60,0.9)] sm:h-14 sm:w-14"
                strokeWidth={1.8}
              />
            </motion.div>

            {/* Satellite Badges */}
            <motion.span
              animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-2.5 -top-2.5 grid h-8 w-8 place-items-center rounded-xl border border-amber-300/50 bg-[#23130b] text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.5)] sm:-right-3 sm:-top-3 sm:h-10 sm:w-10 sm:rounded-2xl"
            >
              <Zap className="h-4 w-4 sm:h-5 sm:w-5" />
            </motion.span>

            <motion.span
              animate={reduceMotion ? undefined : { y: [0, 4, 0] }}
              transition={{
                duration: 2.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-2.5 -left-2.5 grid h-8 w-8 place-items-center rounded-xl border border-sky-300/40 bg-[#0b1929] text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.45)] sm:-bottom-3 sm:-left-3 sm:h-9 sm:w-9 sm:rounded-2xl"
            >
              <Atom className="h-4 w-4" />
            </motion.span>
          </div>
        </motion.div>

        {/* Kinetic Hero Title with Animated Light Sweep */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 sm:mt-8"
        >
          <h1 className="bg-gradient-to-b from-white via-amber-100 to-orange-400 bg-clip-text text-[2.6rem] font-black uppercase leading-none tracking-tight text-transparent drop-shadow-[0_6px_32px_rgba(249,115,22,0.35)] sm:text-6xl md:text-7xl">
            Battle Mode
          </h1>
          <div className="mx-auto mt-3 h-1 w-28 rounded-full bg-gradient-to-r from-transparent via-orange-400 to-transparent sm:w-40" />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-4 max-w-md text-sm leading-relaxed text-slate-300 sm:mt-5 sm:max-w-lg sm:text-base sm:leading-7"
        >
          Challenge your friends, test your science instincts under pressure,
          and climb the arena leaderboard one question at a time.
        </motion.p>

        {/* Interactive Stat / Mode Pills */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold text-slate-200 sm:mt-7 sm:gap-3 sm:text-xs"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 backdrop-blur-md sm:px-4 sm:py-2">
            <Trophy className="h-3.5 w-3.5 text-amber-300 sm:h-4 sm:w-4" /> Live
            Rank
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 backdrop-blur-md sm:px-4 sm:py-2">
            <Flame className="h-3.5 w-3.5 text-orange-400 sm:h-4 sm:w-4" />{" "}
            Speed Streaks
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1.5 text-sky-200 backdrop-blur-md sm:px-4 sm:py-2">
            <Shield className="h-3.5 w-3.5 text-sky-300 sm:h-4 sm:w-4" />
            {chargeCount > 0
              ? `Overcharge +${chargeCount}`
              : "Tap Screen to Surge"}
          </span>
        </motion.div>

        {/* Primary Launch CTA Button with Sweeping Laser Sheen */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.44 }}
          className="mt-8 flex w-full flex-col items-center sm:mt-9"
        >
          <motion.button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={triggerBattleLaunch}
            whileHover={reduceMotion ? undefined : { scale: 1.05, y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            className="group relative inline-flex min-h-[3.5rem] w-full max-w-xs items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 px-8 py-4 text-sm font-black uppercase tracking-wider text-white shadow-[0_14px_45px_rgba(249,115,22,0.48)] transition sm:w-auto sm:max-w-none sm:text-base"
          >
            {/* Animated Shine Sweep */}
            <motion.span
              aria-hidden="true"
              animate={reduceMotion ? undefined : { x: ["-140%", "240%"] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                repeatDelay: 1.2,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
            />
            <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
            <span>Enter Battle Mode</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 sm:h-5 sm:w-5" />
          </motion.button>

          {/* Live Reactor Countdown Progress Bar */}
          <div className="mt-4 flex w-full max-w-[230px] flex-col items-center gap-1.5">
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              {!autoPaused && !isLaunching && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 6.2, ease: "linear" }}
                  style={{ transformOrigin: "0% 50%" }}
                  className="h-full w-full bg-gradient-to-r from-orange-500 via-amber-300 to-sky-400"
                />
              )}
            </div>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => setAutoPaused((prev) => !prev)}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 transition hover:text-amber-300"
            >
              {autoPaused
                ? "Auto-entry paused · Tap to resume"
                : "Igniting arena automatically"}
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* 7. FULL-SCREEN ARENA BREACH OVERLAY (Plays when entering Battle Mode) */}
      <AnimatePresence>
        {isLaunching && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-50 grid place-items-center overflow-hidden"
          >
            {/* Expanding Plasma Shockwave Rings */}
            <motion.div
              initial={{ scale: 0.1, opacity: 1 }}
              animate={{ scale: 6, opacity: 0 }}
              transition={{ duration: 0.95, ease: "easeOut" }}
              className="absolute h-48 w-48 rounded-full border-[6px] border-orange-400 shadow-[0_0_80px_#f97316]"
            />
            <motion.div
              initial={{ scale: 0.1, opacity: 1 }}
              animate={{ scale: 5, opacity: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: "easeOut" }}
              className="absolute h-48 w-48 rounded-full border-[4px] border-sky-300 shadow-[0_0_60px_#38bdf8]"
            />

            {/* Twin Diagonal Energy Blade Slashes */}
            <motion.div
              initial={{ scaleX: 0, opacity: 1, rotate: -32 }}
              animate={{ scaleX: [0, 1.4, 1.6], opacity: [1, 1, 0] }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="absolute h-2 w-[150vmax] bg-gradient-to-r from-transparent via-amber-200 to-transparent shadow-[0_0_40px_#fbbf24]"
            />
            <motion.div
              initial={{ scaleX: 0, opacity: 1, rotate: 32 }}
              animate={{ scaleX: [0, 1.4, 1.6], opacity: [1, 1, 0] }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute h-2 w-[150vmax] bg-gradient-to-r from-transparent via-sky-300 to-transparent shadow-[0_0_40px_#38bdf8]"
            />

            {/* Supernova Portal Flash into BattleModeHome */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 45, opacity: [0, 0.9, 1] }}
              transition={{
                duration: 0.75,
                delay: 0.5,
                ease: [0.7, 0, 0.84, 0],
              }}
              className="h-16 w-16 rounded-full bg-radial from-white via-amber-200 to-orange-500"
            />
          </div>
        )}
      </AnimatePresence>
    </motion.main>
  );
};

export default BattleWelcomePage;
