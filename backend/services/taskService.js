const tasks = require("../data/taskData");

const VALID_PRIORITIES = ["low", "medium", "high"];

function getNextId() {
  return tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
}

function getAllTasks(filters = {}) {
  let result = tasks;

  // Bonus: filtering with query params (?completed=true&priority=high)
  if (filters.completed !== undefined) {
    const completedBool = filters.completed === "true";
    result = result.filter((t) => t.completed === completedBool);
  }

  if (filters.priority) {
    result = result.filter((t) => t.priority === filters.priority);
  }

  return result;
}

function getTaskById(id) {
  return tasks.find((t) => t.id === Number(id));
}

function validateNewTask(data) {
  const errors = [];

  if (!data.title || typeof data.title !== "string" || !data.title.trim()) {
    errors.push("title is required and must be a non-empty string");
  }

  if (!data.priority || !VALID_PRIORITIES.includes(data.priority)) {
    errors.push(`priority is required and must be one of: ${VALID_PRIORITIES.join(", ")}`);
  }

  return errors;
}

function createTask(data) {
  const newTask = {
    id: getNextId(),
    title: data.title.trim(),
    completed: Boolean(data.completed) || false,
    priority: data.priority,
  };

  tasks.push(newTask);
  return newTask;
}

function updateTask(id, updates) {
  const task = getTaskById(id);
  if (!task) return null;

  if (updates.title !== undefined) {
    if (typeof updates.title !== "string" || !updates.title.trim()) {
      throw new Error("title must be a non-empty string");
    }
    task.title = updates.title.trim();
  }

  if (updates.completed !== undefined) {
    task.completed = Boolean(updates.completed);
  }

  if (updates.priority !== undefined) {
    if (!VALID_PRIORITIES.includes(updates.priority)) {
      throw new Error(`priority must be one of: ${VALID_PRIORITIES.join(", ")}`);
    }
    task.priority = updates.priority;
  }

  return task;
}

function deleteTask(id) {
  const index = tasks.findIndex((t) => t.id === Number(id));
  if (index === -1) return false;

  tasks.splice(index, 1);
  return true;
}

module.exports = {
  getAllTasks,
  getTaskById,
  validateNewTask,
  createTask,
  updateTask,
  deleteTask,
};
