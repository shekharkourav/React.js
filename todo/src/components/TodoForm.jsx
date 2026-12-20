import { useState } from "react";

function TodoForm({ onAddTodo }) {
  const [input, setInput] = useState("");
  const trimmed = input.trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!trimmed) return;

    onAddTodo(trimmed);
    setInput("");
  };

  return (
    <form className="mb-4.5 flex shrink-0 gap-2 sm:gap-2.5" onSubmit={handleSubmit}>
      <input
        type="text"
        className="min-w-0 flex-1 rounded-xl border border-[var(--border-strong)] bg-[var(--input-bg)] px-3.5 py-2.5 text-[0.95rem] text-[var(--text)] placeholder-[var(--text-muted)] outline-none transition-all duration-200 focus:border-[var(--accent)] focus:bg-[var(--surface)] focus:shadow-[var(--focus-ring)]"
        placeholder="What needs to be done?"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        aria-label="New task"
      />
      <button
        type="submit"
        className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[var(--accent)] px-3.5 py-2.5 text-[0.92rem] font-semibold text-white shadow-[0_4px_12px_rgba(61,122,99,0.22)] transition-all duration-200 hover:not-disabled:-translate-y-px hover:not-disabled:bg-[var(--accent-hover)] hover:not-disabled:shadow-[0_6px_16px_rgba(61,122,99,0.3)] active:not-disabled:scale-95 disabled:cursor-not-allowed disabled:opacity-55 disabled:shadow-none focus-visible:outline-none focus-visible:shadow-[var(--focus-ring)] sm:px-4.5"
        disabled={!trimmed}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        <span>Add</span>
      </button>
    </form>
  );
}

export default TodoForm;
