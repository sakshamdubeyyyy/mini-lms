import { Sun, Moon, Monitor } from "lucide-react";
import { motion } from "framer-motion";

import { useTheme } from "../../hooks/useTheme";
import { cn } from "../../lib/utils";

const options = [
  {
    value: "light",
    label: "Light mode",
    icon: Sun,
  },
  {
    value: "dark",
    label: "Dark mode",
    icon: Moon,
  },
  {
    value: "system",
    label: "System theme",
    icon: Monitor,
  },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="inline-flex items-center gap-1 rounded-xl
                 border border-border bg-surface-secondary p-1"
    >
      {options.map(({ value, label, icon: Icon }) => (
        <motion.button
          key={value}
          type="button"
          title={label}
          aria-label={label}
          aria-pressed={theme === value}
          onClick={() => setTheme(value)}
          whileTap={{ scale: 0.92 }}
          className={cn(
            "flex h-8 w-8 items-center justify-center",
            "rounded-lg transition-colors duration-200",
            theme === value
              ? "bg-surface text-primary shadow-card"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Icon size={16} strokeWidth={1.8} />
        </motion.button>
      ))}
    </div>
  );
}
