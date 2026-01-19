const qs = (sel) => document.querySelector(sel);

const STORAGE_KEYS = {
  theme: "playground.theme",
  todos: "playground.todos.v1",
};

function safeJsonParse(s, fallback) {
  try {
    return JSON.parse(s);
  } catch {
    return fallback;
  }
}

function setTheme(theme) {
  document.body.dataset.theme = theme;
  const btn = qs("#themeBtn");
  if (btn) btn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}

function getPreferredTheme() {
  const stored = localStorage.getItem(STORAGE_KEYS.theme);
  if (stored === "light" || stored === "dark") return stored;
  // default to dark to match the initial design
  return "dark";
}

function initTheme() {
  setTheme(getPreferredTheme());
  qs("#themeBtn")?.addEventListener("click", () => {
    const next = document.body.dataset.theme === "light" ? "dark" : "light";
    setTheme(next);
  });
}

function initCounter() {
  const countEl = qs("#countValue");
  const incBtn = qs("#incBtn");
  const decBtn = qs("#decBtn");
  const resetBtn = qs("#resetBtn");
  if (!countEl || !incBtn || !decBtn || !resetBtn) return;

  let count = 0;
  const render = () => {
    countEl.textContent = String(count);
  };

  incBtn.addEventListener("click", () => {
    count += 1;
    render();
  });

  decBtn.addEventListener("click", () => {
    count -= 1;
    render();
  });

  resetBtn.addEventListener("click", () => {
    count = 0;
    render();
  });

  window.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;

    if (e.key === "+" || e.key === "=") {
      count += 1;
      render();
    } else if (e.key === "-") {
      count -= 1;
      render();
    } else if (e.key.toLowerCase() === "r") {
      count = 0;
      render();
    }
  });

  render();
}

function createTodoItem({ id, text, done }) {
  const li = document.createElement("li");
  li.className = "todo";
  li.dataset.id = id;
  li.dataset.done = done ? "true" : "false";

  const left = document.createElement("button");
  left.type = "button";
  left.className = "todo__left";
  left.setAttribute("aria-label", "Toggle done");

  const check = document.createElement("span");
  check.className = "check";
  check.setAttribute("aria-hidden", "true");

  const span = document.createElement("span");
  span.className = "todo__text";
  span.textContent = text;

  left.appendChild(check);
  left.appendChild(span);

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "iconbtn";
  remove.textContent = "×";
  remove.setAttribute("aria-label", "Remove item");

  li.appendChild(left);
  li.appendChild(remove);

  return { li, left, remove };
}

const API_BASE = "http://localhost:3000";
let useServer = false;

async function checkServer() {
  try {
    const res = await fetch(`${API_BASE}/todos`, { method: "HEAD" });
    return res.ok;
  } catch {
    return false;
  }
}

async function fetchTodos() {
  if (!useServer) {
    return safeJsonParse(localStorage.getItem(STORAGE_KEYS.todos) || "[]", []);
  }
  try {
    const res = await fetch(`${API_BASE}/todos`);
    if (!res.ok) throw new Error("Server error");
    return await res.json();
  } catch {
    useServer = false;
    return safeJsonParse(localStorage.getItem(STORAGE_KEYS.todos) || "[]", []);
  }
}

