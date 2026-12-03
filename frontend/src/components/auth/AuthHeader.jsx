import { motion } from "framer-motion";
import { fadeInUp } from "../../lib/animations";

export default function AuthHeader({
  icon: Icon,
  eyebrow,
  title,
  description,
}) {
  return (
    <motion.div variants={fadeInUp} className="mb-8">
      {Icon && (
        <div
          className="mb-6 flex h-14 w-14 items-center
                     justify-center rounded-2xl border
                     border-primary/10 bg-primary-soft
                     text-primary"
        >
          <Icon size={27} strokeWidth={1.7} />
        </div>
      )}

      {eyebrow && (
        <p
          className="mb-3 text-xs font-semibold uppercase
                     tracking-[0.18em] text-primary"
        >
          {eyebrow}
        </p>
      )}

      <h1
        className="text-3xl font-bold tracking-tight
                   text-foreground sm:text-4xl"
      >
        {title}
      </h1>

      <p
        className="mt-3 text-sm leading-relaxed
                   text-muted-foreground"
      >
        {description}
      </p>
    </motion.div>
  );
}
