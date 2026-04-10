import { useState } from "react";
import "./TaskForm.css";

/**
 * Form component for adding a new task.
 * @param {{ onAdd: (title: string) => Promise<void> }} props
 */
export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError("Task title cannot be empty.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await onAdd(trimmed);
      setTitle("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} id="task-form">
      <div className="task-form__input-wrapper">
        <input
          id="task-title-input"
          className="task-form__input"
          type="text"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError("");
          }}
          disabled={submitting}
          maxLength={200}
          autoFocus
        />
        <button
          id="add-task-btn"
          className="task-form__btn"
          type="submit"
          disabled={submitting || !title.trim()}
        >
          {submitting ? (
            <span className="task-form__spinner" />
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add
            </>
          )}
        </button>
      </div>
      {error && <p className="task-form__error">{error}</p>}
    </form>
  );
}
