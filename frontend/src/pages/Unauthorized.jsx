import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldAlert, ArrowLeft, LayoutDashboard } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { fadeInUp, staggerContainer } from "../lib/animations";

export default function Unauthorized() {
  const { isAdmin } = useAuth();

  const dashboardPath = isAdmin ? "/admin/dashboard" : "/student/dashboard";

  return (
    <main
      className="flex min-h-[75vh] items-center
                 justify-center bg-background p-6"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="w-full max-w-lg text-center"
      >
        <motion.div
          variants={fadeInUp}
          className="relative mx-auto mb-8
                     flex h-28 w-28 items-center
                     justify-center rounded-[2rem]
                     border border-destructive/15
                     bg-destructive-soft text-destructive"
        >
          <ShieldAlert size={48} strokeWidth={1.5} />

          <span
            className="absolute -bottom-2 -right-2
                       rounded-xl border border-border
                       bg-surface px-3 py-1.5 text-sm
                       font-bold text-destructive shadow-card"
          >
            403
          </span>
        </motion.div>

        <motion.p
          variants={fadeInUp}
          className="mb-3 text-xs font-semibold
                     uppercase tracking-[0.2em] text-destructive"
        >
          Access restricted
        </motion.p>

        <motion.h1
          variants={fadeInUp}
          className="text-3xl font-bold tracking-tight
                     text-foreground sm:text-4xl"
        >
          You don't have access.
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-4 max-w-sm text-sm
                     leading-7 text-muted-foreground"
        >
          Your current account doesn't have the required permissions to access
          this page. You can return to your dashboard to continue.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="mt-8 flex flex-wrap
                     justify-center gap-3"
        >
          <Link
            to={dashboardPath}
            className="inline-flex items-center gap-2
                       rounded-xl bg-primary px-5 py-3
                       text-sm font-semibold
                       text-primary-foreground
                       shadow-glow transition-colors
                       hover:bg-primary-hover"
          >
            <LayoutDashboard size={17} />
            Return to dashboard
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2
                       rounded-xl border border-border
                       bg-surface px-5 py-3 text-sm
                       font-medium text-foreground
                       transition-colors hover:bg-surface-hover"
          >
            <ArrowLeft size={17} />
            Home
          </Link>
        </motion.div>
      </motion.div>
    </main>
  );
}
