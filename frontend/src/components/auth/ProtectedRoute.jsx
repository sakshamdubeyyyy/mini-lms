import { Navigate, Outlet } from "react-router-dom";
import { motion } from "framer-motion";

import { GraduationCap, LoaderCircle } from "lucide-react";

import { useAuth } from "../../hooks/useAuth";

export default function ProtectedRoute({ allowedRoles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div
        role="status"
        className="flex min-h-dvh flex-col items-center
                   justify-center gap-5 bg-background
                   text-foreground"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="brand-gradient flex h-16 w-16
                     items-center justify-center
                     rounded-2xl text-white shadow-glow"
        >
          <GraduationCap size={34} />
        </motion.div>

        <div className="text-center">
          <h2 className="text-lg font-semibold">Preparing your workspace</h2>

          <p
            className="mt-2 flex items-center justify-center
                       gap-2 text-sm text-muted-foreground"
          >
            <LoaderCircle size={15} className="animate-spin" />
            Just a moment...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
