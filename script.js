// Load tasks on page load
window.onload = function () {
    displayTasks();
};

function addTask(event) {
    event.preventDefault();

    let input = document.getElementById("taskInput");
    let checkbox = document.getElementById("taskCheck");

    let task = input.value.trim();

    if (task === "") {
        alert("Task cannot be empty!");
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({
        text: task,
        completed: checkbox.checked
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
    checkbox.checked = false;

    displayTasks();
}

function displayTasks() {
    let list = document.getElementById("taskList");
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    list.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        list.innerHTML += `
            <li>
                <input type="checkbox"
                    ${tasks[i].completed ? "checked" : ""}
                    onclick="toggleTask(${i})">

                <span style="text-decoration:${tasks[i].completed ? "line-through" : "none"}">
                    ${tasks[i].text}
                </span>

                <button onclick="deleteTask(${i})">X</button>
            </li>
        `;
    }
}

function toggleTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));

    tasks[index].completed = !tasks[index].completed;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

function deleteTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));

    tasks.splice(index, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}