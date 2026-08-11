# ✅ Your To Do

A simple and responsive **To-Do List application** built with HTML, CSS, and JavaScript.

The application allows users to create tasks, mark tasks as completed, delete tasks, track remaining tasks, and switch between light and dark themes. Task data and theme preferences are stored in the browser using **Local Storage**, allowing them to persist after refreshing the page.

---

## 🚀 Live Demo

🔗 https://yourtodo-by-sanjudayal.netlify.app/

---

## 📸 Preview

### Light Mode

![Your To Do - Light Mode](images/Screenshot.png)

### Dark Mode

![Your To Do - Dark Mode](images/dark-theme.png)

---

## ✨ Features

- ➕ Add new tasks
- ✅ Mark tasks as completed
- 🗑️ Delete tasks
- 📊 Display the number of remaining tasks
- 🎉 Display a congratulatory message when all tasks are completed
- 🌙 Toggle between light and dark mode
- 💾 Save tasks using Local Storage
- 💾 Save theme preference using Local Storage
- 🔄 Restore tasks and theme after page refresh
- 📱 Responsive user interface

---

## 🛠️ Built With

- HTML5
- CSS3
- JavaScript (ES6)
- Local Storage API
- Font Awesome

---

## 📚 JavaScript Concepts Practiced

This project helped me practice several important JavaScript concepts:

- DOM Manipulation
- `querySelector()`
- `querySelectorAll()`
- `createElement()`
- Event Listeners
- Arrow Functions
- Function Expressions
- `forEach()`
- `filter()`
- Objects and Arrays
- Template Literals
- Conditional Statements
- Array State Management
- Dynamic HTML Rendering
- `classList`
- Local Storage
- JSON Parsing and Stringifying
- Event Handling
- Form/Input Handling

---

## 💾 Data Persistence

The application uses the browser's **Local Storage** to save tasks and theme preferences.

Tasks are converted into JSON before being stored:

```javascript
localStorage.setItem("tasks", JSON.stringify(tasks));
```

When the application loads, the saved tasks are retrieved:

```javascript
JSON.parse(localStorage.getItem("tasks"))
```

This allows tasks to remain available even after refreshing or reopening the page.

The selected theme is also saved using Local Storage.

---

## 📋 Task Management

Each task is stored as an object containing:

```javascript
{
  id: 123456789,
  text: "Complete JavaScript project",
  completed: false
}
```

The application uses this information to:

- Create tasks
- Track completion status
- Delete individual tasks
- Render tasks dynamically
- Save task data

---

## 📊 Remaining Task Counter

The application dynamically calculates how many tasks are still incomplete.

For example:

```text
Your remaining todos: 2
```

When all tasks are completed, the application displays a congratulatory message:

```text
Congrats! You completed all tasks
```

---

## 🌙 Theme Toggle

Users can switch between:

- Light Mode
- Dark Mode

The selected theme is stored in Local Storage so that the preference remains available after refreshing the page.

```javascript
localStorage.setItem("theme", "dark");
```

---

## 📂 Project Structure

```text
your-to-do/
│
├── index.html
├── style.css
├── script.js
├── images/
│   ├── light-mode.png
│   └── dark-mode.png
└── README.md
```

> Update the file names above if your actual project structure is different.

---

## ▶️ How to Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/sanjudayal/your-to-do.git
```

### 2. Open the project folder

```bash
cd your-to-do
```

### 3. Run the project

Open `index.html` in your browser.

You can also use the **Live Server** extension in VS Code for local development.

---

## 🎯 What I Learned

While building this project, I improved my understanding of JavaScript by learning how to:

- Manage application data using arrays and objects
- Dynamically create and render HTML elements
- Handle user interactions with event listeners
- Update the UI based on application state
- Store and retrieve data using Local Storage
- Implement task completion and deletion
- Persist user preferences
- Create a dark/light theme
- Work with JSON data
- Build a complete interactive frontend application using vanilla JavaScript

---

## 🚀 Future Improvements

- Add task editing functionality
- Add task categories
- Add task priorities
- Add due dates
- Add filtering by completed/pending tasks
- Add search functionality
- Add drag-and-drop task ordering
- Add task completion animations
- Improve accessibility
- Add keyboard shortcuts

---

## 👨‍💻 Author

**Sanju Dayal**

GitHub: https://github.com/sanjudayal

LinkedIn: https://linkedin.com/in/sanjudayal