async function saveTodo(todo) {
  if (!useServer) {
    const todos = safeJsonParse(localStorage.getItem(STORAGE_KEYS.todos) || "[]", []);
    const idx = todos.findIndex((t) => t.id === todo.id);
    if (idx >= 0) todos[idx] = todo;
    else todos.push(todo);
    localStorage.setItem(STORAGE_KEYS.todos, JSON.stringify(todos));
    return todo;
  }
  try {
    const res = await fetch(`${API_BASE}/todos/${todo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todo),
    });
    if (!res.ok) throw new Error("Update failed");
    return await res.json();
  } catch {
    useServer = false;
    const todos = safeJsonParse(localStorage.getItem(STORAGE_KEYS.todos) || "[]", []);
    const idx = todos.findIndex((t) => t.id === todo.id);
    if (idx >= 0) todos[idx] = todo;
    else todos.push(todo);
    localStorage.setItem(STORAGE_KEYS.todos, JSON.stringify(todos));
    return todo;
  }
}

async function createTodo(text) {
  const item = {
    text,
    done: false,
  };
  if (!useServer) {
    item.id = String(Date.now()) + "-" + String(Math.random()).slice(2, 8);
    const todos = safeJsonParse(localStorage.getItem(STORAGE_KEYS.todos) || "[]", []);
    todos.unshift(item);
    localStorage.setItem(STORAGE_KEYS.todos, JSON.stringify(todos));
    return item;
  }
  try {
    const res = await fetch(`${API_BASE}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    if (!res.ok) throw new Error("Create failed");
    return await res.json();
  } catch {
    useServer = false;
    item.id = String(Date.now()) + "-" + String(Math.random()).slice(2, 8);
    const todos = safeJsonParse(localStorage.getItem(STORAGE_KEYS.todos) || "[]", []);
    todos.unshift(item);
    localStorage.setItem(STORAGE_KEYS.todos, JSON.stringify(todos));
    return item;
  }
}

async function deleteTodo(id) {
  if (!useServer) {
    const todos = safeJsonParse(localStorage.getItem(STORAGE_KEYS.todos) || "[]", []);
    const filtered = todos.filter((t) => t.id !== id);
    localStorage.setItem(STORAGE_KEYS.todos, JSON.stringify(filtered));
    return true;
  }
  try {
    const res = await fetch(`${API_BASE}/todos/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Delete failed");
    return true;
  } catch {
    useServer = false;
    const todos = safeJsonParse(localStorage.getItem(STORAGE_KEYS.todos) || "[]", []);
    const filtered = todos.filter((t) => t.id !== id);
    localStorage.setItem(STORAGE_KEYS.todos, JSON.stringify(filtered));
    return true;
  }
}

async function deleteDoneTodos() {
  const todos = await fetchTodos();
  const doneIds = todos.filter((t) => t.done).map((t) => t.id);
  for (const id of doneIds) {
    await deleteTodo(id);
  }
  return doneIds.length;
}

function initTodos() {
  const form = qs("#todoForm");
  const input = qs("#todoInput");
  const list = qs("#todoList");
  const empty = qs("#todoEmpty");
  const clearDoneBtn = qs("#clearDoneBtn");
  if (!form || !input || !list || !empty || !clearDoneBtn) return;

  let todos = [];

  const setEmptyState = () => {
    empty.hidden = todos.length !== 0;
  };

  const rerender = async () => {
    todos = await fetchTodos();
    list.innerHTML = "";
    for (const t of todos) {
      const { li, left, remove } = createTodoItem(t);

      left.addEventListener("click", async () => {
        t.done = !t.done;
        li.dataset.done = t.done ? "true" : "false";
        await saveTodo(t);
      });

      remove.addEventListener("click", async () => {
        await deleteTodo(t.id);
        await rerender();
      });

      list.appendChild(li);
    }
    setEmptyState();
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    await createTodo(text);
    input.value = "";
    await rerender();
  });

  clearDoneBtn.addEventListener("click", async () => {
    const count = await deleteDoneTodos();
    if (count > 0) await rerender();
  });

  (async () => {
    useServer = await checkServer();
    await rerender();
    setEmptyState();
  })();
}

function initLivePreview() {
  const ta = qs("#liveText");
  const out = qs("#previewOut");
  if (!ta || !out) return;

  const render = () => {
    out.textContent = ta.value;
  };

  ta.addEventListener("input", render);
  render();
}

function main() {
  initTheme();
  initCounter();
  initTodos();
  initLivePreview();
}

document.addEventListener("DOMContentLoaded", main);