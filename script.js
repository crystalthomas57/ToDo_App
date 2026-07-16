const STORAGE_KEY = "interactive-todo-app-v1";
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const taskCount = document.getElementById("task-count");
const clearCompletedBtn = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter");

let todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let activeFilter = "all";

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function getFilteredTodos() {
  if (activeFilter === "active") {
    return todos.filter((todo) => !todo.completed);
  }

  if (activeFilter === "completed") {
    return todos.filter((todo) => todo.completed);
  }

  return todos;
}

function updateTaskCount() {
  const remaining = todos.filter((todo) => !todo.completed).length;
  taskCount.textContent = `${remaining} task${remaining === 1 ? "" : "s"} left`;
}

function renderTodos() {
  const filteredTodos = getFilteredTodos();

  if (filteredTodos.length === 0) {
    todoList.innerHTML =
      '<li class="empty-state">No tasks here yet. Add one to get started.</li>';
    updateTaskCount();
    return;
  }

  todoList.innerHTML = filteredTodos
    .map(
      (todo) => `
        <li class="todo-item">
          <div class="todo-main">
            <input
              class="todo-checkbox"
              type="checkbox"
              data-id="${todo.id}"
              ${todo.completed ? "checked" : ""}
            />
            <p class="todo-text ${todo.completed ? "completed" : ""}">${todo.text}</p>
          </div>
          <button class="delete-btn" data-id="${todo.id}" aria-label="Delete task">✕</button>
        </li>
      `,
    )
    .join("");

  updateTaskCount();
}

function addTodo(text) {
  const trimmedText = text.trim();
  if (!trimmedText) return;

  todos.unshift({
    id: Date.now(),
    text: trimmedText,
    completed: false,
  });

  saveTodos();
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo,
  );
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
}

function setActiveFilter(filter) {
  activeFilter = filter;
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });
  renderTodos();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTodo(todoInput.value);
  todoInput.value = "";
  todoInput.focus();
});

todoList.addEventListener("change", (event) => {
  const checkbox = event.target.closest(".todo-checkbox");
  if (!checkbox) return;

  toggleTodo(Number(checkbox.dataset.id));
});

todoList.addEventListener("click", (event) => {
  const button = event.target.closest(".delete-btn");
  if (!button) return;

  deleteTodo(Number(button.dataset.id));
});

clearCompletedBtn.addEventListener("click", () => {
  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  renderTodos();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () =>
    setActiveFilter(button.dataset.filter),
  );
});

renderTodos();
