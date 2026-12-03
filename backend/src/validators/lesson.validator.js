import { z } from "zod";

const videoUrlSchema = z
  .string()
  .url("Enter a valid video URL")
  .refine((value) => {
    try {
      return new URL(value).protocol === "https:";
    } catch {
      return false;
    }
  }, "Video URL must use HTTPS")
  .nullable()
  .optional();

export const createLessonSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must contain at least 3 characters")
    .max(200),

  description: z.string().trim().max(1000).nullable().optional(),

  content: z.string().trim().max(50000).nullable().optional(),

  videoUrl: videoUrlSchema,

  orderIndex: z
    .number()
    .int()
    .positive("Lesson order must be greater than zero"),
});

export const updateLessonSchema = createLessonSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided",
  );
