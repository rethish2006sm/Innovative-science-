import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Crown,
  Flame,
  ShieldCheck,
  Sparkles,
  Swords,
  Users,
  Zap,
} from "lucide-react";

const getPlayerId = (player, fallback = "") =>
  String(player?.userId || player?.id || player?._id || fallback);

const getPlayerName = (player, fallback) =>
  player?.name || player?.username || player?.gameId || fallback;

const getInitials = (name) => {
  const clean = String(name || "?").trim();
  const parts = clean.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase();
};

/**
 * Lightweight 60fps Arena Embers & Clash Particle Canvas
 */
const ArenaClashCanvas = ({ pulseKey }) => {
  const canvasRef = useRef(null);
  const pulseRef = useRef(pulseKey);

  useEffect(() => {
    pulseRef.current = pulseKey;
  }, [pulseKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let frameId;
    let width = 0;
    let height = 0;
    let lastPulse = pulseRef.current;

    const palette = [
      "rgba(34, 211, 238,", // Cyan (Your side)
      "rgba(249, 115, 22,", // Orange (Arena / Rivals)
      "rgba(251, 191, 36,", // Gold spark
      "rgba(255, 255, 255,", // White core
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

    const count = width < 640 ? 40 : 75;
    const sparks = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: -(Math.random() * 1.4 + 0.4),
      size: Math.random() * 2.2 + 0.8,
      alpha: Math.random() * 0.7 + 0.2,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Radial shockwave burst on countdown ticks / clash impact
      if (pulseRef.current !== lastPulse) {
        lastPulse = pulseRef.current;
        const cx = width / 2;
        const cy = height / 2;
        for (let i = 0; i < sparks.length; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 7 + 2;
          sparks[i].x = cx + Math.cos(angle) * 24;
          sparks[i].y = cy + Math.sin(angle) * 24;
          sparks[i].vx = Math.cos(angle) * speed;
          sparks[i].vy = Math.sin(angle) * speed;
        }
      }

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy = s.vy * 0.96 - 0.035;

        if (s.y < -10 || s.x < -10 || s.x > width + 10) {
          s.x = Math.random() * width;
          s.y = height + 10;
          s.vx = (Math.random() - 0.5) * 0.8;
          s.vy = -(Math.random() * 1.5 + 0.5);
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `${s.color} ${s.alpha})`;
        ctx.fill();
      }

      frameId = window.requestAnimationFrame(render);
    };

    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};

const BattleStartAnimation = ({ room, onComplete }) => {
  const [countdown, setCountdown] = useState(3); // 3 -> 2 -> 1 -> 0 ("GO!")
  const [pulseKey, setPulseKey] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const onCompleteRef = useRef(onComplete);
  const finishedRef = useRef(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Separate current user ("YOU") from all other players in the room
  const { self, opponents, totalPlayers } = useMemo(() => {
    const list = Array.isArray(room?.players) ? room.players : [];
    const currentSelf = list.find((p) => p?.isSelf) || list[0] || null;
    const currentSelfId = getPlayerId(currentSelf, "self");
    const rivals = list.filter(
      (p, idx) => getPlayerId(p, `p-${idx}`) !== currentSelfId,
    );
    return {
      self: currentSelf,
      opponents: rivals,
      totalPlayers: list.length,
    };
  }, [room?.players]);

  const rivalCount = opponents.length;
  const isOneVsOne = rivalCount <= 1;
  const matchupBadge = `1 VS ${Math.max(1, rivalCount)}`;

  // Single-fire safe completion handler
  const finishEntrance = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setIsExiting(true);
    window.setTimeout(
      () => {
        onCompleteRef.current?.();
      },
      reduceMotion ? 120 : 320,
    );
  }, [reduceMotion]);

  // Orchestrated Pre-Match Face-Off + 3-2-1-GO Countdown
  useEffect(() => {
    // Initial clash burst when cards slam in
    const tClash = window.setTimeout(() => setPulseKey((k) => k + 1), 650);

    // Countdown ticks (starts after initial card reveal at 1.4s)
    const t2 = window.setTimeout(() => {
      setCountdown(2);
      setPulseKey((k) => k + 1);
    }, 2350);

    const t1 = window.setTimeout(() => {
      setCountdown(1);
      setPulseKey((k) => k + 1);
    }, 3300);

    const tGo = window.setTimeout(() => {
      setCountdown(0);
      setPulseKey((k) => k + 1);
    }, 4250);

    const tEnd = window.setTimeout(() => {
      finishEntrance();
    }, 5000);

    return () => {
      window.clearTimeout(tClash);
      window.clearTimeout(t2);
      window.clearTimeout(t1);
      window.clearTimeout(tGo);
      window.clearTimeout(tEnd);
    };
  }, [finishEntrance]);

  const selfName = getPlayerName(self, "You");

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={
          isExiting
            ? { opacity: 0, scale: 1.06, filter: "blur(6px)" }
            : { opacity: 1, scale: 1, filter: "blur(0px)" }
        }
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[300] flex min-h-[100dvh] w-full flex-col justify-between overflow-y-auto overflow-x-hidden bg-[#060710] px-3 py-4 text-white sm:px-6 sm:py-6 lg:justify-center"
      >
        {/* 1. Split Arena Lighting (Cyan Player Aura vs Orange/Crimson Rivals Aura) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_35%,rgba(34,211,238,0.22),transparent_42%),radial-gradient(circle_at_82%_65%,rgba(249,115,22,0.24),transparent_44%),radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.12),transparent_35%),linear-gradient(145deg,#05070f_0%,#0e0b1a_50%,#140912_100%)]"
        />

        {/* 2. Cyber Perspective Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(148,163,184,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.16)_1px,transparent_1px)] [background-size:38px_38px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_82%)] sm:[background-size:56px_56px]"
        />

        {/* 3. Diagonal Energy Split Beam */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 0.55, scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="pointer-events-none fixed left-1/2 top-1/2 h-[2px] w-[150vmax] -translate-x-1/2 -translate-y-1/2 -rotate-12 bg-gradient-to-r from-cyan-400/0 via-amber-300/70 to-orange-500/0 blur-[1px]"
        />

        {/* 4. Floating Sparks & Countdown Shockwaves */}
        <ArenaClashCanvas pulseKey={pulseKey} />

        {/* 5. Main Centered Face-Off Container */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between gap-4 sm:gap-6 lg:flex-initial">
          {/* TOP HEADER: Match Mode & Room Pill */}
          <motion.header
            initial={reduceMotion ? false : { y: -22, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center text-center"
          >
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-amber-300/30 bg-white/[0.06] px-3.5 py-1.5 backdrop-blur-md">
              <Zap className="h-3.5 w-3.5 text-amber-300" />
              <span className="text-[10px] font-black uppercase tracking-[0.26em] text-amber-200 sm:text-xs">
                {matchupBadge} Arena Face-Off
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-500" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 sm:text-xs">
                {totalPlayers} Locked In
              </span>
            </div>

            <h1 className="mt-2.5 bg-gradient-to-r from-cyan-200 via-white to-orange-200 bg-clip-text text-2xl font-black uppercase tracking-tight text-transparent sm:mt-3 sm:text-4xl lg:text-5xl">
              {room?.settings?.roomName || "Battle Arena"}
            </h1>
          </motion.header>

          {/* CENTER ARENA STAGE: [YOU (1)]  <-- 1 VS N + COUNTDOWN -->  [OPPONENTS (N)] */}
          <div className="grid grid-cols-1 items-center gap-3.5 sm:gap-5 lg:grid-cols-[1fr_auto_1fr] lg:gap-7">
            {/* LEFT / TOP CARD: YOUR ACCOUNT (THE "1") */}
            <motion.section
              initial={
                reduceMotion ? false : { x: -70, opacity: 0, scale: 0.92 }
              }
              animate={{ x: 0, opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 20,
                delay: 0.15,
              }}
              className="relative overflow-hidden rounded-3xl border border-cyan-400/40 bg-gradient-to-br from-cyan-950/75 via-[#0b172a]/90 to-[#090d1c]/95 p-4 shadow-[0_0_50px_rgba(34,211,238,0.18)] backdrop-blur-xl sm:rounded-[2rem] sm:p-6 lg:p-7"
            >
              {/* Top corner accent */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/20 blur-2xl" />

              {/* Mobile: sleek horizontal pro card | Desktop: tall hero card */}
              <div className="flex items-center gap-4 lg:flex-col lg:text-center">
                {/* Avatar Reactor */}
                <div className="relative shrink-0">
                  <motion.div
                    animate={reduceMotion ? undefined : { rotate: 360 }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute -inset-1.5 rounded-2xl border border-dashed border-cyan-300/50 sm:rounded-3xl"
                  />
                  <div className="relative grid h-16 w-16 place-items-center rounded-2xl border border-cyan-200/60 bg-gradient-to-br from-cyan-400/30 to-sky-600/30 text-xl font-black text-white shadow-[0_0_30px_rgba(34,211,238,0.35)] sm:h-20 sm:w-20 sm:rounded-3xl sm:text-2xl lg:h-24 lg:w-24 lg:text-3xl">
                    {getInitials(selfName)}
                  </div>
                  <span className="absolute -bottom-1.5 -right-1.5 grid h-6 w-6 place-items-center rounded-lg border border-cyan-200/60 bg-cyan-500 text-slate-950 shadow-md">
                    <Crown className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                </div>

                {/* Player Details */}
                <div className="min-w-0 flex-1 lg:mt-2 lg:w-full">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/35 bg-cyan-400/15 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.2em] text-cyan-200">
                    <ShieldCheck className="h-3 w-3" /> Your Side · 1
                  </div>
                  <h2 className="mt-1.5 truncate text-lg font-black tracking-tight text-white sm:text-2xl lg:mt-2.5">
                    {selfName}
                  </h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-cyan-300/90 lg:justify-center">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    {self?.title || self?.rank || "Challenger Ready"}
                  </p>
                </div>
              </div>
            </motion.section>

            {/* CENTER CLASH EMBLEM: 1 VS N + LIVE COUNTDOWN */}
            <div className="relative mx-auto flex flex-col items-center justify-center py-1 lg:px-2">
              {/* Expanding Shockwave Ring on every countdown tick */}
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={pulseKey}
                  aria-hidden="true"
                  initial={{ scale: 0.6, opacity: 0.85 }}
                  animate={{ scale: 2.3, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75, ease: "easeOut" }}
                  className="pointer-events-none absolute h-24 w-24 rounded-full border-2 border-amber-300/70 sm:h-28 sm:w-28"
                />
              </AnimatePresence>

              {/* Main Clash Core */}
              <motion.div
                initial={reduceMotion ? false : { scale: 0, rotate: -25 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 16,
                  delay: 0.45,
                }}
                className="relative grid h-24 w-24 place-items-center rounded-full border-2 border-amber-300/70 bg-gradient-to-b from-[#29150a] via-[#160d1f] to-[#0a1324] shadow-[0_0_55px_rgba(249,115,22,0.55)] sm:h-28 sm:w-28 lg:h-32 lg:w-32"
              >
                {/* Rotating Outer Halo */}
                <motion.div
                  animate={reduceMotion ? undefined : { rotate: -360 }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-orange-400/45"
                />

                <div className="flex flex-col items-center leading-none">
                  <Swords className="h-5 w-5 text-amber-300 sm:h-6 sm:w-6" />
                  <span className="mt-1 bg-gradient-to-b from-white via-amber-200 to-orange-400 bg-clip-text text-lg font-black tracking-tighter text-transparent sm:text-xl lg:text-2xl">
                    {matchupBadge}
                  </span>
                  {/* Live 3-2-1-GO Pill inside Core */}
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={countdown}
                      initial={{ scale: 1.7, opacity: 0, y: -4 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      exit={{ scale: 0.7, opacity: 0, y: 4 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className={`mt-1 rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-widest sm:text-xs ${
                        countdown === 0
                          ? "bg-emerald-400 text-slate-950 shadow-[0_0_16px_#34d399]"
                          : "bg-orange-500/30 text-amber-200 border border-amber-300/40"
                      }`}
                    >
                      {countdown === 0 ? "FIGHT!" : `IN ${countdown}`}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            {/* RIGHT / BOTTOM CARD: OPPOSING SIDE (THE "N" PLAYERS) */}
            <motion.section
              initial={
                reduceMotion ? false : { x: 70, opacity: 0, scale: 0.92 }
              }
              animate={{ x: 0, opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 20,
                delay: 0.28,
              }}
              className="relative overflow-hidden rounded-3xl border border-orange-400/40 bg-gradient-to-bl from-orange-950/75 via-[#1c0f1b]/90 to-[#0d0a16]/95 p-4 shadow-[0_0_50px_rgba(249,115,22,0.2)] backdrop-blur-xl sm:rounded-[2rem] sm:p-6 lg:p-7"
            >
              <div className="pointer-events-none absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-orange-500/20 blur-2xl" />

              {/* CASE A: 1 vs 1 DUEL (Mirror Hero Card so 1v1 feels massive) */}
              {isOneVsOne ? (
                <div className="flex items-center gap-4 lg:flex-col lg:text-center">
                  <div className="relative shrink-0">
                    <motion.div
                      animate={reduceMotion ? undefined : { rotate: -360 }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute -inset-1.5 rounded-2xl border border-dashed border-orange-300/50 sm:rounded-3xl"
                    />
                    <div className="relative grid h-16 w-16 place-items-center rounded-2xl border border-orange-200/60 bg-gradient-to-br from-orange-500/30 to-rose-600/30 text-xl font-black text-white shadow-[0_0_30px_rgba(249,115,22,0.35)] sm:h-20 sm:w-20 sm:rounded-3xl sm:text-2xl lg:h-24 lg:w-24 lg:text-3xl">
                      {opponents[0]
                        ? getInitials(getPlayerName(opponents[0], "Rival"))
                        : "?"}
                    </div>
                    <span className="absolute -bottom-1.5 -right-1.5 grid h-6 w-6 place-items-center rounded-lg border border-orange-200/60 bg-orange-500 text-slate-950 shadow-md">
                      <Flame className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 lg:mt-2 lg:w-full">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-300/35 bg-orange-400/15 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.2em] text-orange-200">
                      <Swords className="h-3 w-3" /> Opponent · 1
                    </div>
                    <h2 className="mt-1.5 truncate text-lg font-black tracking-tight text-white sm:text-2xl lg:mt-2.5">
                      {opponents[0]
                        ? getPlayerName(opponents[0], "Opponent")
                        : "Waiting for Rival..."}
                    </h2>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-orange-300/90 lg:justify-center">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
                      {opponents[0]
                        ? opponents[0]?.title ||
                          opponents[0]?.rank ||
                          "Locked In"
                        : "Matching Arena Slot"}
                    </p>
                  </div>
                </div>
              ) : (
                /* CASE B: 1 vs N MULTI-PLAYER ROSTER (Responsive Grid for 2 to 12+ Rivals) */
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-300/35 bg-orange-400/15 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.2em] text-orange-200">
                      <Users className="h-3 w-3" /> Opposing Arena
                    </span>
                    <span className="text-xs font-black text-orange-300">
                      {rivalCount} Rivals
                    </span>
                  </div>

                  <div
                    className={`mt-3 grid max-h-[210px] gap-2 overflow-y-auto pr-1 sm:max-h-[250px] ${
                      rivalCount >= 3
                        ? "grid-cols-1 sm:grid-cols-2"
                        : "grid-cols-1"
                    }`}
                  >
                    {opponents.map((player, index) => {
                      const name = getPlayerName(player, `Rival ${index + 1}`);
                      return (
                        <motion.div
                          key={getPlayerId(player, `rival-${index}`)}
                          initial={reduceMotion ? false : { opacity: 0, x: 24 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 0.45 + Math.min(index * 0.09, 0.7),
                            type: "spring",
                            stiffness: 240,
                            damping: 22,
                          }}
                          className="flex items-center gap-2.5 rounded-2xl border border-orange-200/15 bg-white/[0.06] px-3 py-2 text-left backdrop-blur-sm"
                        >
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-orange-300/35 bg-gradient-to-br from-orange-500/30 to-amber-500/20 text-xs font-black text-orange-100">
                            {getInitials(name)}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-black text-white sm:text-sm">
                              {name}
                            </p>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-orange-300/80">
                              Rival #{index + 1} · Ready
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.section>
          </div>

          {/* BOTTOM LAUNCH TELEMETRY, PROGRESS BAR & INSTANT ENTER BUTTON */}
          <motion.footer
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mx-auto flex w-full max-w-lg flex-col items-center text-center"
          >
            {/* Dynamic Countdown Announcement */}
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.24em] text-amber-200 sm:text-sm">
              <Sparkles className="h-4 w-4 text-orange-400" />
              <span>
                {countdown === 0
                  ? "Arena Open — Launching First Question!"
                  : `Match begins in ${countdown}...`}
              </span>
            </div>

            {/* Laser Charge Bar */}
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full border border-white/10 bg-white/[0.07] p-0.5">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 4.85, ease: "linear" }}
                style={{ transformOrigin: "0% 50%" }}
                className="h-full w-full rounded-full bg-gradient-to-r from-cyan-400 via-amber-300 to-orange-500 shadow-[0_0_16px_rgba(251,191,36,0.8)]"
              />
            </div>

          </motion.footer>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default BattleStartAnimation;
