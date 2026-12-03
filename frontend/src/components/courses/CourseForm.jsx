import Button from "../ui/Button";
import { useForm } from "react-hook-form";

const inputClass =
  "w-full rounded-xl border border-input-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors outline-none focus:border-primary focus:ring-2 focus:ring-ring";

export default function CourseForm({
  initialValues,
  onSubmit,
  submitting = false,
  submitLabel = "Create course",
}) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      description: "",
      shortDescription: "",
      category: "",
      thumbnail: "",
      level: "BEGINNER",
      duration: 0,
      ...initialValues,
    },
  });

  const thumbnail = watch("thumbnail");

  const submit = (data) => {
    return onSubmit({
      title: data.title.trim(),
      description: data.description.trim(),
      shortDescription: data.shortDescription.trim(),
      category: data.category.trim(),
      level: data.level,
      duration: data.duration,
      thumbnail: data.thumbnail?.trim() || null,
    });
  };

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="space-y-6"
      aria-label="Course information"
    >
      <div className="border-b border-border pb-4">
        <h2 className="text-lg font-semibold">Course information</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Describe what students will learn.
        </p>
      </div>
      <div>
        <label htmlFor="title" className="mb-2 block font-medium">
          Course title *
        </label>

        <input
          id="title"
          {...register("title", {
            required: "Course title is required",
            minLength: {
              value: 3,
              message: "Enter at least 3 characters",
            },
            maxLength: 150,
          })}
          placeholder="e.g. Modern JavaScript"
          className={inputClass}
        />

        <p className="mt-1 text-sm text-destructive">{errors.title?.message}</p>
      </div>

      <div>
        <label htmlFor="shortDescription" className="mb-2 block font-medium">
          Short description
        </label>

        <input
          id="shortDescription"
          {...register("shortDescription", {
            maxLength: {
              value: 300,
              message: "Maximum 300 characters",
            },
          })}
          placeholder="A brief overview of the course"
          className={inputClass}
        />

        <p className="text-sm text-destructive">
          {errors.shortDescription?.message}
        </p>
      </div>

      <div>
        <label htmlFor="description" className="mb-2 block font-medium">
          Full description *
        </label>

        <textarea
          id="description"
          rows={5}
          {...register("description", {
            required: "Description is required",
            minLength: {
              value: 20,
              message: "Enter at least 20 characters",
            },
            maxLength: 10000,
          })}
          className={inputClass}
        />

        <p className="text-sm text-destructive">
          {errors.description?.message}
        </p>
      </div>

      <div className="border-t border-border pt-5">
        <h2 className="text-lg font-semibold">Course settings</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Choose the category, difficulty and duration.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="category" className="mb-2 block font-medium">
            Category *
          </label>

          <input
            id="category"
            {...register("category", {
              required: "Category is required",
              minLength: 2,
              maxLength: 100,
            })}
            placeholder="Programming"
            className={inputClass}
          />

          <p className="text-sm text-destructive">{errors.category?.message}</p>
        </div>

        <div>
          <label htmlFor="level" className="mb-2 block font-medium">
            Difficulty level
          </label>

          <select id="level" {...register("level")} className={inputClass}>
            <option value="BEGINNER">Beginner</option>
            <option value="INTERMEDIATE">Intermediate</option>
            <option value="ADVANCED">Advanced</option>
            <option value="ALL_LEVELS">All levels</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="duration" className="mb-2 block font-medium">
          Duration (minutes)
        </label>

        <input
          id="duration"
          type="number"
          min="0"
          max="100000"
          {...register("duration", {
            valueAsNumber: true,
            required: "Duration is required",
            min: 0,
            max: 100000,
            validate: (value) =>
              Number.isInteger(value) || "Duration must be a whole number",
          })}
          className={inputClass}
        />

        <p className="text-sm text-destructive">{errors.duration?.message}</p>
      </div>

      <div>
        <label htmlFor="thumbnail" className="mb-2 block font-medium">
          Thumbnail URL
        </label>

        <input
          id="thumbnail"
          type="url"
          {...register("thumbnail", {
            validate: (value) =>
              !value ||
              /^https?:\/\//i.test(value) ||
              "Enter an HTTP or HTTPS URL",
          })}
          placeholder="https://example.com/image.jpg"
          className={inputClass}
        />

        <p className="text-sm text-destructive">{errors.thumbnail?.message}</p>

        {thumbnail && /^https?:\/\//i.test(thumbnail) && (
          <img
            src={thumbnail}
            alt="Course thumbnail preview"
            className="mt-4 h-48 w-full rounded-xl object-cover"
          />
        )}
      </div>

      <div className="flex justify-end border-t border-border pt-5">
        <Button type="submit" loading={submitting} size="lg">
          {submitting ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}
