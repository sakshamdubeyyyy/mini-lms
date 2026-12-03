import { Outlet, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  GraduationCap,
  BookOpen,
  Trophy,
  ChartNoAxesCombined,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import ThemeToggle from "../components/ui/ThemeToggle";

import PageTransition from "../components/animation/PageTransition";

const features = [
  {
    icon: BookOpen,
    title: "Learn at your own pace",
    description: "Explore courses designed for your growth.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Track your progress",
    description: "Build momentum with every completed lesson.",
  },
  {
    icon: Trophy,
    title: "Master your skills",
    description: "Challenge yourself with interactive assessments.",
  },
];

export default function AuthLayout() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="grid min-h-dvh bg-background
                 text-foreground lg:grid-cols-2"
    >
      {/* Brand showcase */}

      <section
        className="brand-gradient relative m-3 hidden
                   overflow-hidden rounded-[2rem] p-12
                   text-white lg:flex lg:flex-col
                   lg:justify-between xl:p-16"
      >
        <div
          aria-hidden="true"
          className="dot-pattern pointer-events-none
                     absolute inset-0 opacity-[0.08]"
        />

        <div
          aria-hidden="true"
          className="absolute -right-32 -top-32 h-96 w-96
                     rounded-full bg-white/10 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-20 h-96 w-96
                     rounded-full bg-violet-400/30 blur-3xl"
        />

        <div className="relative z-10 flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center
                       rounded-2xl border border-white/20
                       bg-white/10 backdrop-blur-xl"
          >
            <GraduationCap size={28} />
          </div>

          <div>
            <p className="text-xl font-bold tracking-tight">Mini LMS</p>

            <p className="text-xs text-indigo-100">Your learning workspace</p>
          </div>
        </div>

        <div className="relative z-10 my-16">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div
              className="mb-6 inline-flex items-center gap-2
                         rounded-full border border-white/20
                         bg-white/10 px-4 py-2 text-xs
                         font-medium backdrop-blur-lg"
            >
              <Sparkles size={14} />
              Your future starts here
            </div>

            <h1
              className="max-w-xl text-5xl font-bold
                         leading-[1.1] tracking-tight xl:text-6xl"
            >
              Learn without limits.
              <span className="block text-indigo-200">Grow with purpose.</span>
            </h1>

            <p className="mt-6 max-w-md text-lg leading-8 text-indigo-100">
              A modern learning experience built around your goals, your
              progress, and your potential.
            </p>
          </motion.div>

          <div className="mt-12 space-y-6">
            {features.map(({ icon: Icon, title, description }, index) => (
              <motion.div
                key={title}
                initial={reduceMotion ? false : { opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: reduceMotion ? 0 : 0.15 + index * 0.1,
                }}
                className="flex items-center gap-4"
              >
                <div
                  className="flex h-12 w-12 shrink-0
                             items-center justify-center
                             rounded-xl border border-white/15
                             bg-white/10"
                >
                  <Icon size={22} />
                </div>

                <div>
                  <p className="font-semibold">{title}</p>

                  <p className="mt-1 text-sm text-indigo-100">{description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div
          className="relative z-10 flex items-center gap-2
                     text-sm text-indigo-100"
        >
          <CheckCircle2 size={17} />
          Designed for continuous learning.
        </div>
      </section>

      {/* Authentication forms */}

      <section className="flex min-w-0 flex-col">
        <header className="flex items-center justify-between p-5 sm:p-8">
          <div className="flex items-center gap-2 lg:invisible">
            <div
              className="brand-gradient flex h-10 w-10
                         items-center justify-center
                         rounded-xl text-white"
            >
              <GraduationCap size={23} />
            </div>

            <span className="font-bold tracking-tight">Mini LMS</span>
          </div>

          <ThemeToggle />
        </header>

        <div
          className="flex flex-1 items-center justify-center
                     px-5 py-10 sm:px-10"
        >
          <PageTransition key={location.pathname} className="w-full max-w-md">
            <Outlet />
          </PageTransition>
        </div>

        <footer
          className="px-6 py-6 text-center text-xs
                     text-muted-foreground"
        >
          © {new Date().getFullYear()} Mini LMS. Learn something new every day.
        </footer>
      </section>
    </div>
  );
}
