import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../../lib/utils";

export default function Card({
  children,
  className,
  interactive = false,
  ...props
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      {...props}
      whileHover={interactive && !reduced ? { y: -3 } : undefined}
      className={cn(
        "rounded-2xl border border-border bg-surface shadow-card",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
