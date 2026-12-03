import { motion } from "framer-motion";
import { useState } from "react";

export default function QuestionForm({
  initialData,
  onSubmit,
  onCancel,
  loading = false,
}) {
  const [questionText, setQuestionText] = useState(
    initialData?.questionText ?? "",
  );

  const [options, setOptions] = useState(
    initialData?.options ?? ["", "", "", ""],
  );

  const [correctOption, setCorrectOption] = useState(
    initialData?.correctOption ?? 0,
  );

  const [error, setError] = useState("");
  const [marks, setMarks] = useState(initialData?.marks ?? 1);

  const handleOptionChange = (index, value) => {
    setOptions((previous) =>
      previous.map((option, i) => (i === index ? value : option)),
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (
      questionText.trim().length < 5 ||
      options.some((option) => !option.trim())
    ) {
      setError("Enter a question and all four answer options.");
      return;
    }
    setError("");

    onSubmit({
      questionText: questionText.trim(),
      options: options.map((option) => option.trim()),
      correctOption,
      marks: Number(marks),
    });
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-6"
    >
      <h2 className="text-xl font-semibold">
        {initialData ? "Edit Question" : "Add Question"}
      </h2>

      <label className="block">
        <span>Question</span>

        <textarea
          value={questionText}
          onChange={(event) => setQuestionText(event.target.value)}
          className="w-full rounded-xl border border-input-border bg-surface p-3 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          rows={3}
          minLength={5}
          required
        />
      </label>

      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
      <fieldset disabled={loading} className="space-y-3">
        <legend className="font-medium">
          Options — select the correct answer
        </legend>

        {options.map((option, index) => (
          <div
            key={index}
            className={`flex items-center gap-3 rounded-xl border p-3 ${correctOption === index ? "border-success bg-success-soft" : "border-border bg-surface-secondary"}`}
          >
            <input
              type="radio"
              className="accent-success"
              name="correctOption"
              aria-label={`Mark option ${"ABCD"[index]} as correct`}
              checked={correctOption === index}
              onChange={() => setCorrectOption(index)}
            />

            <label className="flex flex-1 items-center gap-2">
              <span>{"ABCD"[index]}.</span>

              <input
                type="text"
                value={option}
                onChange={(event) =>
                  handleOptionChange(index, event.target.value)
                }
                className="w-full rounded-xl border border-input-border bg-surface p-3 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder={`Option ${"ABCD"[index]}`}
                required
              />
            </label>
          </div>
        ))}
      </fieldset>

      <label className="block">
        <span>Marks</span>

        <input
          type="number"
          value={marks}
          onChange={(event) => setMarks(event.target.value)}
          min={1}
          max={100}
          step={1}
          className="w-full rounded-xl border border-input-border bg-surface p-3 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          required
        />
      </label>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-primary hover:bg-primary-hover transition-colors px-5 py-3
                     text-primary-foreground disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Question"}
        </button>

        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-xl border border-border hover:bg-surface-hover transition-colors px-5 py-3"
        >
          Cancel
        </button>
      </div>
    </motion.form>
  );
}
