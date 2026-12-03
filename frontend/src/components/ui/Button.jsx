import { motion, useReducedMotion } from "framer-motion";
import { LoaderCircle } from "lucide-react";
import { cn } from "../../lib/utils";

const variants = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary-hover shadow-sm",

  secondary: "bg-surface-secondary text-foreground hover:bg-surface-hover",

  outline:
    "border border-border bg-surface text-foreground hover:bg-surface-hover",

  ghost: "text-muted-foreground hover:bg-surface-hover hover:text-foreground",

  destructive:
    "bg-destructive text-white dark:text-background hover:opacity-90",

  soft: "bg-primary-soft text-primary hover:opacity-80",
};

const sizes = {
  sm: "h-9 px-3 text-xs",
  md: "h-11 px-4 text-sm",
  lg: "h-12 px-6 text-sm",
  icon: "h-10 w-10",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className,
  type = "button",
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      whileHover={disabled || loading || reduceMotion ? undefined : { y: -1 }}
      whileTap={
        disabled || loading || reduceMotion ? undefined : { scale: 0.97 }
      }
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        "gap-2 rounded-xl font-semibold",
        "transition-colors duration-200",
        "disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {loading && <LoaderCircle size={17} className="animate-spin" />}

      {children}
    </motion.button>
  );
}
