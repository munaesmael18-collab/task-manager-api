const taskService = require("../services/taskService");

function getTasks(req, res) {
  const { completed, priority } = req.query;
  const tasks = taskService.getAllTasks({ completed, priority });
  res.status(200).json(tasks);
}

function getTask(req, res) {
  const task = taskService.getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({ error: `Task with id ${req.params.id} not found` });
  }

  res.status(200).json(task);
}

function createTask(req, res) {
  const errors = taskService.validateNewTask(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ error: "Invalid task data", details: errors });
  }

  const newTask = taskService.createTask(req.body);
  res.status(201).json(newTask);
}

function updateTask(req, res) {
  const existing = taskService.getTaskById(req.params.id);

  if (!existing) {
    return res.status(404).json({ error: `Task with id ${req.params.id} not found` });
  }

  try {
    const updated = taskService.updateTask(req.params.id, req.body);
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

function deleteTask(req, res) {
  const deleted = taskService.deleteTask(req.params.id);

  if (!deleted) {
    return res.status(404).json({ error: `Task with id ${req.params.id} not found` });
  }

  res.status(204).send();
}

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
};
