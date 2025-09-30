function loadComponent(id, file, cssFile) {
  fetch(file)
    .then((res) => res.text())
    .then((html) => {
      document.getElementById(id).innerHTML = html;
      if (cssFile) {
        let link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = cssFile;
        document.head.appendChild(link);
      }
    })
    .catch((err) => console.error(`error`, err));
}
loadComponent(
  "input",
  "./components/input/input.html",
  "./components/input/input.css"
);

const tasks = [
  { id: 0, text: "Task 1", done: false, deleted: false },
  { id: 1, text: "Task 2", done: true, deleted: false },
  { id: 2, text: "Task 3", done: false, deleted: false },
];

renderTasks();


addEvent = document.getElementById("btnAdd");
addEvent.addEventListener("click", function () {
  const task = document.getElementById("task");
  if (task.value != "") {
    tasks.push({
      id: tasks.length,
      text: task.value,
      done: false,
      deleted: false,
    });
    renderTasks();
  }
  console.log(tasks);
});

function renderTasks() {
  const sheet = document.getElementById("sheet");
  sheet.innerHTML = "";

  for (let t of tasks) {
    if (t.deleted) continue;
    const taskLine = document.createElement("span");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = t.done;
    const taskText = document.createElement("span");
    taskText.textContent = t.text;
    const btnDelete = document.createElement("button");
    btnDelete.textContent = "x";
    btnDelete.onclick = function () {
      onclick(t.id);
      renderTasks();
    }
    taskLine.appendChild(checkbox);
    taskLine.appendChild(taskText);
    taskLine.appendChild(btnDelete);
    sheet.appendChild(taskLine);
  }
}

onclick = (id) => {
  for (let t of tasks) {
    if (t.id == id) {
      t.deleted = true;
    }
  }
};