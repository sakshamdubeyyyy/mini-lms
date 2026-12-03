import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import { motion } from "framer-motion";

import { Mail, ArrowRight, LogIn, ShieldCheck } from "lucide-react";

import { useAuth } from "../../hooks/useAuth";

import Input from "../../components/ui/Input";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";

import AuthHeader from "../../components/auth/AuthHeader";
import AuthError from "../../components/auth/AuthError";
import LoadingSpinner from "../../components/common/LoadingSpinner";

import { fadeInUp, staggerContainer } from "../../lib/animations";

export default function Login() {
  const { login, user, loading } = useAuth();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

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
    setSubmitting(true);

    try {
      const loggedInUser = await login({
        email: form.email.trim(),
        password: form.password,
      });

      navigate(
        loggedInUser.role === "ADMIN"
          ? "/admin/dashboard"
          : "/student/dashboard",
        { replace: true },
      );
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to sign in. Please try again.",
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
        icon={LogIn}
        eyebrow="Welcome to Mini LMS"
        title="Welcome back."
        description="Sign in to your account and pick up right where you left off."
      />

      <AuthError error={error} onDismiss={() => setError("")} />

      <form onSubmit={handleSubmit} className="space-y-5">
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

        <motion.div variants={fadeInUp}>
          <PasswordInput
            id="password"
            name="password"
            label="Password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            disabled={submitting}
            value={form.password}
            onChange={handleChange}
          />
        </motion.div>

        <motion.div variants={fadeInUp} className="pt-2">
          <Button
            type="submit"
            size="lg"
            loading={submitting}
            className="w-full shadow-glow"
          >
            {submitting ? "Signing in..." : "Sign in"}

            {!submitting && <ArrowRight size={18} />}
          </Button>
        </motion.div>
      </form>

      <motion.div variants={fadeInUp} className="my-7 flex items-center gap-4">
        <div className="h-px flex-1 bg-border" />

        <span className="text-xs text-muted-foreground">New to Mini LMS?</span>

        <div className="h-px flex-1 bg-border" />
      </motion.div>

      <motion.div variants={fadeInUp}>
        <Link
          to="/register"
          className="flex h-12 w-full items-center
                     justify-center gap-2 rounded-xl
                     border border-border bg-surface
                     text-sm font-semibold text-foreground
                     transition-colors hover:border-primary/30
                     hover:bg-primary-soft hover:text-primary"
        >
          Create an account
          <ArrowRight size={16} />
        </Link>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        className="mt-8 flex items-center justify-center
                   gap-2 text-xs text-muted-foreground"
      >
        <ShieldCheck size={15} />
        Sign in to your personal learning workspace
      </motion.div>
    </motion.div>
  );
}
