"use strict";

const addForm = document.getElementById("add-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

// Mảng trạng thái công việc: mỗi phần tử là { id, name, done }
let tasks = [
  { id: 1, name: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, name: "Làm bài tập CSS Grid", done: false },
  { id: 3, name: "Quay video OBS nộp bài", done: false }
];
let nextId = 4;

function renderTasks() {
  taskList.innerHTML = "";

  for (const task of tasks) {
    const item = document.createElement("li");
    item.className = "task-item" + (task.done ? " done" : "");

    const checkButton = document.createElement("button");
    checkButton.type = "button";
    checkButton.className = "check-box";
    checkButton.setAttribute("aria-pressed", String(task.done));
    checkButton.setAttribute("aria-label", task.done ? "Đánh dấu chưa hoàn thành" : "Đánh dấu hoàn thành");
    checkButton.addEventListener("click", function () {
      toggleTask(task.id);
    });

    const nameSpan = document.createElement("span");
    nameSpan.className = "task-name";
    nameSpan.textContent = task.name;
    nameSpan.addEventListener("click", function () {
      toggleTask(task.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Xoá";
    deleteButton.setAttribute("aria-label", "Xoá " + task.name);
    deleteButton.addEventListener("click", function () {
      deleteTask(task.id);
    });

    item.append(checkButton, nameSpan, deleteButton);
    taskList.appendChild(item);
  }

  const remaining = tasks.filter(function (task) {
    return !task.done;
  }).length;
  taskCount.textContent = "Còn " + remaining + " việc chưa hoàn thành";
}

function addTask(name) {
  const trimmed = name.trim();
  if (trimmed === "") return;

  tasks.push({ id: nextId++, name: trimmed, done: false });
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(function (task) {
    return task.id === id ? Object.assign({}, task, { done: !task.done }) : task;
  });
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });
  renderTasks();
}

// <form> hỗ trợ cả bấm nút "Thêm" lẫn phím Enter
addForm.addEventListener("submit", function (event) {
  event.preventDefault();
  addTask(taskInput.value);
  taskInput.value = "";
  taskInput.focus();
});

renderTasks();
