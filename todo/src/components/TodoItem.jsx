import { useEffect, useRef, useState } from "react";

const PRIORITY_LABELS = {
  low: "Low",
  normal: "Normal",
  high: "High",
};

const PRIORITY_CLASSES = {
  normal: "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-muted)]",
  high: "border-[rgba(196,84,84,0.3)] bg-[var(--danger-soft)] text-[var(--danger)]",
  low: "border-[rgba(61,122,99,0.25)] bg-[var(--accent-soft)] text-[var(--accent-text)]",
};

function TodoItem({ todo, onToggle, onEdit, onCyclePriority, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const editInputRef = useRef(null);

  const priority = todo.priority ?? "normal";

  useEffect(() => {
    if (isEditing) {
      editInputRef.current?.focus();
      editInputRef.current?.select();
    }
  }, [isEditing]);

  const commitEdit = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    } else {
      setDraft(todo.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      commitEdit();
    } else if (e.key === "Escape") {
      setDraft(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <li
      className={`animate-item-in flex items-center justify-between gap-3 rounded-[13px] border px-3.5 py-3 transition-all duration-200 hover:-translate-y-px hover:border-[var(--border-strong)] hover:shadow-xs ${
        todo.completed
          ? "border-transparent bg-[var(--surface-muted)]"
          : "border-[var(--border)] bg-[var(--surface)]"
      }`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <label className="group inline-flex shrink-0 cursor-pointer items-center">
          <input
            type="checkbox"
            className="peer sr-only"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            aria-label={`Mark "${todo.text}" as ${
              todo.completed ? "active" : "completed"
            }`}
          />
          <span
            className="grid h-5 w-5 shrink-0 place-items-center rounded-[6px] border-[1.75px] border-[var(--border-strong)] bg-[var(--surface)] text-white transition-all duration-200 group-hover:scale-105 group-hover:border-[var(--accent)] peer-checked:border-[var(--accent)] peer-checked:bg-[var(--accent)] peer-focus-visible:border-[var(--accent)] peer-focus-visible:shadow-[var(--focus-ring)] [&_svg]:scale-50 [&_svg]:opacity-0 [&_svg]:transition-all [&_svg]:duration-150 peer-checked:[&_svg]:scale-100 peer-checked:[&_svg]:opacity-100"
            aria-hidden="true"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </span>
        </label>

        {isEditing ? (
          <input
            ref={editInputRef}
            type="text"
            className="min-w-0 flex-1 rounded-lg border border-[var(--accent)] bg-[var(--input-bg)] px-2.5 py-1 text-[0.95rem] text-[var(--text)] outline-none shadow-[var(--focus-ring)]"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={handleKeyDown}
            aria-label="Edit task"
          />
        ) : (
          <span
            className={`cursor-text break-words text-[0.95rem] leading-snug transition-colors duration-200 ${
              todo.completed ? "text-[var(--text-muted)]" : "text-[var(--text)]"
            }`}
            onDoubleClick={() => {
              setDraft(todo.text);
              setIsEditing(true);
            }}
            title="Double-click to edit"
          >
            {todo.text}
          </span>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1">
        {todo.completed ? (
          <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[0.72rem] font-semibold text-[var(--accent-text)]">
            Done
          </span>
        ) : (
          <button
            type="button"
            className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[0.72rem] font-semibold transition-all duration-150 hover:-translate-y-px active:scale-95 focus-visible:outline-none focus-visible:shadow-[var(--focus-ring)] ${PRIORITY_CLASSES[priority]}`}
            onClick={() => onCyclePriority(todo.id)}
            title="Click to change priority"
            aria-label={`Priority: ${PRIORITY_LABELS[priority]}. Click to change`}
          >
            {PRIORITY_LABELS[priority]}
          </button>
        )}

        <button
          type="button"
          className="inline-flex h-[30px] w-[30px] shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--text-muted)] transition-all duration-150 hover:bg-[var(--accent-soft)] hover:text-[var(--accent-text)] active:scale-90 focus-visible:outline-none focus-visible:shadow-[var(--focus-ring)]"
          onClick={() => {
            setDraft(todo.text);
            setIsEditing(true);
          }}
          aria-label={`Edit "${todo.text}"`}
          title="Edit task"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
        </button>

        <button
          type="button"
          className="inline-flex h-[30px] w-[30px] shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--text-muted)] transition-all duration-150 hover:bg-[var(--danger-soft)] hover:text-[var(--danger)] active:scale-90 focus-visible:outline-none focus-visible:shadow-[var(--focus-ring)]"
          onClick={() => onDelete(todo.id)}
          aria-label={`Delete "${todo.text}"`}
          title="Delete task"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
