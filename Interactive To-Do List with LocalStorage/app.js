"use strict";

/* ---------- Storage keys ---------- */
const TASKS_KEY = "todo.tasks";
const FILTER_KEY = "todo.filter";
const FILTERS = ["all", "active", "done"];

/* ---------- Element references ---------- */
const form = document.getElementById("form");
const input = document.getElementById("text");
const errorBox = document.getElementById("error");
const list = document.getElementById("list");
const emptyMsg = document.getElementById("empty");
const countEl = document.getElementById("count");
const clearBtn = document.getElementById("clear");
const filterBar = document.getElementById("filters");

/* ---------- Storage (all wrapped in try/catch) ---------- */
function isValidTask(t) {
  return t && typeof t === "object" &&
    typeof t.id === "number" && typeof t.text === "string" && typeof t.done === "boolean";
}

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(TASKS_KEY));
    return Array.isArray(data) ? data.filter(isValidTask) : [];
  } catch (err) {
    return []; // corrupted or unavailable storage must never break the page
  }
}

function save() {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    localStorage.setItem(FILTER_KEY, currentFilter);
  } catch (err) {
    showError("Could not save your tasks (storage unavailable).");
  }
}

function loadFilter() {
  try {
    const f = localStorage.getItem(FILTER_KEY);
    return FILTERS.includes(f) ? f : "all";
  } catch (err) {
    return "all";
  }
}

/* ---------- State: single source of truth ---------- */
let tasks = load();
let currentFilter = loadFilter();
let nextId = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;

/* ---------- Helpers ---------- */
function showError(message) {
  errorBox.textContent = message;
  errorBox.hidden = !message;
}

function visibleTasks() {
  if (currentFilter === "active") return tasks.filter(t => !t.done);
  if (currentFilter === "done") return tasks.filter(t => t.done);
  return tasks;
}

/* ---------- Render: rebuilds the UI from state ---------- */
function render() {
  list.textContent = "";

  const shown = visibleTasks();
  shown.forEach(task => {
    const li = document.createElement("li");
    li.dataset.id = task.id;
    if (task.done) li.classList.add("done");

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.dataset.action = "toggle";
    box.setAttribute("aria-label", "Mark \"" + task.text + "\" as done");

    const label = document.createElement("span");
    label.className = "label";
    label.textContent = task.text; // textContent: safe against injected HTML

    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete";
    del.dataset.action = "delete";
    del.textContent = "Delete";
    del.setAttribute("aria-label", "Delete \"" + task.text + "\"");

    li.append(box, label, del);
    list.append(li);
  });

  // Empty-state message
  if (shown.length === 0) {
    emptyMsg.hidden = false;
    emptyMsg.textContent = tasks.length === 0
      ? "No tasks yet. Add your first one above!"
      : "No " + currentFilter + " tasks.";
  } else {
    emptyMsg.hidden = true;
  }

  // Counter of remaining (not completed) tasks
  const left = tasks.filter(t => !t.done).length;
  countEl.textContent = left + (left === 1 ? " task left" : " tasks left");

  // Clear completed button only useful if something is done
  clearBtn.disabled = !tasks.some(t => t.done);

  // Highlight active filter
  filterBar.querySelectorAll("button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === currentFilter);
  });
}

function update() {
  save();
  render();
}

/* ---------- Events ---------- */

// Add a task (fires on Add click AND on Enter key inside the input)
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) {
    showError("Please type a task first.");
    input.focus();
    return;
  }
  showError("");
  tasks.push({ id: nextId++, text: text, done: false });
  input.value = "";
  input.focus();
  update();
});

input.addEventListener("input", () => showError(""));

// Event delegation: one click listener for toggle + delete
list.addEventListener("click", function (e) {
  const action = e.target.dataset.action;
  if (!action) return;
  const li = e.target.closest("li");
  if (!li) return;
  const id = Number(li.dataset.id);

  if (action === "delete") {
    tasks = tasks.filter(t => t.id !== id);
  } else if (action === "toggle") {
    const task = tasks.find(t => t.id === id);
    if (task) task.done = !task.done;
  }
  update();
});

// Filters (delegation again)
filterBar.addEventListener("click", function (e) {
  const f = e.target.dataset.filter;
  if (!f || !FILTERS.includes(f)) return;
  currentFilter = f;
  update();
});

// Clear completed
clearBtn.addEventListener("click", function () {
  tasks = tasks.filter(t => !t.done);
  update();
});

/* ---------- Start-up ---------- */
render();
