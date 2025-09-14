const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

// Load saved tasks from localStorage when page loads
window.addEventListener("DOMContentLoaded", loadTasks);

// Add task on button click
addBtn.addEventListener("click", () => {
  const task = input.value.trim();
  if (task) {
    addTask(task);
    saveTask(task);
    input.value = "";
  }
});

// Add task to UI
function addTask(task) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span>${task}</span>
    <button class="delete-btn">Delete</button>
  `;
  todoList.appendChild(li);

  // Delete task
  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
    removeTask(task);
  });
}

// Save task to localStorage
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTask(task));
}

// Remove task from localStorage
function removeTask(taskToRemove) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(task => task !== taskToRemove);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
