const API_BASE = "/tasks";

/**
 * Fetch all tasks from the API.
 * @param {string} [filter] - Optional filter: "completed" or "incomplete".
 * @returns {Promise<Array>} List of tasks.
 */
export async function fetchTasks(filter) {
  let url = API_BASE;
  if (filter === "completed") url += "?completed=true";
  else if (filter === "incomplete") url += "?completed=false";

  const res = await fetch(url);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || "Failed to fetch tasks");
  }
  return res.json();
}

/**
 * Create a new task.
 * @param {string} title
 * @returns {Promise<Object>} The created task.
 */
export async function createTask(title) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || "Failed to create task");
  }
  return res.json();
}

/**
 * Update a task (title and/or completed status).
 * @param {string} id
 * @param {Object} updates - { title?, completed? }
 * @returns {Promise<Object>} The updated task.
 */
export async function updateTask(id, updates) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || "Failed to update task");
  }
  return res.json();
}

/**
 * Delete a task by id.
 * @param {string} id
 * @returns {Promise<void>}
 */
export async function deleteTask(id) {
  const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || "Failed to delete task");
  }
}
