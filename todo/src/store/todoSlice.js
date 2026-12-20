import { createSlice } from "@reduxjs/toolkit";

const PRIORITIES = ["normal", "high", "low"];

function getInitialTheme() {
  if (typeof window === "undefined") return "light";
  const saved = localStorage.getItem("todo-theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

const initialState = {
  todos: [
    { id: 1, text: "Learn React basics", completed: true, priority: "normal" },
    { id: 2, text: "Build a simple Todo app", completed: false, priority: "high" },
  ],
  filter: "active",
  theme: getInitialTheme(),
  lastDeleted: null,
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
    setFilter(state, action) {
      state.filter = action.payload;
    },
    addTodo(state, action) {
      state.todos.push({
        id: Date.now(),
        text: action.payload,
        completed: false,
        priority: "normal",
      });
    },
    toggleTodo(state, action) {
      const todo = state.todos.find((item) => item.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    editTodo(state, action) {
      const { id, text } = action.payload;
      const todo = state.todos.find((item) => item.id === id);
      if (todo) {
        todo.text = text;
      }
    },
    cyclePriority(state, action) {
      const todo = state.todos.find((item) => item.id === action.payload);
      if (!todo) return;
      const current = todo.priority ?? "normal";
      const next =
        PRIORITIES[(PRIORITIES.indexOf(current) + 1) % PRIORITIES.length];
      todo.priority = next;
    },
    deleteTodo(state, action) {
      const index = state.todos.findIndex((item) => item.id === action.payload);
      if (index === -1) return;
      const [removed] = state.todos.splice(index, 1);
      state.lastDeleted = { todo: removed, index };
    },
    undoDelete(state) {
      if (!state.lastDeleted) return;
      const { todo, index } = state.lastDeleted;
      state.todos.splice(Math.min(index, state.todos.length), 0, todo);
      state.lastDeleted = null;
    },
    clearLastDeleted(state) {
      state.lastDeleted = null;
    },
    clearCompleted(state) {
      state.todos = state.todos.filter((item) => !item.completed);
    },
  },
});

export const {
  toggleTheme,
  setFilter,
  addTodo,
  toggleTodo,
  editTodo,
  cyclePriority,
  deleteTodo,
  undoDelete,
  clearLastDeleted,
  clearCompleted,
} = todoSlice.actions;

export default todoSlice.reducer;
