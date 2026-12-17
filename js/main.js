var inputTask = document.getElementById("task-input");
var submitTask = document.getElementById("add-new-task");
var taskList = document.getElementById("task-list");
var hiddenImage = document.querySelector(".the_hidden_part");
var taskAlert = document.querySelector(".Alert");
var taskNameExistAlert = document.querySelector(".existAlert");
var NumbersOfTasks = document.querySelector(".Number-of-tasks");
var completeButton = document.querySelector(".complete-btn");
var finishAll = document.querySelector(".finish-btn");
var deleteAll = document.querySelector(".delete-all-btn");
var popUp = document.querySelector(".success-modal");
var OkButton = document.querySelector(".modal-close-btn");
var taskContainer = [];
var currentIndex = null;

function updateNumber() {
  NumbersOfTasks.textContent = "Task: " + taskContainer.length;
}

function HiddenImage() {
  if (!hiddenImage) return;
  if (taskContainer.length > 0) {
    hiddenImage.classList.add("d-none");
  } else {
    hiddenImage.classList.remove("d-none");
  }
}

if (localStorage.getItem("tasks") != null) {
  taskContainer = JSON.parse(localStorage.getItem("tasks"));
  displayTasks(taskContainer);
}
HiddenImage();
updateNumber();
updateCompleted();

function addTask() {
  var taskValue = inputTask.value.trim();
  var NewTask = {
    name: taskValue,
    completed: false,
  };
  if (NewTask.name == "") return;
  if (!checkTaskValidation()) return;
  taskContainer.push(NewTask);
  saveAndRender();
  inputTask.value = "";
}

function displayTasks(arr) {
  var tasks = "";
  for (var i = 0; i < arr.length; i++) {
    tasks += `
      <li class="MyTask list-unstyled">
        <input type="checkbox" class="checkbox" onchange="finishTask(${i})" ${arr[i].completed ? "checked" : ""} />
        <span ${arr[i].completed ? `class="text-decoration-line-through"` : ""} >${arr[i].name}</span>
        <div class="task-button">
          <button class="edit-btn btn btn-warning" onclick="setTaskForUpdate(${i})">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button class="delete-btn btn btn-danger" onclick="deleteTask(${i})">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </li>`;
  }
  taskList.innerHTML = tasks;
}

function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(taskContainer));
  displayTasks(taskContainer);
  updateNumber();
  updateCompleted();
  HiddenImage();
}

function deleteTask(index) {
  taskContainer.splice(index, 1);
  if (currentIndex !== null) {
    currentIndex = null;
    inputTask.value = "";
  }
  saveAndRender();
}

function setTaskForUpdate(index) {
  inputTask.value = taskContainer[index].name;
  inputTask.focus();
  currentIndex = index;
}

function updateTask() {
  var updatedValue = inputTask.value.trim();
  if (!updatedValue) return;
  if (!checkTaskValidation()) return;
  taskContainer[currentIndex].name = updatedValue;
  currentIndex = null;
  inputTask.value = "";
  saveAndRender();
}

submitTask.addEventListener("click", function (event) {
  event.preventDefault();
  if (currentIndex === null) {
    addTask();
  } else {
    updateTask();
  }
});

function checkTaskExist() {
  for (var i = 0; i < taskContainer.length; i++) {
    if (taskContainer[i].name === inputTask.value.trim()) {
      return "exist";
    }
  }

  return "";
}

function checkTaskValidation() {
  if (checkTaskExist() === "exist") {
    taskNameExistAlert.classList.remove("d-none");
    return false;
  } else {
    taskNameExistAlert.classList.add("d-none");
    return true;
  }
}
inputTask.addEventListener("input", function () {
  taskNameExistAlert.classList.add("d-none");
});

function finishTask(index) {
  if (!taskContainer[index].completed) {
    taskContainer[index].completed = true;
  } else {
    taskContainer[index].completed = false;
  }
  saveAndRender();
}

function updateCompleted() {
  var count = 0;
  for (var i = 0; i < taskContainer.length; i++) {
    if (taskContainer[i].completed === true) {
      count++;
    }
  }
  completeButton.textContent = "Complete " + count;
}

finishAll.addEventListener("click", function () {
  if (taskContainer.length === 0) return;
  for (var i = 0; i < taskContainer.length; i++) {
    taskContainer[i].completed = true;
  }
  saveAndRender();
  successModal.classList.add("active");
  OkButton.addEventListener("click", function () {
    successModal.classList.remove("active");
  });
});

deleteAll.addEventListener("click", function () {
  for (var i = 0; i < taskContainer.length; i++) {
    taskContainer.length = 0;
  }
  saveAndRender();
});
