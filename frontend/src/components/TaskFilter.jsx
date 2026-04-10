import "./TaskFilter.css";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "incomplete", label: "Active" },
  { key: "completed", label: "Completed" },
];

/**
 * Filter bar for task completion status.
 * @param {{ current: string, onChange: (key: string) => void, counts: { all: number, incomplete: number, completed: number } }} props
 */
export default function TaskFilter({ current, onChange, counts }) {
  return (
    <div className="task-filter" id="task-filter">
      {FILTERS.map(({ key, label }) => (
        <button
          key={key}
          id={`filter-${key}`}
          className={`task-filter__btn ${current === key ? "task-filter__btn--active" : ""}`}
          onClick={() => onChange(key)}
        >
          {label}
          <span className="task-filter__count">{counts[key]}</span>
        </button>
      ))}
    </div>
  );
}
