import { motion } from "framer-motion";
import { LoaderCircle } from "lucide-react";
import { cn } from "../../lib/utils";

export default function LoadingSpinner({ message = "Loading...", className }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      role="status"
      className={cn(
        "flex flex-col items-center justify-center",
        "gap-4 py-16",
        className,
      )}
    >
      <div
        className="flex h-14 w-14 items-center
                   justify-center rounded-2xl
                   bg-primary-soft text-primary"
      >
        <LoaderCircle size={27} strokeWidth={2} className="animate-spin" />
      </div>

      <p className="text-sm font-medium text-muted-foreground">{message}</p>
    </motion.div>
  );
}
