import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import { motion, AnimatePresence } from "framer-motion";

import {
  UserRound,
  Mail,
  UserPlus,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

import toast from "react-hot-toast";

import { registerUser } from "../../api/auth.api";
import { useAuth } from "../../hooks/useAuth";

import Input from "../../components/ui/Input";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";

import AuthHeader from "../../components/auth/AuthHeader";
import AuthError from "../../components/auth/AuthError";
import PasswordStrength from "../../components/auth/PasswordStrength";
import LoadingSpinner from "../../components/common/LoadingSpinner";

import { fadeInUp, staggerContainer } from "../../lib/animations";

export default function Register() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const passwordsMatch =
    form.confirmPassword.length > 0 && form.password === form.confirmPassword;

  const passwordMismatch =
    form.confirmPassword.length > 0 && form.password !== form.confirmPassword;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (error) setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting) return;

    setError("");

    if (!form.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      await registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      toast.success("Account created successfully! You can now sign in.");

      navigate("/login", { replace: true });
    } catch (error) {
      setError(
        error.response?.data?.errors?.[0]?.message ||
          error.response?.data?.message ||
          "Unable to create your account. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Preparing your workspace..." />;
  }

  if (user) {
    return (
      <Navigate
        to={user.role === "ADMIN" ? "/admin/dashboard" : "/student/dashboard"}
        replace
      />
    );
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="w-full"
    >
      <AuthHeader
        icon={UserPlus}
        eyebrow="Start your journey"
        title="Create an account."
        description="Join Mini LMS and take the next step in your learning journey."
      />

      <AuthError error={error} onDismiss={() => setError("")} />

      <form onSubmit={handleSubmit} className="space-y-4">
        <motion.div variants={fadeInUp}>
          <Input
            id="name"
            name="name"
            label="Full name"
            icon={UserRound}
            placeholder="Enter your full name"
            autoComplete="name"
            required
            disabled={submitting}
            value={form.name}
            onChange={handleChange}
          />
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Input
            id="email"
            name="email"
            label="Email address"
            type="email"
            icon={Mail}
            placeholder="you@example.com"
            autoComplete="email"
            required
            disabled={submitting}
            value={form.email}
            onChange={handleChange}
          />
        </motion.div>

        <motion.div variants={fadeInUp} className="space-y-3">
          <PasswordInput
            id="password"
            name="password"
            label="Password"
            placeholder="Create a password"
            autoComplete="new-password"
            required
            disabled={submitting}
            value={form.password}
            onChange={handleChange}
          />

          <PasswordStrength password={form.password} />
        </motion.div>

        <motion.div variants={fadeInUp}>
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            label="Confirm password"
            placeholder="Re-enter your password"
            autoComplete="new-password"
            required
            disabled={submitting}
            value={form.confirmPassword}
            onChange={handleChange}
            error={passwordMismatch ? "Passwords do not match." : undefined}
          />

          <AnimatePresence>
            {passwordsMatch && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-2 flex items-center gap-1.5
                           text-xs font-medium text-success"
              >
                <CheckCircle2 size={14} />
                Passwords match
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div variants={fadeInUp} className="pt-3">
          <Button
            type="submit"
            size="lg"
            loading={submitting}
            disabled={passwordMismatch}
            className="w-full shadow-glow"
          >
            {submitting ? "Creating account..." : "Create account"}

            {!submitting && <ArrowRight size={18} />}
          </Button>
        </motion.div>
      </form>

      <motion.div variants={fadeInUp} className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-border" />

        <span className="text-xs text-muted-foreground">Already a member?</span>

        <div className="h-px flex-1 bg-border" />
      </motion.div>

      <motion.div variants={fadeInUp}>
        <Link
          to="/login"
          className="flex h-12 w-full items-center
                     justify-center gap-2 rounded-xl
                     border border-border bg-surface
                     text-sm font-semibold text-foreground
                     transition-colors hover:border-primary/30
                     hover:bg-primary-soft hover:text-primary"
        >
          Sign in to your account
          <ArrowRight size={16} />
        </Link>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        className="mt-6 flex items-center justify-center
                   gap-2 text-xs text-muted-foreground"
      >
        <ShieldCheck size={15} />
        Your personal learning journey starts here.
      </motion.div>
    </motion.div>
  );
}
