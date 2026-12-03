import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

import {
  GraduationCap,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

import toast from "react-hot-toast";

import { useAuth } from "../../hooks/useAuth";

import { adminNavigation, studentNavigation } from "../../lib/navigation";

import { cn, getInitials } from "../../lib/utils";

export default function Sidebar({ collapsed = false, onCollapse, onNavigate }) {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();

  const isAdmin = user?.role === "ADMIN";

  const navigation = isAdmin ? adminNavigation : studentNavigation;

  const activePath = navigation
    .filter(({ path }) => pathname === path || pathname.startsWith(`${path}/`))
    .sort((a, b) => b.path.length - a.path.length)[0]?.path;

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      toast.error("Unable to sign out. Please try again.");
    }
  };

  return (
    <div
      className="flex h-full flex-col overflow-hidden
                 border-r border-border bg-sidebar"
    >
      {/* Brand */}

      <div
        className={cn(
          "flex h-20 shrink-0 items-center gap-3 px-5",
          collapsed && "justify-center px-2",
        )}
      >
        <div
          className="brand-gradient flex h-10 w-10 shrink-0
                     items-center justify-center rounded-xl
                     text-white shadow-glow"
        >
          <GraduationCap size={23} />
        </div>

        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-w-0"
          >
            <p className="text-lg font-bold tracking-tight">Mini LMS</p>

            <p className="text-xs text-muted-foreground">
              {isAdmin ? "Administration" : "Student workspace"}
            </p>
          </motion.div>
        )}
      </div>

      {/* Navigation */}

      <nav
        aria-label="Main navigation"
        className="flex-1 space-y-1 overflow-y-auto px-3 py-5"
      >
        {!collapsed && (
          <p
            className="mb-4 px-3 text-[10px] font-semibold
                       uppercase tracking-[0.18em]
                       text-muted-foreground"
          >
            Workspace
          </p>
        )}

        {navigation.map(({ label, path, icon: Icon }) => {
          const active = activePath === path;

          return (
            <Link
              key={path}
              to={path}
              aria-current={
                active ? (pathname === path ? "page" : "location") : undefined
              }
              title={collapsed ? label : undefined}
              aria-label={label}
              onClick={onNavigate}
              className={cn(
                "relative flex min-h-11 items-center gap-3",
                "rounded-xl px-3 text-sm font-medium",
                "transition-colors duration-200",
                collapsed && "justify-center px-0",
                active
                  ? "bg-sidebar-active text-sidebar-active-foreground"
                  : "text-sidebar-foreground hover:bg-surface-hover hover:text-foreground",
              )}
            >
              {active && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute left-0 h-5 w-[3px]
                             rounded-r-full bg-primary"
                />
              )}

              <Icon size={19} className="shrink-0" />

              {!collapsed && <span className="truncate">{label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Sidebar controls */}

      <div className="space-y-2 border-t border-border p-3">
        {onCollapse && (
          <button
            type="button"
            onClick={onCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl p-3",
              "text-sm text-muted-foreground",
              "hover:bg-surface-hover",
              collapsed && "justify-center",
            )}
          >
            {collapsed ? (
              <PanelLeftOpen size={19} />
            ) : (
              <>
                <PanelLeftClose size={19} />
                Collapse sidebar
              </>
            )}
          </button>
        )}

        <div
          className={cn(
            "flex items-center gap-3 rounded-xl",
            "bg-surface-secondary p-3",
            collapsed && "justify-center p-2",
          )}
        >
          <div
            className="flex h-9 w-9 shrink-0 items-center
                       justify-center rounded-full bg-primary-soft
                       text-xs font-bold text-primary"
          >
            {getInitials(user?.name)}
          </div>

          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{user?.name}</p>

              <p className="truncate text-xs text-muted-foreground">
                {isAdmin ? "Administrator" : "Student"}
              </p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleLogout}
          aria-label="Sign out"
          className={cn(
            "flex w-full items-center gap-3 rounded-xl p-3",
            "text-sm font-medium text-muted-foreground",
            "hover:bg-destructive-soft hover:text-destructive",
            collapsed && "justify-center",
          )}
        >
          <LogOut size={19} />

          {!collapsed && "Sign out"}
        </button>
      </div>
    </div>
  );
}
