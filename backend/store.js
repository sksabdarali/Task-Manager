const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "data", "tasks.json");
const DATA_DIR = path.join(__dirname, "data");

/**
 * Simple file-backed task store.
 * Tasks are kept in memory and persisted to a JSON file on every write
 * so that data survives server restarts.
 */
class TaskStore {
  constructor() {
    this.tasks = [];
    this._loadFromFile();
  }

  /** Load tasks from disk (if the file exists). */
  _loadFromFile() {
    try {
      if (fs.existsSync(DATA_FILE)) {
        const raw = fs.readFileSync(DATA_FILE, "utf-8");
        this.tasks = JSON.parse(raw);
        console.log(`Loaded ${this.tasks.length} task(s) from disk.`);
      }
    } catch (err) {
      console.error("Failed to load tasks from file:", err.message);
      this.tasks = [];
    }
  }

  /** Persist current state to disk. */
  _saveToFile() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(DATA_FILE, JSON.stringify(this.tasks, null, 2));
    } catch (err) {
      console.error("Failed to save tasks to file:", err.message);
    }
  }

  /** Return all tasks. */
  getAll() {
    return this.tasks;
  }

  /** Find a single task by id. */
  getById(id) {
    return this.tasks.find((t) => t.id === id) || null;
  }

  /** Create and return a new task. */
  create(task) {
    this.tasks.push(task);
    this._saveToFile();
    return task;
  }

  /** Update an existing task and return it, or null if not found. */
  update(id, updates) {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) return null;

    this.tasks[index] = { ...this.tasks[index], ...updates };
    this._saveToFile();
    return this.tasks[index];
  }

  /** Delete a task by id. Returns true if deleted, false if not found. */
  delete(id) {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) return false;

    this.tasks.splice(index, 1);
    this._saveToFile();
    return true;
  }
}

// Export a singleton instance so every module shares the same data.
module.exports = new TaskStore();
