const inputField = document.querySelector("#input-task");
const addTaskBtn = document.querySelector("#add-task-btn");
const taskList = document.querySelector(".task-list");
const remainingTaskCount = document.querySelector(".remaining-task-count");
const themeToggleBtn = document.querySelector(".theme-toggle");

// ===========================
// theme toggle management
// ===========================

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
  themeToggleBtn.innerHTML = `<i class="fa-regular fa-sun"></i>`;
}

themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");

  if (document.body.classList.contains("dark-theme")) {
    themeToggleBtn.innerHTML = `<i class="fa-regular fa-sun"></i>`;
    localStorage.setItem("theme", "dark");
  } else {
    themeToggleBtn.innerHTML = `<i class="fa-regular fa-moon"></i>`;
    localStorage.setItem("theme", "light");
  }
});

// ==================================
// Data management (local storage)
// ==================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const saveTasksStorage = function () {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

// ===================================
// 3. UI management (rendring tasks)
// ===================================

const remainingTaskCountFunc = function () {
  const allTasks = document.querySelectorAll(".task");
  const allCheckedTasks = document.querySelectorAll(".task-completed");
  const totalRemainingTaskCount = allTasks.length - allCheckedTasks.length;
  remainingTaskCount.textContent = totalRemainingTaskCount;

  if (
    allTasks.length !== 0 &&
    allCheckedTasks.length !== 0 &&
    allTasks.length === allCheckedTasks.length
  ) {
    remainingTaskCount.classList.add("congrats-msg");
    remainingTaskCount.textContent = "congrats! you completed all tasks";
  } else {
    remainingTaskCount.classList.remove("congrats-msg");
  }
};

// rendar task function
const rendarTasks = function () {
  taskList.innerHTML = "";
  tasks.forEach((task) => {
    const newTask = document.createElement("li");
    newTask.classList.add("task");

    const leftsection = document.createElement("div");
    leftsection.classList.add("left");

    const checkBoxInput = document.createElement("input");
    checkBoxInput.type = "checkbox";
    checkBoxInput.id = "task-checkbox";
    checkBoxInput.checked = task.completed;

    const textPara = document.createElement("p");
    textPara.textContent = task.text;

    if (task.completed) {
      textPara.classList.add("task-completed");
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.id = "delete-btn";
    deleteBtn.innerHTML = "&times;";

    const checkboxCheckedFunc = function (event) {
      task.completed = checkBoxInput.checked;

      if (checkBoxInput.checked) {
        textPara.classList.add("task-completed");
      } else {
        textPara.classList.remove("task-completed");
      }
      saveTasksStorage();
      remainingTaskCountFunc();
    };

    const deleteTaskFunc = function () {
      // newTask.remove();
      tasks = tasks.filter((t) => t.id !== task.id);
      saveTasksStorage();
      rendarTasks();
      remainingTaskCountFunc();
    };

    taskList.appendChild(newTask);
    newTask.appendChild(leftsection);
    leftsection.appendChild(checkBoxInput);
    leftsection.appendChild(textPara);
    newTask.appendChild(deleteBtn);

    checkBoxInput.addEventListener("change", checkboxCheckedFunc);
    deleteBtn.addEventListener("click", deleteTaskFunc);

    remainingTaskCountFunc();
  });
};

const addTaskFunc = function () {
  const taskText = inputField.value.trim();
  if (taskText === "") {
    alert("input field is empty");
    return;
  }

  const taskObject = {
    id: Date.now(),
    text: taskText,
    completed: false,
  };
  tasks.push(taskObject);
  saveTasksStorage();
  rendarTasks();

  inputField.value = "";
};

addTaskBtn.addEventListener("click", addTaskFunc);
rendarTasks();
