import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";

import { cn } from "../../lib/utils";

const requirements = [
  {
    label: "At least 8 characters",
    test: (value) => value.length >= 8,
  },
  {
    label: "An uppercase letter",
    test: (value) => /[A-Z]/.test(value),
  },
  {
    label: "A lowercase letter",
    test: (value) => /[a-z]/.test(value),
  },
  {
    label: "A number",
    test: (value) => /\d/.test(value),
  },
  {
    label: "A special character",
    test: (value) => /[^A-Za-z0-9\s]/.test(value),
  },
];

export default function PasswordStrength({ password = "" }) {
  const score = requirements.filter(({ test }) => test(password)).length;

  const strength = score <= 2 ? "Weak" : score <= 4 ? "Moderate" : "Strong";

  const strengthColor =
    score <= 2 ? "bg-destructive" : score <= 4 ? "bg-warning" : "bg-success";

  const textColor =
    score <= 2
      ? "text-destructive"
      : score <= 4
        ? "text-warning"
        : "text-success";

  return (
    <AnimatePresence initial={false}>
      {password.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden"
        >
          <div className="space-y-3 rounded-xl bg-surface-secondary p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">
                Password strength
              </p>

              <span className={cn("text-xs font-semibold", textColor)}>
                {strength}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              {Array.from({ length: 5 }, (_, index) => (
                <motion.div
                  key={index}
                  className={cn(
                    "h-1.5 rounded-full transition-colors",
                    index < score ? strengthColor : "bg-input-border",
                  )}
                />
              ))}
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {requirements.map(({ label, test }) => {
                const passed = test(password);

                const Icon = passed ? CheckCircle2 : Circle;

                return (
                  <div
                    key={label}
                    className={cn(
                      "flex items-center gap-2 text-xs",
                      passed ? "text-success" : "text-muted-foreground",
                    )}
                  >
                    <Icon size={13} className="shrink-0" />
                    {label}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
