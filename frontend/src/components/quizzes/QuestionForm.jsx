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

  const [marks, setMarks] = useState(initialData?.marks ?? 1);

  const handleOptionChange = (index, value) => {
    setOptions((previous) =>
      previous.map((option, i) => (i === index ? value : option)),
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      questionText,
      options,
      correctOption,
      marks: Number(marks),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border bg-white p-6"
    >
      <h2 className="text-xl font-semibold">
        {initialData ? "Edit Question" : "Add Question"}
      </h2>

      <label className="block">
        <span>Question</span>

        <textarea
          value={questionText}
          onChange={(event) => setQuestionText(event.target.value)}
          className="w-full rounded-lg border p-3"
          rows={3}
          minLength={5}
          required
        />
      </label>

      <fieldset className="space-y-3">
        <legend className="font-medium">
          Options — select the correct answer
        </legend>

        {options.map((option, index) => (
          <div key={index} className="flex items-center gap-3">
            <input
              type="radio"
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
                className="w-full rounded-lg border p-3"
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
          className="w-full rounded-lg border p-3"
          required
        />
      </label>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-indigo-600 px-5 py-3
                     text-white disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Question"}
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border px-5 py-3"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
