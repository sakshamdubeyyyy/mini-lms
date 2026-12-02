import { z } from "zod";

export const registerSchema = z
  .object({
    name: z.string().trim().min(2).max(100),

    email: z.string().trim().email("Invalid email address").toLowerCase(),

    password: z
      .string()
      .min(8, "Password must contain at least 8 characters")
      .refine(
        (value) => Buffer.byteLength(value, "utf8") <= 72,
        "Password is too long",
      )
      .regex(/[A-Z]/, "Include an uppercase letter")
      .regex(/[a-z]/, "Include a lowercase letter")
      .regex(/[0-9]/, "Include a number"),
  })
  .strict();

export const loginSchema = z
  .object({
    email: z.string().trim().email("Invalid email address").toLowerCase(),

    password: z.string().min(1).max(256),
  })
  .strict();
