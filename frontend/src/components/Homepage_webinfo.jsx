import { useState, useEffect, useRef } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  CircleHelp,
  GraduationCap,
  Lightbulb,
  Microscope,
  NotebookPen,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";

import chameleonEmblem from "../assets/favicon.png";
import fullLogo from "../assets/logo.svg";
import rethishSir from "../assets/rethishsir.png";

const OFFERINGS = [
  {
    icon: BookOpen,
    title: "Chapter-wise Learning",
    description: "Explore every chapter through organized learning resources.",
    number: "01",
  },
  {
    icon: Target,
    title: "Smart Practice",
    description: "Test your understanding with interactive question sets.",
    number: "02",
  },
  {
    icon: Brain,
    title: "Concept Building",
    description: "Strengthen your understanding with focused learning.",
    number: "03",
  },
  {
    icon: NotebookPen,
    title: "Notes & Assignments",
    description: "Keep important study material accessible in one place.",
    number: "04",
  },
  {
    icon: Trophy,
    title: "Practice Tests",
    description: "Prepare for examinations with structured practice.",
    number: "05",
  },
  {
    icon: TrendingUp,
    title: "Progress Analysis",
    description: "Discover your strengths and identify areas to improve.",
    number: "06",
  },
  {
    icon: Zap,
    title: "Daily Challenges",
    description: "Build a consistent learning habit through daily practice.",
    number: "07",
  },
  {
    icon: Sparkles,
    title: "AI Learning Assistant",
    description: "Get additional assistance whenever you need guidance.",
    number: "08",
  },
];

const APPROACH_STEPS = [
  {
    number: "01",
    title: "Learn",
    text: "Understand concepts through simple explanations and structured materials.",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Practice",
    text: "Solve questions and test your knowledge chapter by chapter.",
    icon: NotebookPen,
  },
  {
    number: "03",
    title: "Improve",
    text: "Recognize weak areas and work towards better performance.",
    icon: TrendingUp,
  },
  {
    number: "04",
    title: "Achieve",
    text: "Stay consistent, build confidence and reach your academic goals.",
    icon: Trophy,
  },
];

const WHY_CHOOSE = [
  "Student-friendly learning experience",
  "Exam-oriented preparation",
  "Organized study materials",
  "Interactive question practice",
  "Performance and progress tracking",
  "Continuous learning improvement",
  "Accessible learning resources",
  "Gamified learning experience",
];

const FAQS = [
  {
    q: "What is Innovative Science?",
    a: "Innovative Science is an educational initiative dedicated to making science simple, meaningful and interesting for every student. It focuses on building strong conceptual understanding by connecting scientific principles with nature and real-life experiences, while empowering students to master their examinations through structured objective questions, regular practice, assessments and interactive learning.",
  },
  {
    q: "Which students can use this platform?",
    a: "Any school student studying science can use the platform. The content is organised chapter-wise, so learners can follow their own syllabus and pace — whether they are revising a single chapter or preparing for full-length examinations.",
  },
  {
    q: "Is the platform free to use?",
    a: "Yes. The core learning resources — chapter-wise learning material, notes, important questions and practice sets — are available to every student. Our goal is to keep quality science education accessible to all.",
  },
  {
    q: "Can students directly learn Science 1 and Science 2 online/offline from Rethish Sir through live or interactive teaching sessions?",
    a: "Yes! Students can directly learn Science 1 and Science 2 online/offline from Rethish Sir through structured lessons, concept-based explanations, doubt-solving sessions and exam-oriented preparation. For contact: +91 7304930375",
  },
  {
    q: "Can I practise chapter-wise questions?",
    a: "Yes. Every chapter includes multiple-choice questions, True or False questions, important questions and previous year questions — so you can practise topic by topic and strengthen your understanding as you go.",
  },
  {
    q: "How can I track my learning progress?",
    a: "Your progress is tracked automatically through practice tests, daily challenges and performance analysis. You can see where you are strong, identify weak areas and monitor your improvement over time.",
  },
];

