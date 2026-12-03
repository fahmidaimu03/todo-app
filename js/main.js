// main.js - the only file that connects api.js and ui.js.

import { fetchTodos } from "./api.js";
import {
  showLoading,
  showError,
  showEmpty,
  renderTodos,
  renderCount,
  onFormSubmit,
  clearInput,
  showFormMessage,
  clearFormMessage,
} from "./ui.js";

// All data lives here, in memory only. A refresh reloads from the API.
let todos = [];
let nextId = 1;

// Draw the list from the data. Called after EVERY change.
function render() {
  if (todos.length === 0) {
    showEmpty();
  } else {
    renderTodos(todos, handleToggle, handleDelete);
  }
  renderCount(todos);
}

function handleToggle(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  render();
}

function handleDelete(id) {
  todos = todos.filter((todo) => todo.id !== id);
  render();
}

function handleAdd(rawTitle) {
  const title = rawTitle.trim();

  if (title === "") {
    showFormMessage("Please enter a task title before adding.");
    return;
  }

  clearFormMessage();
  todos = [...todos, { id: nextId++, title: title, completed: false }];
  clearInput();
  render();
}

async function init() {
  showLoading();
  try {
    todos = await fetchTodos();
    nextId = Math.max(0, ...todos.map((todo) => todo.id)) + 1;
    render();
  } catch (error) {
    console.error(error);
    showError("Sorry, we could not load your tasks. Please check your internet connection and refresh the page.");
  }
}

onFormSubmit(handleAdd);
init();
