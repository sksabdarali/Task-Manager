import { useState } from "react";
import "./TaskItem.css";

/**
 * Single task row with toggle, edit-in-place, and delete.
 * @param {{ task: Object, onToggle: Function, onDelete: Function, onEdit: Function }} props
 */
export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [busy, setBusy] = useState(false);

  const handleToggle = async () => {
    setBusy(true);
    try {
      await onToggle(task.id, !task.completed);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    try {
      await onDelete(task.id);
    } finally {
      setBusy(false);
    }
  };

  const handleEditSubmit = async () => {
    const trimmed = editValue.trim();
    if (!trimmed || trimmed === task.title) {
      setEditing(false);
      setEditValue(task.title);
      return;
    }
    setBusy(true);
    try {
      await onEdit(task.id, trimmed);
      setEditing(false);
    } catch {
      setEditValue(task.title);
      setEditing(false);
    } finally {
      setBusy(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleEditSubmit();
    if (e.key === "Escape") {
      setEditing(false);
      setEditValue(task.title);
    }
  };

  const formattedDate = new Date(task.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <li
      className={`task-item ${task.completed ? "task-item--completed" : ""} ${busy ? "task-item--busy" : ""}`}
      id={`task-${task.id}`}
    >
      {/* Checkbox */}
      <button
        className="task-item__check"
        onClick={handleToggle}
        disabled={busy}
        aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
        id={`toggle-${task.id}`}
      >
        {task.completed && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </button>

      {/* Title / edit input */}
      <div className="task-item__body">
        {editing ? (
          <input
            className="task-item__edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleEditSubmit}
            onKeyDown={handleKeyDown}
            maxLength={200}
            autoFocus
          />
        ) : (
          <span
            className="task-item__title"
            onDoubleClick={() => {
              if (!task.completed) {
                setEditing(true);
                setEditValue(task.title);
              }
            }}
          >
            {task.title}
          </span>
        )}
        <span className="task-item__date">{formattedDate}</span>
      </div>

      {/* Actions */}
      <div className="task-item__actions">
        {!task.completed && !editing && (
          <button
            className="task-item__action-btn task-item__action-btn--edit"
            onClick={() => { setEditing(true); setEditValue(task.title); }}
            disabled={busy}
            aria-label="Edit task"
            id={`edit-${task.id}`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        )}
        <button
          className="task-item__action-btn task-item__action-btn--delete"
          onClick={handleDelete}
          disabled={busy}
          aria-label="Delete task"
          id={`delete-${task.id}`}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </button>
      </div>
    </li>
  );
}