// Chameleon chromatic stops matching the logo palette (Emerald-Lime -> Teal -> Cyan -> Deep Emerald)
const CHAMELEON_STOPS = [
  {
    primary: [15, 118, 110], // Deep Teal-Emerald
    accent: [101, 163, 13], // Bioluminescent Lime
    glow: [132, 204, 22], // Bright Lime Aura
    tint: [244, 251, 246], // Soft Mint-Lime Glass
    border: [187, 247, 208], // Hairline Emerald
    hue: -12,
  },
  {
    primary: [13, 148, 136], // Luxury Teal
    accent: [16, 185, 129], // Emerald
    glow: [45, 212, 191], // Aqua Glow
    tint: [240, 253, 250], // Soft Teal Glass
    border: [153, 246, 228], // Hairline Teal
    hue: 8,
  },
  {
    primary: [14, 116, 144], // Deep Cyan-Teal
    accent: [6, 182, 212], // Luminous Cyan
    glow: [56, 189, 248], // Sky Prism Glow
    tint: [240, 249, 255], // Soft Cyan Glass
    border: [186, 230, 253], // Hairline Sky
    hue: 26,
  },
  {
    primary: [4, 120, 87], // Rich Botanical Emerald
    accent: [132, 204, 22], // Logo Lime Highlight
    glow: [16, 185, 129], // Emerald Prism
    tint: [242, 251, 247], // Soft Botanical Tint
    border: [167, 243, 208], // Hairline Mint
    hue: 0,
  },
];

const lerp = (a, b, t) => a + (b - a) * t;

const computeChameleonVars = (progress) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const scaled = clamped * (CHAMELEON_STOPS.length - 1);
  const idx = Math.floor(scaled);
  const nextIdx = Math.min(idx + 1, CHAMELEON_STOPS.length - 1);
  const t = scaled - idx;

  const c = CHAMELEON_STOPS[idx];
  const n = CHAMELEON_STOPS[nextIdx];

  const rgb = (key) =>
    `rgb(${Math.round(lerp(c[key][0], n[key][0], t))}, ${Math.round(
      lerp(c[key][1], n[key][1], t),
    )}, ${Math.round(lerp(c[key][2], n[key][2], t))})`;

  const rgba = (key, alpha) =>
    `rgba(${Math.round(lerp(c[key][0], n[key][0], t))}, ${Math.round(
      lerp(c[key][1], n[key][1], t),
    )}, ${Math.round(lerp(c[key][2], n[key][2], t))}, ${alpha})`;

  return {
    "--cham-primary": rgb("primary"),
    "--cham-accent": rgb("accent"),
    "--cham-glow": rgb("glow"),
    "--cham-tint": rgb("tint"),
    "--cham-border": rgb("border"),
    "--cham-glow-soft": rgba("glow", 0.16),
    "--cham-accent-soft": rgba("accent", 0.11),
    "--cham-hue": `${lerp(c.hue, n.hue, t).toFixed(1)}deg`,
    "--scroll-p": clamped.toFixed(4),
    "--scroll-deg": `${(clamped * 160).toFixed(1)}deg`,
    "--scroll-drift": `${(clamped * 28).toFixed(1)}px`,
  };
};

// Fast, blur-free IntersectionObserver hook that triggers early on mobile
const useSmoothReveal = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
};

// Pure GPU transform + opacity reveal (zero blur, zero late loading)
const SmoothReveal = ({ children, delay = 0, className = "" }) => {
  const [ref, visible] = useSmoothReveal();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
      className={`transform-gpu transition-[transform,opacity] duration-400 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
};

// Lightweight Card with desktop-only pointer spotlight (zero touch overhead on mobile)
const LuxuryCard = ({ children, className = "", tinted = false }) => {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      style={
        tinted
          ? {
              backgroundColor: "var(--cham-tint)",
              borderColor: "var(--cham-border)",
            }
          : undefined
      }
      className={`lux-card group relative overflow-hidden transition-[transform,box-shadow,border-color] duration-300 ease-out md:hover:-translate-y-1 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px hidden opacity-0 transition-opacity duration-300 md:block md:group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), var(--cham-glow-soft), transparent 70%)",
        }}
      />
      {children}
    </div>
  );
};

