import { z } from "zod";

export const createQuizSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Quiz title must contain at least 3 characters")
      .max(150),

    description: z.string().trim().max(2000).optional(),

    passingMarks: z
      .number()
      .int()
      .positive("Passing marks must be greater than zero"),
  })
  .strict();

export const updateQuizSchema = createQuizSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided",
  );

export const questionSchema = z
  .object({
    questionText: z
      .string()
      .trim()
      .min(5, "Question must contain at least 5 characters")
      .max(2000),

    options: z
      .array(z.string().trim().min(1).max(500))
      .length(4, "Exactly four options are required")
      .refine(
        (options) =>
          new Set(options.map((option) => option.toLowerCase())).size === 4,
        "All options must be different",
      ),

    correctOption: z.number().int().min(0).max(3),

    marks: z.number().int().min(1).max(100),
  })
  .strict();

export const submitQuizSchema = z
  .object({
    answers: z
      .array(
        z
          .object({
            questionId: z.string().uuid(),

            selectedOption: z.number().int().min(0).max(3),
          })
          .strict(),
      )
      .min(1, "At least one answer is required")
      .max(200)
      .refine(
        (answers) =>
          new Set(answers.map((answer) => answer.questionId)).size ===
          answers.length,
        "Duplicate answers are not allowed",
      ),
  })
  .strict();
