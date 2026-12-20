import TodoItem from "./TodoItem";

const EMPTY_MESSAGES = {
  active: {
    title: "All caught up!",
    desc: "You have no active tasks remaining.",
  },
  completed: {
    title: "No completed tasks",
    desc: "Tasks you finish will show up here.",
  },
};

function TodoList({
  todos,
  filter = "active",
  onToggleTodo,
  onEditTodo,
  onCyclePriority,
  onDeleteTodo,
}) {
  if (todos.length === 0) {
    const message = EMPTY_MESSAGES[filter] ?? EMPTY_MESSAGES.active;

    return (
      <div className="flex flex-col items-center rounded-[14px] border border-dashed border-[var(--border-strong)] bg-[var(--surface-muted)] px-4 py-8 text-center">
        <div
          className="mb-2.5 grid h-[42px] w-[42px] place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]"
          aria-hidden="true"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 11l3 3L22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
        </div>
        <p className="m-0 text-[0.95rem] font-semibold text-[var(--text)]">
          {message.title}
        </p>
        <p className="mt-1 mb-0 text-[0.84rem] text-[var(--text-muted)]">
          {message.desc}
        </p>
      </div>
    );
  }

  return (
    <ul className="todo-scroll m-0 flex min-h-0 flex-1 list-none flex-col gap-2.5 overflow-y-auto py-0.5 pr-1 pl-0">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggleTodo}
          onEdit={onEditTodo}
          onCyclePriority={onCyclePriority}
          onDelete={onDeleteTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
