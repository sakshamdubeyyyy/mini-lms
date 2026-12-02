import { Outlet } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export default function AuthLayout() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div
        className="hidden lg:flex flex-col
        justify-center bg-slate-950 text-white p-16"
      >
        <GraduationCap size={48} />

        <h1 className="text-5xl font-bold mt-8">Learn without limits.</h1>

        <p className="text-slate-400 mt-6 text-lg">
          Discover courses, develop new skills and track your learning journey.
        </p>
      </div>

      <div
        className="flex items-center
        justify-center p-8 bg-slate-50"
      >
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md"
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  );
}
