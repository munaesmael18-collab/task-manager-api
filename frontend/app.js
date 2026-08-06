const API_BASE = "http://localhost:5000/api/tasks";

const taskList = document.getElementById("task-list");
const taskForm = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const priorityInput = document.getElementById("priority");
const priorityFilter = document.getElementById("priority-filter");
const statusMessage = document.getElementById("status-message");

function showMessage(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.style.color = isError ? "#b3261e" : "green";

  setTimeout(() => {
    statusMessage.textContent = "";
  }, 3000);
}

async function loadTasks() {
  try {
    const priority = priorityFilter.value;
    const url = priority ? `${API_BASE}?priority=${priority}` : API_BASE;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to load tasks");

    const tasks = await res.json();
    renderTasks(tasks);
  } catch (err) {
    showMessage(err.message, true);
  }
}

function renderTasks(tasks) {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = "<p>No tasks yet.</p>";
    return;
  }

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
      <input type="checkbox" ${task.completed ? "checked" : ""} data-id="${task.id}" class="toggle-btn" />
      <span class="task-title">${escapeHtml(task.title)}</span>
      <span class="priority-badge priority-${task.priority}">${task.priority}</span>
      <button class="delete-btn" data-id="${task.id}">Delete</button>
    `;

    taskList.appendChild(li);
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

taskForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const newTask = {
    title: titleInput.value.trim(),
    priority: priorityInput.value,
  };

  try {
    const res = await fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTask),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || "Failed to create task");
    }

    titleInput.value = "";
    priorityInput.value = "";

    showMessage("Task added successfully!");

    loadTasks();
  } catch (err) {
    showMessage(err.message, true);
  }
});

taskList.addEventListener("change", async (e) => {
  if (!e.target.classList.contains("toggle-btn")) return;

  const id = e.target.dataset.id;
  const completed = e.target.checked;

  try {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed }),
    });

    if (!res.ok) throw new Error("Failed to update task");
    showMessage("Task updated!");

loadTasks();
  } catch (err) {
    showMessage(err.message, true);
  }
});

taskList.addEventListener("click", async (e) => {
  if (!e.target.classList.contains("delete-btn")) return;

  const id = e.target.dataset.id;
  if (!confirm("Are you sure you want to delete this task?")) return;
  
  try {
    const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete task");
    showMessage("Task deleted!");
   loadTasks();
  } catch (err) {
    showMessage(err.message, true);
  }
});

priorityFilter.addEventListener("change", loadTasks);

loadTasks();
