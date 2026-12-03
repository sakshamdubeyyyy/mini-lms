import { useState } from "react";

export default function LessonForm({
  initialValues = {},
  onSubmit,
  submitting = false,
  submitLabel = "Create Lesson",
}) {
  const [form, setForm] = useState({
    title: initialValues.title || "",
    description: initialValues.description || "",
    content: initialValues.content || "",
    videoUrl: initialValues.videoUrl || "",
    orderIndex: initialValues.orderIndex ?? 1,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    event.target.setCustomValidity("");

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (form.title.trim().length < 3) {
      event.currentTarget.elements.title.setCustomValidity(
        "Enter at least 3 non-space characters.",
      );
      event.currentTarget.elements.title.reportValidity();
      return;
    }
    onSubmit({
      title: form.title.trim(),
      description: form.description.trim() || null,
      content: form.content.trim() || null,
      videoUrl: form.videoUrl.trim() || null,
      orderIndex: Number(form.orderIndex),
    });
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-background text-foreground px-4 py-3 outline-none focus:ring-2 focus:ring-primary";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-8"
    >
      <div>
        <label htmlFor="title" className="mb-2 block font-medium">
          Lesson Title *
        </label>

        <input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          minLength={3}
          maxLength={200}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="description" className="mb-2 block font-medium">
          Description
        </label>

        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          maxLength={1000}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="content" className="mb-2 block font-medium">
          Lesson Content
        </label>

        <textarea
          id="content"
          name="content"
          value={form.content}
          onChange={handleChange}
          rows={12}
          maxLength={50000}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="videoUrl" className="mb-2 block font-medium">
          Video URL
        </label>

        <input
          id="videoUrl"
          type="url"
          name="videoUrl"
          value={form.videoUrl}
          onChange={handleChange}
          placeholder="https://..."
          pattern="https://.+"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="orderIndex" className="mb-2 block font-medium">
          Lesson Order *
        </label>

        <input
          id="orderIndex"
          type="number"
          name="orderIndex"
          value={form.orderIndex}
          onChange={handleChange}
          min={1}
          step={1}
          required
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="rounded-xl bg-primary px-6 py-3
                   font-medium text-primary-foreground disabled:opacity-50"
      >
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
