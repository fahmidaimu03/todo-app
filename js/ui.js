// ui.js - builds and updates the HTML. Nothing else.

const listEl = document.getElementById("todo-list");
const statusEl = document.getElementById("status");
const countEl = document.getElementById("count");
const formEl = document.getElementById("todo-form");
const inputEl = document.getElementById("todo-input");
const messageEl = document.getElementById("form-message");

function setStatus(text, type) {
  statusEl.textContent = text;
  statusEl.className = "status " + type;
  statusEl.hidden = false;
}

function hideStatus() {
  statusEl.hidden = true;
  statusEl.textContent = "";
}

// ---- The three page states ----

export function showLoading() {
  listEl.replaceChildren();
  countEl.textContent = "";
  setStatus("Loading tasks...", "loading");
}

export function showError(message) {
  listEl.replaceChildren();
  countEl.textContent = "";
  setStatus(message, "error");
}

export function showEmpty() {
  listEl.replaceChildren();
  setStatus("No tasks yet. Add your first task above.", "empty");
}

// ---- Rendering the list ----

function createTodoItem(todo, onToggle, onDelete) {
  const li = document.createElement("li");
  li.className = "todo-item";
  if (todo.completed) {
    li.classList.add("completed");
  }

  const label = document.createElement("label");
  label.className = "todo-label";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;
  checkbox.addEventListener("change", () => onToggle(todo.id));

  const title = document.createElement("span");
  title.className = "todo-title";
  title.textContent = todo.title;

  label.append(checkbox, title);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-btn";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => onDelete(todo.id));

  li.append(label, deleteButton);
  return li;
}

export function renderTodos(todos, onToggle, onDelete) {
  hideStatus();
  const items = todos.map((todo) => createTodoItem(todo, onToggle, onDelete));
  listEl.replaceChildren(...items);
}

export function renderCount(todos) {
  const done = todos.filter((todo) => todo.completed).length;
  countEl.textContent = done + " of " + todos.length + " completed";
}

// ---- The form ----

export function onFormSubmit(handler) {
  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    handler(inputEl.value);
  });
}

export function clearInput() {
  inputEl.value = "";
  inputEl.focus();
}

export function showFormMessage(text) {
  messageEl.textContent = text;
}

export function clearFormMessage() {
  messageEl.textContent = "";
}
