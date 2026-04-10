const express = require("express");
const { v4: uuidv4 } = require("uuid");
const store = require("../store");
const {
  validateCreateTask,
  validateUpdateTask,
} = require("../middleware/validate");

const router = express.Router();

/**
 * GET /tasks
 * Returns all tasks. Supports optional ?completed=true|false query filter.
 */
router.get("/", (_req, res) => {
  let tasks = store.getAll();

  // Optional filter by completion status
  const { completed } = _req.query;
  if (completed !== undefined) {
    const isCompleted = completed === "true";
    tasks = tasks.filter((t) => t.completed === isCompleted);
  }

  res.json(tasks);
});

/**
 * POST /tasks
 * Creates a new task. Expects { title: string } in the request body.
 */
router.post("/", validateCreateTask, (req, res) => {
  const newTask = {
    id: uuidv4(),
    title: req.body.title,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  const created = store.create(newTask);
  res.status(201).json(created);
});

/**
 * PATCH /tasks/:id
 * Updates task fields. Accepts { title?, completed? }.
 */
router.patch("/:id", validateUpdateTask, (req, res) => {
  const { id } = req.params;
  const updates = {};

  if (req.body.title !== undefined) updates.title = req.body.title;
  if (req.body.completed !== undefined) updates.completed = req.body.completed;

  const updated = store.update(id, updates);

  if (!updated) {
    return res.status(404).json({ error: `Task with id '${id}' not found.` });
  }

  res.json(updated);
});

/**
 * DELETE /tasks/:id
 * Deletes a task by id.
 */
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const deleted = store.delete(id);

  if (!deleted) {
    return res.status(404).json({ error: `Task with id '${id}' not found.` });
  }

  res.status(200).json({ message: "Task deleted successfully." });
});

module.exports = router;