// Interactive 3D Magnetic Chameleon Sanctuary (zero CSS blur filters)
const ChameleonSanctuary = () => {
  const stageRef = useRef(null);

  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 14).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 16).toFixed(2)}deg`);
    el.style.setProperty("--glare-x", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--glare-y", `${((y + 0.5) * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex h-60 w-full max-w-[300px] items-center justify-center sm:h-72"
      style={{ perspective: "1000px" }}
    >
      {/* Ambient Radial Aura (replaces heavy blur-3xl) */}
      <div
        className="pointer-events-none absolute h-60 w-60 rounded-full sm:h-72 sm:w-72"
        style={{
          background:
            "radial-gradient(circle, var(--cham-glow-soft) 0%, transparent 70%)",
        }}
      />

      {/* Outer Scroll-Driven Orbital Ring */}
      <div
        className="absolute h-52 w-52 rounded-full border border-dashed will-change-transform sm:h-60 sm:w-60"
        style={{
          borderColor: "var(--cham-border)",
          transform: "rotate(var(--scroll-deg, 0deg))",
        }}
      />

      {/* Counter-Rotating Fine Hairline Ring */}
      <div
        className="absolute h-44 w-44 rounded-full border will-change-transform sm:h-52 sm:w-52"
        style={{
          borderColor: "var(--cham-accent-soft)",
          transform: "rotate(calc(var(--scroll-deg, 0deg) * -0.75))",
        }}
      />

      {/* 3D Tilting Medallion */}
      <div
        className="relative flex h-40 w-40 items-center justify-center rounded-[38px] border border-white/20 bg-black p-4 shadow-[0_22px_50px_-15px_rgba(13,148,136,0.26)] transition-transform duration-300 ease-out sm:h-48 sm:w-48 sm:rounded-[44px]"
        style={{
          transform:
            "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translate3d(0, calc(var(--scroll-p, 0) * -8px), 0)",
        }}
      >
        {/* Specular Glare */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-60"
          style={{
            background:
              "radial-gradient(circle at var(--glare-x, 30%) var(--glare-y, 25%), rgba(255,255,255,0.09), transparent 62%)",
          }}
        />

        {/* Chameleon Emblem */}
        <img
          src={chameleonEmblem}
          alt="Innovative Science Chameleon Emblem"
          decoding="async"
          className="lux-float relative z-10 h-28 w-28 object-contain sm:h-36 sm:w-36"
          style={{
            filter: "hue-rotate(var(--cham-hue, 0deg)) saturate(1.08)",
          }}
        />
      </div>

      {/* Floating Satellites (crisp solid surfaces, no backdrop-blur) */}
      <div
        className="lux-float-delayed absolute right-2 top-3 flex h-11 w-11 items-center justify-center rounded-2xl border bg-white shadow-[0_10px_25px_-8px_rgba(15,23,42,0.12)]"
        style={{ borderColor: "var(--cham-border)" }}
      >
        <Lightbulb size={19} className="text-amber-500" />
      </div>

      <div
        className="lux-float absolute bottom-3 left-1 flex h-11 w-11 items-center justify-center rounded-2xl border bg-white shadow-[0_10px_25px_-8px_rgba(15,23,42,0.12)]"
        style={{
          borderColor: "var(--cham-border)",
          color: "var(--cham-primary)",
        }}
      >
        <Brain size={19} />
      </div>

      <div
        className="lux-float-delayed absolute bottom-4 right-3 flex h-10 w-10 items-center justify-center rounded-full border shadow-sm"
        style={{
          backgroundColor: "var(--cham-tint)",
          borderColor: "var(--cham-border)",
          color: "var(--cham-primary)",
        }}
      >
        <Microscope size={16} />
      </div>
    </div>
  );
};

const SectionLabel = ({ children }) => (
  <div
    className="mb-3 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.22em] transition-colors duration-300"
    style={{ color: "var(--cham-primary)" }}
  >
    <span
      className="h-1.5 w-1.5 rounded-full shadow-[0_0_8px_var(--cham-glow)] transition-colors duration-300"
      style={{ backgroundColor: "var(--cham-accent)" }}
    />
    {children}
  </div>
);

const SectionTitle = ({ label, title, description, align = "left" }) => (
  <div className={align === "center" ? "mx-auto max-w-2xl text-center" : ""}>
    <SectionLabel>{label}</SectionLabel>
    <h2 className="text-2xl font-extrabold tracking-[-0.045em] text-slate-900 sm:text-3xl">
      {title}
    </h2>
    {description && (
      <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-[15px]">
        {description}
      </p>
    )}
  </div>
);

const HomepageWebinfo = () => {
  const [openFaq, setOpenFaq] = useState(0);
  const mainRef = useRef(null);
  const progressBarRef = useRef(null);

  // On-demand 120fps Spring-Damped Chameleon Scroll Engine (sleeps when idle)
  useEffect(() => {
    let targetProgress = 0;
    let currentProgress = 0;
    let rafId = null;

    const applyVars = (p) => {
      const vars = computeChameleonVars(p);
      const mainEl = mainRef.current;
      if (mainEl) {
        Object.entries(vars).forEach(([key, val]) => {
          mainEl.style.setProperty(key, val);
        });
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p})`;
      }
    };

    const tick = () => {
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) < 0.0005) {
        currentProgress = targetProgress;
        applyVars(currentProgress);
        rafId = null;
        return;
      }
      currentProgress += diff * 0.14;
      applyVars(currentProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const updateTarget = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      targetProgress =
        docHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / docHeight))
          : 0;

      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    updateTarget();
    currentProgress = targetProgress;
    applyVars(currentProgress);

    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
    };
  }, []);

  const toggleFaq = (index) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <style>{`
        @keyframes luxFloat {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -7px, 0); }
        }
        @keyframes luxSatinSweep {
          0% { transform: translateX(-150%) skewX(-22deg); }
          100% { transform: translateX(280%) skewX(-22deg); }
        }
        .lux-float {
          animation: luxFloat 4.6s ease-in-out infinite;
          will-change: transform;
        }
        .lux-float-delayed {
          animation: luxFloat 5.2s ease-in-out 1.5s infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .lux-float,
          .lux-float-delayed {
            animation: none !important;
          }
          .lux-card {
            transition: none !important;
          }
        }
        @media (hover: hover) {
          .lux-card::after {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            width: 42%;
            height: 100%;
            background: linear-gradient(
              90deg,
              transparent,
              rgba(255, 255, 255, 0.72),
              transparent
            );
            transform: translateX(-150%) skewX(-22deg);
            pointer-events: none;
          }
          .lux-card:hover::after {
            animation: luxSatinSweep 0.85s cubic-bezier(0.16, 1, 0.3, 1);
          }
        }
      `}</style>

      {/* Top Razor-Thin Luminous Chameleon Scroll Thread */}
      <div className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[3px] bg-slate-200/40">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left will-change-transform"
          style={{
            transform: "scaleX(0)",
            background:
              "linear-gradient(90deg, #84cc16 0%, #10b981 45%, #0d9488 75%, #06b6d4 100%)",
          }}
        />
      </div>

      <main
        ref={mainRef}
        className="mt-8 space-y-6 overflow-hidden pb-6 text-slate-800 sm:mt-10 sm:space-y-9"
        style={computeChameleonVars(0)}
      >
        {/* 00 — EDUCATOR / THE PERSON BEHIND THE PLATFORM (Renders immediately on load) */}
        <section className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_18px_55px_-40px_rgba(15,23,42,0.22)] sm:rounded-[34px] sm:p-10 lg:p-12">
          {/* Lightweight Radial Ambience (no blur filter) */}
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, var(--cham-glow-soft) 0%, transparent 70%)",
            }}
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, var(--cham-accent-soft) 0%, transparent 70%)",
            }}
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            {/* Left Side - Image & Identity */}
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <SectionLabel>THE PERSON BEHIND THE PLATFORM</SectionLabel>

              {/* Portrait Container */}
              <div className="group relative mt-6">
                <div
                  className="relative flex h-52 w-52 items-center justify-center overflow-hidden rounded-[36px] border-4 border-white bg-slate-100 shadow-[0_16px_40px_-14px_rgba(13,148,136,0.28)] sm:h-64 sm:w-64"
                  style={{
                    background:
                      "linear-gradient(135deg, #ffffff 10%, var(--cham-tint) 100%)",
                  }}
                >
                  <img
                    src={rethishSir}
                    alt="Rethish Sir"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Floating Badge */}
                <div
                  className="absolute -bottom-3 -right-3 rounded-2xl border bg-white px-4 py-2.5 shadow-[0_10px_25px_-8px_rgba(15,23,42,0.15)]"
                  style={{ borderColor: "var(--cham-border)" }}
                >
                  <div
                    className="flex items-center gap-2 text-xs font-bold"
                    style={{ color: "var(--cham-primary)" }}
                  >
                    <GraduationCap size={16} />
                    Educator
                  </div>
                </div>
              </div>

              <h2 className="mt-8 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                Mr. Rethish Mudaliar
              </h2>
              <p className="mt-1 text-sm font-semibold tracking-wide text-slate-500">
                Founder & Science Educator
              </p>
            </div>

            {/* Right Side - The Quote & Message */}
            <div className="relative">
              <div
                className="pointer-events-none absolute -left-6 -top-10 font-serif text-[120px] leading-none opacity-10"
                style={{ color: "var(--cham-primary)" }}
              >
                “
              </div>

              <div className="relative z-10">
                <p className="text-xl font-bold leading-[1.6] tracking-tight text-slate-800 sm:text-2xl sm:leading-[1.6]">
                  “A goal without a deadline is a dream. A deadline without a
                  plan is a wish. A plan without action is just paper. Success
                  begins when consistency brings them all together.”
                </p>

                <div
                  className="mt-8 flex flex-col gap-6 border-t pt-6 sm:flex-row sm:items-end sm:justify-between"
                  style={{ borderColor: "var(--cham-border)" }}
                >
                  <p className="max-w-md text-sm leading-7 text-slate-500">
                    Innovative Science brings together teaching and technology
                    with one simple purpose — making learning easier, more
                    meaningful, and accessible for every student.
                  </p>

                  <div className="flex flex-col items-start sm:items-end">
                    <span
                      className="text-3xl font-semibold italic"
                      style={{
                        fontFamily:
                          '"Brush Script MT", "Segoe Script", cursive',
                        color: "var(--cham-primary)",
                      }}
                    >
                      Mr. Rethish Mudaliar
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 — HERO / INTRODUCTION */}
        <SmoothReveal>
          <section
            className="relative overflow-hidden rounded-[28px] border bg-white px-5 py-8 shadow-[0_22px_65px_-38px_rgba(15,23,42,0.22)] transition-colors duration-300 sm:rounded-[34px] sm:px-10 sm:py-12"
            style={{ borderColor: "var(--cham-border)" }}
          >
            {/* Scroll-Drifting Radial Mesh Orbs (zero blur filter) */}
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full will-change-transform"
              style={{
                background:
                  "radial-gradient(circle, var(--cham-glow-soft) 0%, transparent 70%)",
                transform: "translate3d(0, var(--scroll-drift, 0px), 0)",
              }}
            />

            <div
              className="pointer-events-none absolute -bottom-28 -left-24 h-96 w-96 rounded-full will-change-transform"
              style={{
                background:
                  "radial-gradient(circle, var(--cham-accent-soft) 0%, transparent 70%)",
                transform:
                  "translate3d(0, calc(var(--scroll-drift, 0px) * -1), 0)",
              }}
            />

            {/* Subtle Geometric Prism Facet Watermark */}
            <svg
              className="pointer-events-none absolute right-0 top-0 h-52 w-52 opacity-30"
              viewBox="0 0 200 200"
              fill="none"
            >
              <polygon points="200,0 90,0 200,110" fill="var(--cham-tint)" />
              <polygon points="90,0 145,80 200,110" fill="var(--cham-border)" />
            </svg>

            <div className="relative grid items-center gap-8 md:grid-cols-[1.28fr_0.72fr]">
              <div>
                <SectionLabel>WELCOME TO INNOVATIVE SCIENCE</SectionLabel>

                <h1 className="max-w-xl text-3xl font-black leading-[1.13] tracking-[-0.055em] text-slate-950 sm:text-4xl lg:text-[48px]">
                  Learning science,
                  <span
                    className="block bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(120deg, var(--cham-primary), var(--cham-accent))",
                    }}
                  >
                    made meaningful.
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-[15px]">
                  A smarter learning space where curiosity meets understanding.
                  Explore concepts, practise questions, track your progress and
                  build the confidence to achieve more.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <div
                    className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold shadow-[0_6px_20px_-10px_var(--cham-glow)] transition-colors duration-300"
                    style={{
                      backgroundColor: "var(--cham-tint)",
                      borderColor: "var(--cham-border)",
                      color: "var(--cham-primary)",
                    }}
                  >
                    <Sparkles size={14} />
                    Learn something new every day
                  </div>

                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <Check size={14} style={{ color: "var(--cham-accent)" }} />
                    Learn at your own pace
                  </div>
                </div>
              </div>

              {/* 3D Interactive Chameleon Emblem */}
              <ChameleonSanctuary />
            </div>

            <div className="relative mt-9 border-t border-slate-100/90 pt-5">
              <p className="text-center text-[10px] font-bold uppercase tracking-[0.24em] text-slate-400">
                Curiosity · Understanding · Progress
              </p>
            </div>
          </section>
        </SmoothReveal>

        {/* 02 — VISION & MISSION */}
        <section className="grid gap-4 sm:grid-cols-2">
          <SmoothReveal delay={30}>
            <LuxuryCard
              tinted
              className="h-full rounded-[28px] border p-6 shadow-[0_14px_40px_-30px_rgba(15,23,42,0.18)] md:hover:shadow-[0_22px_50px_-24px_rgba(13,148,136,0.28)] sm:p-8"
            >
              <div className="relative z-10 flex items-center justify-between">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white bg-white shadow-sm"
                  style={{ color: "var(--cham-primary)" }}
                >
                  <Lightbulb size={21} />
                </div>

                <span
                  className="text-[11px] font-bold tracking-[0.2em] opacity-65"
                  style={{ color: "var(--cham-primary)" }}
                >
                  01 / VISION
                </span>
              </div>

              <h3 className="relative z-10 mt-6 text-xl font-extrabold tracking-tight text-slate-900">
                Our Vision
              </h3>

              <p className="relative z-10 mt-3 max-w-sm text-sm leading-7 text-slate-600">
                Making Science Understandable, Interesting and Meaningful for
                Every Student. To create a learning ecosystem where students
                don't just study science but understand how science explains the
                world around them.
              </p>

              <ArrowUpRight
                size={20}
                style={{ color: "var(--cham-primary)" }}
                className="absolute bottom-6 right-6 opacity-45 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </LuxuryCard>
          </SmoothReveal>

          <SmoothReveal delay={70}>
            <LuxuryCard className="h-full rounded-[28px] border border-sky-100/90 bg-[#f6fafe] p-6 shadow-[0_14px_40px_-30px_rgba(15,23,42,0.18)] md:hover:shadow-[0_22px_50px_-24px_rgba(14,116,144,0.24)] sm:p-8">
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white bg-white text-sky-700 shadow-sm">
                  <Target size={21} />
                </div>

                <span className="text-[11px] font-bold tracking-[0.2em] text-sky-700/55">
                  02 / MISSION
                </span>
              </div>

              <h3 className="relative z-10 mt-6 text-xl font-extrabold tracking-tight text-slate-900">
                Our Mission
              </h3>

              <p className="relative z-10 mt-3 max-w-sm text-sm leading-7 text-slate-600">
                To simplify complex scientific concepts, connect textbook
                knowledge with real-world experiences, and help students achieve
                academic excellence through structured objective-based learning
                and continuous practice.
              </p>

              <ArrowUpRight
                size={20}
                className="absolute bottom-6 right-6 text-sky-700/45 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </LuxuryCard>
          </SmoothReveal>
        </section>

        {/* 03 — WHAT WE OFFER */}
        <SmoothReveal>
          <section className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-[0_18px_55px_-40px_rgba(15,23,42,0.22)] sm:rounded-[34px] sm:p-9">
            <SectionTitle
              label="YOUR LEARNING TOOLKIT"
              title="Everything in one learning space."
              description="The right resources and tools to make every study session more productive."
            />

            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {OFFERINGS.map((item, idx) => {
                const Icon = item.icon;

                return (
                  <SmoothReveal
                    key={item.number}
                    delay={Math.min(idx * 25, 100)}
                  >
                    <LuxuryCard className="h-full rounded-[22px] border border-slate-100 bg-[#fcfdfd] p-5 hover:border-teal-200/80 md:hover:shadow-[0_18px_38px_-18px_rgba(13,148,136,0.24)]">
                      <div className="relative z-10 flex items-center justify-between">
                        <div
                          className="flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                          style={{
                            backgroundColor: "var(--cham-tint)",
                            color: "var(--cham-primary)",
                          }}
                        >
                          <Icon size={19} strokeWidth={1.8} />
                        </div>

                        <span className="text-[10px] font-bold tracking-[0.2em] text-slate-300 transition-colors group-hover:text-slate-400">
                          {item.number}
                        </span>
                      </div>

                      <h3 className="relative z-10 mt-5 text-[13.5px] font-extrabold text-slate-800">
                        {item.title}
                      </h3>

                      <p className="relative z-10 mt-2 text-xs leading-6 text-slate-500">
                        {item.description}
                      </p>

                      {/* Luminous Chameleon Bottom Line */}
                      <div
                        className="absolute bottom-0 left-0 h-[2.5px] w-0 transition-all duration-300 ease-out group-hover:w-full"
                        style={{
                          background:
                            "linear-gradient(90deg, var(--cham-accent), var(--cham-primary))",
                        }}
                      />
                    </LuxuryCard>
                  </SmoothReveal>
                );
              })}
            </div>
          </section>
        </SmoothReveal>

        {/* 04 — LEARNING JOURNEY */}
        <SmoothReveal>
          <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-[#fbfcfc] p-5 sm:rounded-[34px] sm:p-9">
            <SectionTitle
              label="A BETTER WAY TO LEARN"
              title="Four steps. One learning journey."
              description="A simple approach that turns everyday learning into continuous progress."
            />

            <div className="relative mt-9 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {APPROACH_STEPS.map((step, index) => {
                const Icon = step.icon;

                return (
                  <SmoothReveal key={step.number} delay={index * 35}>
                    <LuxuryCard className="h-full rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_10px_30px_-24px_rgba(15,23,42,0.18)] hover:border-teal-200 md:hover:shadow-[0_20px_42px_-22px_rgba(13,148,136,0.22)]">
                      <div className="relative z-10 flex items-center justify-between">
                        <div
                          className="flex h-11 w-11 items-center justify-center rounded-2xl"
                          style={{
                            backgroundColor: "var(--cham-tint)",
                            color: "var(--cham-primary)",
                          }}
                        >
                          <Icon size={21} strokeWidth={1.7} />
                        </div>

                        <span className="text-2xl font-black tracking-tighter text-slate-100 transition-colors group-hover:text-slate-200">
                          {step.number}
                        </span>
                      </div>

                      <h3 className="relative z-10 mt-6 text-lg font-extrabold text-slate-900">
                        {step.title}
                      </h3>

                      <p className="relative z-10 mt-2 text-xs leading-6 text-slate-500">
                        {step.text}
                      </p>

                      {index !== APPROACH_STEPS.length - 1 && (
                        <ArrowRight
                          size={16}
                          style={{ color: "var(--cham-accent)" }}
                          className="absolute -right-2.5 top-1/2 z-20 hidden -translate-y-1/2 lg:block"
                        />
                      )}
                    </LuxuryCard>
                  </SmoothReveal>
                );
              })}
            </div>
          </section>
        </SmoothReveal>

        {/* 05 — WHY CHOOSE US */}
        <SmoothReveal>
          <section className="grid gap-7 overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-[0_18px_55px_-40px_rgba(15,23,42,0.22)] sm:rounded-[34px] sm:p-9 md:grid-cols-[0.85fr_1.15fr] md:items-center">
            <div>
              <SectionLabel>THE INNOVATIVE DIFFERENCE</SectionLabel>

              <h2 className="text-3xl font-black leading-tight tracking-[-0.05em] text-slate-900 sm:text-4xl">
                Designed for
                <span
                  className="block transition-colors duration-300"
                  style={{ color: "var(--cham-primary)" }}
                >
                  better learning.
                </span>
              </h2>

              <p className="mt-4 max-w-sm text-sm leading-7 text-slate-500">
                Learning becomes more effective when everything you need is
                organized, accessible and easy to understand.
              </p>

              <div
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold transition-colors duration-300"
                style={{ color: "var(--cham-primary)" }}
              >
                <Sparkles size={15} />A learning experience that grows with you
              </div>
            </div>

            <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
              {WHY_CHOOSE.map((item, idx) => (
                <SmoothReveal key={item} delay={Math.min(idx * 20, 80)}>
                  <div className="group flex items-start gap-3 border-b border-slate-100 pb-3.5 transition-transform duration-300 hover:translate-x-1">
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: "var(--cham-tint)",
                        color: "var(--cham-primary)",
                      }}
                    >
                      <Check size={13} strokeWidth={2.5} />
                    </span>

                    <span className="text-[13px] font-semibold leading-6 text-slate-700">
                      {item}
                    </span>
                  </div>
                </SmoothReveal>
              ))}
            </div>
          </section>
        </SmoothReveal>

        {/* 07 — FAQ */}
        <SmoothReveal>
          <section className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-[0_18px_55px_-40px_rgba(15,23,42,0.22)] sm:rounded-[34px] sm:p-9">
            <div className="grid gap-6 md:grid-cols-[0.7fr_1.3fr]">
              <div>
                <SectionLabel>GOOD TO KNOW</SectionLabel>

                <h2 className="text-3xl font-black tracking-[-0.05em] text-slate-900">
                  Questions?
                  <span
                    className="block transition-colors duration-300"
                    style={{ color: "var(--cham-primary)" }}
                  >
                    We've got answers.
                  </span>
                </h2>

                <p className="mt-4 max-w-xs text-sm leading-7 text-slate-500">
                  Find answers to common questions about learning with
                  Innovative Science.
                </p>

                <div
                  className="mt-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold"
                  style={{
                    backgroundColor: "var(--cham-tint)",
                    borderColor: "var(--cham-border)",
                    color: "var(--cham-primary)",
                  }}
                >
                  <CircleHelp size={14} />
                  Student help centre
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {FAQS.map((faq, index) => {
                  const isOpen = openFaq === index;

                  return (
                    <div key={faq.q} className="py-1">
                      <button
                        type="button"
                        onClick={() => toggleFaq(index)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left outline-none"
                      >
                        <span
                          className="text-sm font-bold transition-colors duration-300"
                          style={{
                            color: isOpen ? "var(--cham-primary)" : "#1e293b",
                          }}
                        >
                          {faq.q}
                        </span>

                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                            isOpen
                              ? "rotate-180 text-white shadow-sm"
                              : "bg-slate-100 text-slate-500"
                          }`}
                          style={
                            isOpen
                              ? { backgroundColor: "var(--cham-primary)" }
                              : undefined
                          }
                        >
                          <ChevronDown size={15} />
                        </span>
                      </button>

                      <div
                        id={`faq-panel-${index}`}
                        hidden={!isOpen}
                        className="pb-4 pr-8 text-[13px] leading-7 text-slate-500"
                      >
                        {faq.a}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </SmoothReveal>

        {/* 08 — CLOSING BRAND SANCTUARY */}
        <SmoothReveal>
          <section
            className="lux-card relative overflow-hidden rounded-[28px] border px-5 py-10 text-center shadow-[0_20px_60px_-38px_rgba(13,148,136,0.24)] sm:rounded-[34px] sm:px-9 sm:py-14"
            style={{
              borderColor: "var(--cham-border)",
              background:
                "linear-gradient(135deg, var(--cham-tint) 0%, #ffffff 52%, #f0f7fc 100%)",
            }}
          >
            <div
              className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, var(--cham-glow-soft) 0%, transparent 70%)",
              }}
            />

            <div
              className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(186, 230, 253, 0.35) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10">
              {/* Full Transparent Brand Logo Crest */}
              <div
                className="mx-auto flex h-24 w-24 items-center justify-center rounded-[28px] border bg-black p-3 shadow-[0_16px_38px_-14px_rgba(13,148,136,0.25)] sm:h-28 sm:w-28"
                style={{ borderColor: "var(--cham-border)" }}
              >
                <img
                  src={fullLogo}
                  alt="Innovative Science Logo"
                  decoding="async"
                  className="lux-float h-full w-full object-contain"
                  style={{
                    filter: "hue-rotate(var(--cham-hue, 0deg))",
                  }}
                />
              </div>

              <p
                className="mt-6 text-[10px] font-extrabold uppercase tracking-[0.24em]"
                style={{ color: "var(--cham-primary)" }}
              >
                YOUR JOURNEY STARTS HERE
              </p>

              <h2 className="mt-3 text-2xl font-black tracking-[-0.05em] text-slate-900 sm:text-3xl">
                Every question makes you better.
              </h2>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-500">
                Learn with curiosity. Practice with consistency. Grow with
                confidence.
              </p>

              <div
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border bg-white px-4 py-2 text-xs font-bold shadow-xs"
                style={{
                  borderColor: "var(--cham-border)",
                  color: "var(--cham-primary)",
                }}
              >
                Keep Learning
                <ArrowDownRight size={15} />
              </div>
            </div>
          </section>
        </SmoothReveal>
      </main>
    </>
  );
};

export default HomepageWebinfo;