
import { useState } from "react";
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
    a: "Yes! Students can directly learn Science 1 and Science 2 online/offline from Rethish Sir through structured lessons, concept-based explanations, doubt-solving sessions and exam-oriented preparation.for contact: +91 7304930375",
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

const SectionLabel = ({ children }) => (
  <div className="mb-3 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-teal-700">
    <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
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

  const toggleFaq = (index) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  return (
    <main className="mt-8 space-y-6 overflow-hidden pb-4 text-slate-800 sm:mt-10 sm:space-y-9">

      {/* 01 — ABOUT / INTRODUCTION */}

      <section className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white px-5 py-8 shadow-[0_15px_55px_-40px_rgba(15,23,42,0.25)] sm:rounded-[32px] sm:px-9 sm:py-11">

        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-teal-100/50 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-sky-100/50 blur-3xl" />

        <div className="relative grid items-center gap-8 md:grid-cols-[1.3fr_0.7fr]">

          <div>
            <SectionLabel>WELCOME TO INNOVATIVE SCIENCE</SectionLabel>

            <h1 className="max-w-xl text-3xl font-black leading-[1.15] tracking-[-0.055em] text-slate-950 sm:text-4xl lg:text-[46px]">
              Learning science,
              <span className="block text-teal-700">
                made meaningful.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-[15px]">
              A smarter learning space where curiosity meets understanding.
              Explore concepts, practise questions, track your progress and
              build the confidence to achieve more.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-3.5 py-2 text-xs font-bold text-teal-800">
                <Sparkles size={14} />
                Learn something new every day
              </div>

              <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
                <Check size={14} className="text-teal-600" />
                Learn at your own pace
              </div>
            </div>
          </div>

          {/* Decorative learning illustration */}

          <div className="relative mx-auto flex h-48 w-full max-w-[260px] items-center justify-center sm:h-56">

            <div className="absolute h-40 w-40 rounded-full border border-dashed border-teal-200 sm:h-48 sm:w-48" />

            <div className="absolute h-32 w-32 rounded-full bg-gradient-to-br from-teal-50 to-sky-100 sm:h-40 sm:w-40" />

            <div className="relative flex h-24 w-24 items-center justify-center rounded-[28px] border border-white bg-white shadow-[0_15px_45px_-15px_rgba(13,148,136,0.3)] sm:h-28 sm:w-28 sm:rounded-[32px]">
              <Microscope size={46} strokeWidth={1.4} className="text-teal-700" />
            </div>

            <div className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-lg">
              <Lightbulb size={20} className="text-amber-500" />
            </div>

            <div className="absolute bottom-3 left-1 flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-lg">
              <Brain size={20} className="text-sky-600" />
            </div>

            <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-teal-100 bg-teal-50 text-teal-700">
              <Sparkles size={16} />
            </div>

          </div>
        </div>

        <div className="relative mt-8 border-t border-slate-100 pt-5">
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            Curiosity · Understanding · Progress
          </p>
        </div>
      </section>


      {/* 02 — VISION & MISSION */}

      <section className="grid gap-4 sm:grid-cols-2">

        <div className="group relative overflow-hidden rounded-[26px] border border-teal-100 bg-[#f5fbf9] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7">

          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-teal-700 shadow-sm">
              <Lightbulb size={21} />
            </div>

            <span className="text-[11px] font-bold tracking-widest text-teal-700/50">
              01 / VISION
            </span>
          </div>

          <h3 className="mt-6 text-xl font-extrabold tracking-tight text-slate-900">
            Our Vision
          </h3>

          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">
            Making Science Understandable, Interesting and Meaningful for Every Student.To create a learning ecosystem where students don't just study science but understand how science explains the world around them.
          </p>

          <ArrowUpRight
            size={20}
            className="absolute bottom-6 right-6 text-teal-700/40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </div>

        <div className="group relative overflow-hidden rounded-[26px] border border-sky-100 bg-[#f5f9fd] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7">

          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sky-700 shadow-sm">
              <Target size={21} />
            </div>

            <span className="text-[11px] font-bold tracking-widest text-sky-700/50">
              02 / MISSION
            </span>
          </div>

          <h3 className="mt-6 text-xl font-extrabold tracking-tight text-slate-900">
            Our Mission
          </h3>

          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">
            To simplify complex scientific concepts, connect textbook knowledge with real-world experiences, and help students achieve academic excellence through structured objective-based learning and continuous practice.
          </p>

          <ArrowUpRight
            size={20}
            className="absolute bottom-6 right-6 text-sky-700/40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </div>

      </section>


      {/* 03 — WHAT WE OFFER */}

      <section className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-[0_15px_50px_-42px_rgba(15,23,42,0.25)] sm:rounded-[32px] sm:p-8">

        <SectionTitle
          label="YOUR LEARNING TOOLKIT"
          title="Everything in one learning space."
          description="The right resources and tools to make every study session more productive."
        />

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

          {OFFERINGS.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="group relative overflow-hidden rounded-[20px] border border-slate-100 bg-[#fcfdfd] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-[#f5fbf9] hover:shadow-[0_12px_30px_-18px_rgba(13,148,136,0.25)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-100">
                    <Icon size={19} strokeWidth={1.8} />
                  </div>

                  <span className="text-[10px] font-bold tracking-widest text-slate-300">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-5 text-[13px] font-extrabold text-slate-800">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-500">
                  {item.description}
                </p>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-teal-500 transition-all duration-300 group-hover:w-full" />
              </div>
            );
          })}

        </div>
      </section>


      {/* 04 — LEARNING JOURNEY */}

      <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-[#fbfcfc] p-5 sm:rounded-[32px] sm:p-8">

        <SectionTitle
          label="A BETTER WAY TO LEARN"
          title="Four steps. One learning journey."
          description="A simple approach that turns everyday learning into continuous progress."
        />

        <div className="relative mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

          {APPROACH_STEPS.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative rounded-[22px] border border-slate-200/80 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  <span className="text-2xl font-black tracking-tighter text-slate-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-500">
                  {step.text}
                </p>

                {index !== APPROACH_STEPS.length - 1 && (
                  <ArrowRight
                    size={16}
                    className="absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 text-teal-500 lg:block"
                  />
                )}
              </div>
            );
          })}

        </div>
      </section>


      {/* 05 — WHY CHOOSE US */}

      <section className="grid gap-7 overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-5 sm:rounded-[32px] sm:p-8 md:grid-cols-[0.85fr_1.15fr] md:items-center">

        <div>
          <SectionLabel>THE INNOVATIVE DIFFERENCE</SectionLabel>

          <h2 className="text-3xl font-black leading-tight tracking-[-0.05em] text-slate-900 sm:text-4xl">
            Designed for
            <span className="block text-teal-700">
              better learning.
            </span>
          </h2>

          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-500">
            Learning becomes more effective when everything you need is
            organized, accessible and easy to understand.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-teal-700">
            <Sparkles size={15} />
            A learning experience that grows with you
          </div>
        </div>

        <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">

          {WHY_CHOOSE.map((item, index) => (
            <div
              key={item}
              className="flex items-start gap-3 border-b border-slate-100 pb-3"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                <Check size={13} strokeWidth={2.5} />
              </span>

              <span className="text-[13px] font-semibold leading-6 text-slate-700">
                {item}
              </span>
            </div>
          ))}

        </div>
      </section>


      {/* 06 — EDUCATOR */}

      <section className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-[0_15px_50px_-42px_rgba(15,23,42,0.25)] sm:rounded-[32px] sm:p-8">

        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-teal-50 blur-3xl" />

        <div className="relative grid items-center gap-7 md:grid-cols-[1fr_1fr]">

          <div>
            <SectionLabel>THE PERSON BEHIND THE PLATFORM</SectionLabel>

            <div className="flex items-center gap-4">

              <div className="flex h-[66px] w-[66px] shrink-0 items-center justify-center rounded-[23px] bg-gradient-to-br from-teal-600 to-teal-800 text-2xl font-black text-white shadow-lg shadow-teal-900/15">
                R
              </div>

              <div>
                <h2 className="text-xl font-black tracking-tight text-slate-900">
                  Rethish Sir
                </h2>

                <p className="mt-1 text-xs font-semibold text-slate-500">
                  Educator 
                </p>

                <div className="mt-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-teal-700">
                  <GraduationCap size={13} />
                  Teaching through understanding
                </div>
              </div>

            </div>

            <p className="mt-6 text-sm leading-7 text-slate-500">
              Innovative Science brings together teaching and technology
              with one simple purpose — making learning easier for every
              student.
            </p>
          </div>

          <div className="relative rounded-[24px] border border-teal-100 bg-[#f5fbf9] p-6 sm:p-7">

            <Sparkles size={20} className="text-teal-600" />

            <p className="mt-5 text-lg font-bold leading-8 tracking-tight text-slate-800 sm:text-xl">
              "Making science easier to understand through simple
              explanations, structured learning and consistent practice."
            </p>

            <div className="mt-5 flex items-center justify-between border-t border-teal-100 pt-4">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-teal-700">
                Rethish Sir
              </span>

              <ArrowUpRight size={17} className="text-teal-600" />
            </div>

          </div>

        </div>
      </section>


      {/* 07 — FAQ */}

      <section className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-[0_15px_50px_-42px_rgba(15,23,42,0.25)] sm:rounded-[32px] sm:p-8">

        <div className="grid gap-6 md:grid-cols-[0.7fr_1.3fr]">

          <div>
            <SectionLabel>GOOD TO KNOW</SectionLabel>

            <h2 className="text-3xl font-black tracking-[-0.05em] text-slate-900">
              Questions?
              <span className="block text-teal-700">
                We've got answers.
              </span>
            </h2>

            <p className="mt-4 max-w-xs text-sm leading-7 text-slate-500">
              Find answers to common questions about learning with
              Innovative Science.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-2 text-xs font-bold text-teal-800">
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
                    <span className={`text-sm font-bold transition-colors ${
                      isOpen ? "text-teal-800" : "text-slate-800"
                    }`}>
                      {faq.q}
                    </span>

                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-teal-600 text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}>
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


      {/* 08 — CLOSING SECTION */}

      <section className="relative overflow-hidden rounded-[28px] border border-teal-100 bg-gradient-to-br from-[#f0faf7] via-white to-[#f0f7fc] px-5 py-9 text-center sm:rounded-[32px] sm:px-8 sm:py-12">

        <div className="pointer-events-none absolute -left-16 -top-20 h-48 w-48 rounded-full bg-teal-100/50 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-20 -right-16 h-48 w-48 rounded-full bg-sky-100/60 blur-3xl" />

        <div className="relative">

          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-teal-100 bg-white text-teal-700 shadow-sm">
            <GraduationCap size={23} />
          </div>

          <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.22em] text-teal-700">
            YOUR JOURNEY STARTS HERE
          </p>

          <h2 className="mt-3 text-2xl font-black tracking-[-0.05em] text-slate-900 sm:text-3xl">
            Every question makes you better.
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-500">
            Learn with curiosity. Practice with consistency.
            Grow with confidence.
          </p>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs font-bold text-teal-700">
            Keep Learning
            <ArrowDownRight size={15} />
          </div>

        </div>
      </section>

    </main>
  );
};

export default HomepageWebinfo;
