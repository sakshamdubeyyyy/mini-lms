import { z } from "zod";

const courseLevels = ["BEGINNER", "INTERMEDIATE", "ADVANCED", "ALL_LEVELS"];

const courseStatuses = ["DRAFT", "PUBLISHED", "ARCHIVED"];

const thumbnailSchema = z
  .string()
  .url("Invalid thumbnail URL")
  .refine(
    (value) => /^https?:\/\//i.test(value),
    "Thumbnail must use HTTP or HTTPS",
  )
  .nullable()
  .optional();

export const createCourseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must contain at least 3 characters")
    .max(150),

  description: z
    .string()
    .trim()
    .min(20, "Description must contain at least 20 characters")
    .max(10000),

  shortDescription: z.string().trim().max(300).optional(),

  thumbnail: thumbnailSchema,

  category: z.string().trim().min(2).max(100),

  level: z.enum(courseLevels).default("BEGINNER"),

  duration: z.number().int().min(0).max(100000).default(0),
});

export const updateCourseSchema = createCourseSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided",
  );

export const courseIdSchema = z.object({
  id: z.string().uuid("Invalid course ID"),
});

export const courseQuerySchema = z.object({
  search: z.string().trim().max(150).optional(),

  category: z.string().trim().max(100).optional(),

  level: z.enum(courseLevels).optional(),

  status: z.enum(courseStatuses).optional(),

  page: z.coerce.number().int().min(1).default(1),

  limit: z.coerce.number().int().min(1).max(100).default(12),

  sortBy: z
    .enum(["createdAt", "updatedAt", "title", "duration"])
    .default("createdAt"),

  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});
