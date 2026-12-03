import { useState } from "react";

export default function QuizForm({ initialData, onSubmit, loading = false }) {
  const [form, setForm] = useState({
    title: initialData?.title ?? "",
    description: initialData?.description ?? "",
    passingMarks: initialData?.passingMarks ?? 1,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      ...form,
      passingMarks: Number(form.passingMarks),
    });
  };

  const inputClass = "w-full rounded-lg border border-gray-300 p-3";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border bg-white p-6"
    >
      <h2 className="text-xl font-semibold">
        {initialData ? "Edit Quiz" : "Create Quiz"}
      </h2>

      <label className="block">
        <span>Quiz title</span>

        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          className={inputClass}
          minLength={3}
          maxLength={150}
          required
        />
      </label>

      <label className="block">
        <span>Description</span>

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          className={inputClass}
          rows={4}
          maxLength={2000}
        />
      </label>

      <label className="block">
        <span>Passing marks</span>

        <input
          type="number"
          name="passingMarks"
          value={form.passingMarks}
          onChange={handleChange}
          className={inputClass}
          min={1}
          step={1}
          required
        />
      </label>

      <p className="text-sm text-gray-500">
        Total marks will be calculated automatically from the questions.
      </p>

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-indigo-600 px-5 py-3
                   text-white disabled:opacity-50"
      >
        {loading ? "Saving..." : initialData ? "Update Quiz" : "Create Quiz"}
      </button>
    </form>
  );
}
