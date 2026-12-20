function Navbar({ theme, onToggleTheme }) {
  const isLight = theme === "light";

  return (
    <nav className="sticky top-0 z-20 shrink-0 border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-md transition-colors duration-250">
      <div className="mx-auto flex max-w-[960px] items-center justify-between px-5 py-3">
        <div className="flex items-center gap-2.5 text-[1.05rem] font-bold tracking-tight">
          <span
            className="grid h-[30px] w-[30px] place-items-center rounded-[9px] bg-gradient-to-br from-[var(--accent)] to-[#5d9b84] text-white shadow-[0_4px_10px_rgba(61,122,99,0.25)] dark:to-[#0ea5e9]"
            aria-hidden="true"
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
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </span>
          <span>TodoApp</span>
        </div>

        <button
          type="button"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-1.5 text-[0.84rem] font-medium text-[var(--text)] transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-text)] active:scale-95 focus-visible:outline-none focus-visible:shadow-[var(--focus-ring)]"
          onClick={onToggleTheme}
          aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
          title={`Switch to ${isLight ? "dark" : "light"} mode`}
        >
          {isLight ? (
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
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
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
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          )}
          <span>{isLight ? "Dark" : "Light"}</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
