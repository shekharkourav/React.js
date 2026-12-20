import { useEffect, useRef, useState } from "react";
import FilterBar from "./components/FilterBar";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import TodoFooter from "./components/TodoFooter";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function getInitialTheme() {
  const saved = localStorage.getItem("todo-theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

const PRIORITIES = ["normal", "high", "low"];
const PRIORITY_ORDER = { high: 0, normal: 1, low: 2 };

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React basics", completed: true, priority: "normal" },
    { id: 2, text: "Build a simple Todo app", completed: false, priority: "high" },
  ]);
  const [filter, setFilter] = useState("active");
  const [theme, setTheme] = useState(getInitialTheme);
  const [lastDeleted, setLastDeleted] = useState(null);
  const undoTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("todo-theme", theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const handleAddTodo = (text) => {
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false, priority: "normal" },
    ]);
  };

  const handleToggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleEditTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  };

  const handleCyclePriority = (id) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id !== id) return todo;
        const current = todo.priority ?? "normal";
        const next =
          PRIORITIES[(PRIORITIES.indexOf(current) + 1) % PRIORITIES.length];
        return { ...todo, priority: next };
      })
    );
  };

  const handleDeleteTodo = (id) => {
    const index = todos.findIndex((todo) => todo.id === id);
    if (index === -1) return;
    const removed = todos[index];

    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    setLastDeleted({ todo: removed, index });

    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    undoTimerRef.current = setTimeout(() => {
      setLastDeleted(null);
    }, 4500);
  };

  const handleUndoDelete = () => {
    if (!lastDeleted) return;
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);

    setTodos((prev) => {
      const next = [...prev];
      next.splice(Math.min(lastDeleted.index, next.length), 0, lastDeleted.todo);
      return next;
    });
    setLastDeleted(null);
  };

  const handleClearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos
    .filter((todo) => (filter === "completed" ? todo.completed : !todo.completed))
    .sort(
      (a, b) =>
        (PRIORITY_ORDER[a.priority ?? "normal"] ?? 1) -
        (PRIORITY_ORDER[b.priority ?? "normal"] ?? 1)
    );

  const remainingCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.length - remainingCount;
  const hasCompleted = completedCount > 0;
  const progressPercent =
    todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0;

  const filterCounts = {
    active: remainingCount,
    completed: completedCount,
  };

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex min-h-0 flex-1 items-center justify-center p-3.5 sm:px-4 sm:py-6">
        <section className="flex max-h-full w-full max-w-[520px] flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] transition-colors duration-250 sm:rounded-[20px] sm:p-7">
          <header className="mb-5.5 flex shrink-0 flex-col gap-3.5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="m-0 text-[1.55rem] leading-tight font-bold tracking-tight">
                  Todo List
                </h1>
                <p className="mt-1 mb-0 text-[0.9rem] text-[var(--text-muted)]">
                  Keep track of your daily tasks
                </p>
              </div>
              <span
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[0.8rem] font-semibold text-[var(--accent-text)] tabular-nums"
                aria-label="Task completion progress"
              >
                {completedCount}/{todos.length} done
              </span>
            </div>

            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Overall task completion"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[#5d9b84] transition-all duration-350 ease-out dark:to-[#0ea5e9]"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </header>

          <TodoForm onAddTodo={handleAddTodo} />

          <FilterBar
            filter={filter}
            counts={filterCounts}
            onFilterChange={setFilter}
          />

          <TodoList
            todos={filteredTodos}
            filter={filter}
            onToggleTodo={handleToggleTodo}
            onEditTodo={handleEditTodo}
            onCyclePriority={handleCyclePriority}
            onDeleteTodo={handleDeleteTodo}
          />

          <TodoFooter
            remainingCount={remainingCount}
            hasCompleted={hasCompleted}
            onClearCompleted={handleClearCompleted}
          />

          {lastDeleted && (
            <div
              className="animate-item-in mt-3.5 flex shrink-0 items-center justify-between gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-muted)] px-3.5 py-2.5 text-[0.85rem] text-[var(--text)]"
              role="status"
              aria-live="polite"
            >
              <span className="truncate">
                Deleted &ldquo;{lastDeleted.todo.text}&rdquo;
              </span>
              <button
                type="button"
                className="shrink-0 cursor-pointer rounded-lg bg-[var(--accent)] px-2.5 py-1 text-[0.8rem] font-semibold text-white transition-all duration-150 hover:bg-[var(--accent-hover)] active:scale-95 focus-visible:outline-none focus-visible:shadow-[var(--focus-ring)]"
                onClick={handleUndoDelete}
              >
                Undo
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
