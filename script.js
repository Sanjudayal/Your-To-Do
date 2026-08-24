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
    checkBoxInput.classList.add("task-checkbox");
    checkBoxInput.checked = task.completed;

    const textPara = document.createElement("p");
    textPara.textContent = task.text;

    if (task.completed) {
      textPara.classList.add("task-completed");
    }

    const btnContainer = document.createElement("div");
    btnContainer.classList.add("btn-container");

    let editBtn = document.createElement("button");
    editBtn.classList.add("edit-btn");
    editBtn.title = "Edit Task";
    editBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 20h9" />
  <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
</svg>`;

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.title = "Delete Task";
    deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M3 6h18"></path>
  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
</svg>`;

    const checkboxCheckedFunc = function (event) {
      task.completed = checkBoxInput.checked;

      if (checkBoxInput.checked) {
        textPara.classList.add("task-completed");
      } else {
        textPara.classList.remove("task-completed");
      }
      saveTasksStorage();
      rendarTasks();
      remainingTaskCountFunc();
    };

    // ==============================
    // edit task function
    // ==============================

    const editTaskFun = function () {
      editBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <polyline points="20 6 9 17 4 12" />
</svg>`;

      const editInput = document.createElement("input");
      editInput.type = "text";
      editInput.name = "task";
      editInput.value = task.text;
      textPara.replaceWith(editInput);
      editInput.focus();
      editInput.select();
      editInput.classList.add("edit-input");
      checkBoxInput.disabled = true;

      const saveEditFunc = function () {
        const updatedText = editInput.value.trim();
        if (updatedText === "") {
          alert("Task cannot be empty");
          return;
        }

        task.text = updatedText;
        editBtn.innerHTML = `<svg xmlns="http://w3.org" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 20h9" />
  <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
</svg>`;
        saveTasksStorage();
        rendarTasks();
      };
      editBtn.removeEventListener("click", editTaskFun);
      editBtn.addEventListener("click", saveEditFunc);
    };

    editBtn.addEventListener("click", editTaskFun);

    // ************* saved task function ********************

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
    newTask.appendChild(btnContainer);

    btnContainer.appendChild(deleteBtn);
    if (!task.completed) {
      btnContainer.appendChild(editBtn);
    }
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
