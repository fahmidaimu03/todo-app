// api.js - talks to the API. Nothing else.

const API_URL = "https://dummyjson.com/todos?limit=10";

export async function fetchTodos() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Server responded with status " + response.status);
  }

  const data = await response.json();

  return data.todos.map((item) => ({
    id: item.id,
    title: item.todo,
    completed: item.completed,
  }));
}