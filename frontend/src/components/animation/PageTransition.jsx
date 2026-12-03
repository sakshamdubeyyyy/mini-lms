import { motion, useReducedMotion } from "framer-motion";

import { pageTransition } from "../../lib/animations";
import { cn } from "../../lib/utils";

export default function PageTransition({ children, className }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={reduceMotion ? undefined : pageTransition}
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      exit="exit"
      className={cn("min-w-0", className)}
    >
      {children}
    </motion.div>
  );
}
