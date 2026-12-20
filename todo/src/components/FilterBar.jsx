const FILTERS = ["active", "completed"];

function FilterBar({ filter, counts, onFilterChange }) {
  return (
    <div
      className="mb-4.5 grid shrink-0 grid-cols-2 gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-1"
      role="tablist"
      aria-label="Filter tasks"
    >
      {FILTERS.map((name) => {
        const isActive = filter === name;
        return (
          <button
            key={name}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[9px] px-2.5 py-1.5 text-[0.85rem] transition-all duration-200 focus-visible:outline-none focus-visible:shadow-[var(--focus-ring)] ${
              isActive
                ? "bg-[var(--surface-elevated)] font-semibold text-[var(--text)] shadow-xs"
                : "font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
            onClick={() => onFilterChange(name)}
          >
            <span>{name.charAt(0).toUpperCase() + name.slice(1)}</span>
            {counts && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[0.74rem] font-semibold tabular-nums transition-colors duration-200 ${
                  isActive
                    ? "bg-[var(--accent-soft)] text-[var(--accent-text)]"
                    : "bg-[var(--border)] text-[var(--text-muted)]"
                }`}
              >
                {counts[name]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default FilterBar;
