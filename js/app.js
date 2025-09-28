const taskInput = document.getElementById("task-input");
const dateInput = document.getElementById("date-input");
const addbutton = document.getElementById("add-button");
const editButton = document.getElementById("edit-button");
const alertMessage = document.getElementById("alert-message");
const todosBody = document.querySelector("tbody");
const deleteAllButton = document.getElementById("delete-all-button");
const fliterButton = document.querySelectorAll(".filter-todos");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

const genetateId = () => {
  return Math.round(
    Math.random() * Math.random() * Math.pow(10, 15)
  ).toString();
};

const showAlert = (message, type) => {
  alertMessage.innerHTML = "";
  const alert = document.createElement("p");
  alert.innerText = message;
  alert.classList.add("alert");
  alert.classList.add(`alert-${type}`);
  alertMessage.append(alert);

  setTimeout(() => {
    alert.style.display = "none";
  }, 2000);
};

const savetolocalStorage = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

const displayTodos = (data) => {
  const todoList = data ? data : todos;
  todosBody.innerHTML = "";
  if (!todoList.length) {
    todosBody.innerHTML = "<tr><td colspan='4'>No task found! </td></tr>";
    return;
  }
  todoList.forEach((todo) => {
    todosBody.innerHTML =
      todosBody.innerHTML +
      `
    <tr>
    <td>${todo.task}</td>
    <td>${todo.date || "No Date"}</td>
    <td>${todo.completed ? "Completed" : "Pending"}</td>
    <td>
       <button onclick=editHandler('${todo.id}')>Edit</button>
       <button onclick="toggelHandler('${todo.id}')">${
        todo.completed ? "Undo" : "Done"
      }</button>
       <button onclick="deleteHandler('${todo.id}')">Delete</button>
    </td>

    </tr>
    `;
  });
};

const addHandler = () => {
  const task = taskInput.value;
  const date = dateInput.value;
  const todo = {
    id: genetateId(),
    completed: false,
    task,
    date,
  };

  if (task) {
    todos.push(todo);
    savetolocalStorage();
    displayTodos();
    taskInput.value = "";
    dateInput.value = "";
    console.log(todos);
    showAlert("Todo added successfully", "success");
  } else {
    showAlert("Please enter a todo!", "error");
  }
};

const deleteallHandler = () => {
  if (todos.length) {
    todos = [];
    savetolocalStorage();
    displayTodos();
    showAlert("All todos cleard successfully", "success");
  } else {
    showAlert("No todos to clear", "error");
  }
};

const deleteHandler = (id) => {
  const newTodos = todos.filter((todo) => todo.id !== id);
  todos = newTodos;
  savetolocalStorage();
  displayTodos();
  showAlert("Todo deleted successfully", "success");
};

const editHandler = (id) => {
  const todo = todos.find((todo) => todo.id === id);
  taskInput.value = todo.task;
  dateInput.value = todo.date;
  addbutton.style.display = "none";
  editButton.style.display = "inline-block";
  editButton.dataset.id = id;
};

const applyEditHandler = (event) => {
  const id = event.target.dataset.id;
  const todo = todos.find((todo) => todo.id === id);
  todo.task = taskInput.value;
  todo.date = dateInput.value;
  taskInput.value = "";
  dateInput.value = "";
  addbutton.style.display = "inline-block";
  editButton.style.display = "none";
  savetolocalStorage();
  displayTodos();
  showAlert("Todo added successfully", "success");
};

const toggelHandler = (id) => {
  const newTodos = todos.map((todo) => {
    if (todo.id === id) {
      return {
        id: todo.id,
        task: todo.task,
        date: todo.date,
        completed: !todo.completed,
      };
    } else {
      return todo;
    }
  });
  todos = newTodos;
  savetolocalStorage();
  displayTodos();
  showAlert("Todo status changed successfully", "success");
};

const filterHandler = (event) => {
  let filterdTodos = null;
  const filter = event.target.dataset.filter;
  switch (filter) {
    case "pending":
      filterdTodos = todos.filter((todo) => todo.completed === false);
      break;
    case "completed":
      filterdTodos = todos.filter((todo) => todo.completed === true);
      break;

    default:
      filterdTodos = todos;
      break;
  }
  displayTodos(filterdTodos);
};
window.addEventListener("load", () => displayTodos());
addbutton.addEventListener("click", addHandler);
deleteAllButton.addEventListener("click", deleteallHandler);
editButton.addEventListener("click", applyEditHandler);
fliterButton.forEach((button) => {
  button.addEventListener("click", filterHandler);
});
