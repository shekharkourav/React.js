function TodoFooter({ remainingCount, hasCompleted, onClearCompleted }) {
  return (
    <div className="mt-4.5 flex shrink-0 items-center justify-between border-t border-[var(--border)] pt-3.5 text-[0.84rem] text-[var(--text-muted)] tabular-nums">
      <span>
        {remainingCount} {remainingCount === 1 ? "task" : "tasks"} left
      </span>
      {hasCompleted && (
        <button
          type="button"
          className="cursor-pointer rounded-lg px-2.5 py-1 text-[0.84rem] font-semibold text-[var(--accent-text)] transition-colors duration-200 hover:bg-[var(--accent-soft)] focus-visible:outline-none focus-visible:shadow-[var(--focus-ring)]"
          onClick={onClearCompleted}
        >
          Clear completed
        </button>
      )}
    </div>
  );
}

export default TodoFooter;
