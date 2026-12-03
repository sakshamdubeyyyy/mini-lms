export const smoothTransition = {
  duration: 0.35,
  ease: [0.22, 1, 0.36, 1],
};

export const springTransition = {
  type: "spring",
  stiffness: 300,
  damping: 28,
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: smoothTransition,
  },
};

export const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: smoothTransition,
  },
};

export const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: springTransition,
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.15 },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.03,
    },
  },
};

export const pageTransition = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: smoothTransition,
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.15 },
  },
};

export const slideInLeft = {
  hidden: { x: "-100%" },
  visible: {
    x: 0,
    transition: springTransition,
  },
  exit: {
    x: "-100%",
    transition: { duration: 0.2 },
  },
};

export const hoverLift = {
  y: -4,
  transition: springTransition,
};

export const tapScale = {
  scale: 0.97,
};
