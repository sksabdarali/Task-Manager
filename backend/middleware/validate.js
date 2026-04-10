/**
 * Validation middleware for task-related requests.
 */

/** Validate the body when creating a new task. */
function validateCreateTask(req, res, next) {
  const { title } = req.body;

  if (!title || typeof title !== "string") {
    return res
      .status(400)
      .json({ error: "Field 'title' is required and must be a string." });
  }

  if (title.trim().length === 0) {
    return res
      .status(400)
      .json({ error: "Field 'title' must not be empty." });
  }

  if (title.trim().length > 200) {
    return res
      .status(400)
      .json({ error: "Field 'title' must be at most 200 characters." });
  }

  // Normalize
  req.body.title = title.trim();
  next();
}

/** Validate the body when updating a task. */
function validateUpdateTask(req, res, next) {
  const { title, completed } = req.body;

  // At least one field must be provided
  if (title === undefined && completed === undefined) {
    return res.status(400).json({
      error: "At least one of 'title' or 'completed' must be provided.",
    });
  }

  if (title !== undefined) {
    if (typeof title !== "string" || title.trim().length === 0) {
      return res
        .status(400)
        .json({ error: "Field 'title' must be a non-empty string." });
    }
    if (title.trim().length > 200) {
      return res
        .status(400)
        .json({ error: "Field 'title' must be at most 200 characters." });
    }
    req.body.title = title.trim();
  }

  if (completed !== undefined && typeof completed !== "boolean") {
    return res
      .status(400)
      .json({ error: "Field 'completed' must be a boolean." });
  }

  next();
}

module.exports = { validateCreateTask, validateUpdateTask };
