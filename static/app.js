const form = document.querySelector("#task-form");
const input = document.querySelector("#task-title");
const list = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");
const count = document.querySelector("#task-count");
const message = document.querySelector("#message");

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.className = isError ? "message error" : "message";
}

function renderTasks(tasks) {
  list.replaceChildren();
  emptyState.hidden = tasks.length > 0;
  count.textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"}`;

  for (const task of tasks) {
    const item = document.createElement("li");
    item.className = "task-item";

    const label = document.createElement("label");
    label.className = task.completed ? "task-title completed" : "task-title";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(task.completed);
    checkbox.addEventListener("change", async () => {
      try {
        await request(`/api/tasks/${task.id}`, {
          method: "PATCH",
          body: JSON.stringify({ completed: checkbox.checked })
        });
        await loadTasks();
      } catch (error) {
        showMessage(error.message, true);
      }
    });

    const title = document.createElement("span");
    title.textContent = task.title;
    label.append(checkbox, title);

    const remove = document.createElement("button");
    remove.className = "delete-button";
    remove.type = "button";
    remove.textContent = "Delete";
    remove.addEventListener("click", async () => {
      try {
        await request(`/api/tasks/${task.id}`, { method: "DELETE" });
        showMessage("Task deleted.");
        await loadTasks();
      } catch (error) {
        showMessage(error.message, true);
      }
    });

    item.append(label, remove);
    list.append(item);
  }
}

async function loadTasks() {
  try {
    const tasks = await request("/api/tasks");
    renderTasks(tasks);
  } catch (error) {
    showMessage(error.message, true);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;

  try {
    await request("/api/tasks", {
      method: "POST",
      body: JSON.stringify({ title })
    });
    input.value = "";
    showMessage("Task added.");
    await loadTasks();
  } catch (error) {
    showMessage(error.message, true);
  }
});

loadTasks();
