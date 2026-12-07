import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import logo from "../assets/logo.svg";

/* ================================================================== */
/*  TIMING & CURVES (Total runtime = 1.8s)                            */
/* ================================================================== */
const HOLD_MS = 1350; // Time before exit begins
const EXIT_MS = 450;  // Smooth dissolve duration

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
const EASE_IN_OUT = [0.4, 0, 0.2, 1];

const WelcomeAnimationPage = ({ onComplete }) => {
  const reduceMotion = useReducedMotion();
  const [isExiting, setIsExiting] = useState(false);
  const completedRef = useRef(false);

  const holdDuration = reduceMotion ? 450 : HOLD_MS;
  const exitDuration = reduceMotion ? 200 : EXIT_MS;

  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, holdDuration);

    const completeTimer = window.setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete?.();
      }
    }, holdDuration + exitDuration);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
    };
  }, [holdDuration, exitDuration, onComplete]);

  return (
    <motion.main
      aria-label="Welcome to Innovative Science"
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: exitDuration / 1000, ease: EASE_IN_OUT }}
      className="fixed inset-0 z-50 grid h-[100dvh] w-full place-items-center overflow-hidden select-none bg-[#04070f] px-6 text-white"
    >
      {/* Subtle radial ambient light */}
      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
        animate={
          isExiting
            ? { opacity: 0, scale: 1.1 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(56,189,248,0.14)_0%,rgba(251,191,36,0.08)_32%,transparent_68%)]"
      />

      {/* Center Stage */}
      <motion.div
        animate={
          isExiting
            ? reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -18, scale: 1.03 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: exitDuration / 1000, ease: EASE_IN_OUT }}
        className="relative flex flex-col items-center text-center"
      >
        {/* Crest Badge */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="relative mb-6 h-24 w-24 sm:h-28 sm:w-28"
        >
          {/* Soft gold/sky halo */}
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-[1.9rem] bg-gradient-to-tr from-amber-300/30 via-sky-400/25 to-amber-200/30 blur-xl"
          />

          {/* Glass container */}
          <div className="relative h-full w-full overflow-hidden rounded-[1.65rem] border border-amber-200/30 bg-[#091022]/90 p-2 shadow-[0_12px_40px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.2)]">
            <img
              src={logo}
              alt="Innovative Science"
              className="h-full w-full rounded-[1.2rem] object-cover"
            />

            {/* Single crisp light sheen across the logo */}
            {!reduceMotion && (
              <motion.span
                aria-hidden="true"
                initial={{ x: "-140%" }}
                animate={{ x: "140%" }}
                transition={{ duration: 0.85, delay: 0.25, ease: EASE_IN_OUT }}
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/45 to-transparent -skew-x-12"
              />
            )}
          </div>
        </motion.div>

        {/* Brand Title */}
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="text-2xl font-black uppercase tracking-[0.16em] text-white sm:text-4xl"
        >
          Innovative Science
        </motion.h1>

        {/* Horizon Hairline Divider */}
        <motion.div
          initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.24, ease: EASE_OUT_EXPO }}
          className="my-3.5 h-px w-36 origin-center bg-gradient-to-r from-transparent via-amber-300/75 to-transparent sm:w-44"
        />

        {/* Sub-brands with subtle tracking settle */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 8, letterSpacing: "0.44em" }
          }
          animate={{ opacity: 1, y: 0, letterSpacing: "0.34em" }}
          transition={{ duration: 0.65, delay: 0.3, ease: EASE_OUT_EXPO }}
          className="flex items-center gap-3 text-[10px] font-semibold uppercase text-amber-200/85 sm:text-xs"
        >
          <span>Science 1</span>
          <span className="h-2.5 w-px bg-white/25" />
          <span>Science 2</span>
        </motion.div>
      </motion.div>
    </motion.main>
  );
};

export default WelcomeAnimationPage;