import TaskItem from "./TaskItem";
import "./TaskList.css";

/**
 * Renders the task list, empty state, or loading skeleton.
 */
export default function TaskList({ tasks, loading, onToggle, onDelete, onEdit }) {
  if (loading) {
    return (
      <div className="task-list" id="task-list">
        {[1, 2, 3].map((n) => (
          <div key={n} className="task-skeleton">
            <div className="task-skeleton__check" />
            <div className="task-skeleton__body">
              <div className="task-skeleton__line task-skeleton__line--title" />
              <div className="task-skeleton__line task-skeleton__line--date" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="task-list__empty" id="task-list-empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="task-list__empty-icon">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <line x1="9" y1="9" x2="15" y2="15" />
          <line x1="15" y1="9" x2="9" y2="15" />
        </svg>
        <p className="task-list__empty-text">No tasks found</p>
        <p className="task-list__empty-hint">Add a new task above to get started</p>
      </div>
    );
  }

  return (
    <ul className="task-list" id="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
