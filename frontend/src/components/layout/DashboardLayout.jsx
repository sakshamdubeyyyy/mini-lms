import { useEffect, useRef, useState } from "react";

import { useLocation, useOutlet } from "react-router-dom";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import { X } from "lucide-react";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

import PageTransition from "../animation/PageTransition";

export default function DashboardLayout() {
  const location = useLocation();
  const outlet = useOutlet();

  const dialogRef = useRef(null);
  const mainRef = useRef(null);

  const reduceMotion = useReducedMotion();

  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem("lms-sidebar-collapsed") === "true";
    } catch {
      return false;
    }
  });

  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("lms-sidebar-collapsed", String(collapsed));
    } catch {}
  }, [collapsed]);

  useEffect(() => {
    setMobileOpen(false);
    mainRef.current?.scrollTo({ top: 0 });
  }, [location.pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (mobileOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileOpen]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");

    const handleResize = (event) => {
      if (event.matches) {
        setMobileOpen(false);
      }
    };

    media.addEventListener("change", handleResize);

    return () => {
      media.removeEventListener("change", handleResize);
    };
  }, []);

  return (
    <div
      className="flex h-dvh overflow-hidden
                 bg-background text-foreground"
    >
      <a
        href="#workspace-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:p-3"
      >
        Skip to content
      </a>
      {/* Desktop sidebar */}

      <motion.aside
        initial={false}
        animate={{
          width: collapsed ? 80 : 260,
        }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                type: "spring",
                stiffness: 300,
                damping: 32,
              }
        }
        className="hidden h-full shrink-0 lg:block"
      >
        <Sidebar
          collapsed={collapsed}
          onCollapse={() => setCollapsed((previous) => !previous)}
        />
      </motion.aside>

      {/* Accessible mobile sidebar */}

      <dialog
        id="mobile-navigation"
        ref={dialogRef}
        aria-label="Mobile navigation"
        onClose={() => setMobileOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setMobileOpen(false);
          }
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none
                   w-full max-w-none border-0 bg-transparent
                   p-0 text-foreground backdrop:bg-black/50"
      >
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={reduceMotion ? false : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
              className="relative h-full w-[280px]
                         max-w-[85vw] shadow-elevated"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation"
                className="absolute right-3 top-7 z-10
                           rounded-lg p-1.5 text-muted-foreground
                           hover:bg-surface-hover"
              >
                <X size={18} />
              </button>

              <Sidebar onNavigate={() => setMobileOpen(false)} />
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>

      {/* Main workspace */}

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          mobileOpen={mobileOpen}
          onMenuClick={() => setMobileOpen(true)}
        />

        <div
          id="workspace-content"
          tabIndex={-1}
          ref={mainRef}
          className="min-h-0 min-w-0 flex-1 overflow-y-auto"
        >
          <PageTransition key={location.pathname}>{outlet}</PageTransition>
        </div>
      </div>
    </div>
  );
}
