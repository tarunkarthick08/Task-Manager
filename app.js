// GET HTML ELEMENTS

let tasks = load();

const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");

const count = document.getElementById("count");
const total = document.getElementById("total");
const empty = document.getElementById("empty");

const clear = document.getElementById("clear");

const filters = document.querySelector(".filters");

let currentFilter = "all";


// LOAD DATA FROM LOCAL STORAGE

function load() {

    try {

        const saved = JSON.parse(
            localStorage.getItem("tasks")
        );

        return Array.isArray(saved) ? saved : [];

    } catch (error) {

        return [];

    }

}


// SAVE DATA TO LOCAL STORAGE

function save() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


// DISPLAY TASKS

function render() {

    list.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "active") {
            return !task.done;
        }

        if (currentFilter === "done") {
            return task.done;
        }

        return true;

    });


    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.done) {
            li.classList.add("done");
        }

        li.dataset.id = task.id;


        // Checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.done;

        checkbox.dataset.action = "toggle";


        // Task Text

        const span = document.createElement("span");

        span.textContent = task.text;


        // Delete Button

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.className = "delete-btn";

        deleteBtn.dataset.action = "delete";


        li.append(checkbox, span, deleteBtn);

        list.append(li);

    });


    // UPDATE COUNTER

    const remaining = tasks.filter(function(task) {

        return !task.done;

    }).length;


    count.textContent = remaining + " tasks left";

    total.textContent = tasks.length + " total tasks";


    // EMPTY MESSAGE

    empty.hidden = filteredTasks.length !== 0;


}


// ADD NEW TASK

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        return;
    }


    const newTask = {

        id: Date.now() + Math.random(),

        text: text,

        done: false

    };


    tasks.push(newTask);

    input.value = "";

    save();

    render();

});


// COMPLETE AND DELETE TASKS

list.addEventListener("click", function(event) {

    const action = event.target.dataset.action;

    if (!action) {
        return;
    }

    const li = event.target.closest("li");

    if (!li) {
        return;
    }

    const id = Number(li.dataset.id);


    // DELETE TASK

    if (action === "delete") {

        tasks = tasks.filter(function(task) {

            return task.id !== id;

        });

    }


    // COMPLETE TASK

    if (action === "toggle") {

        tasks.forEach(function(task) {

            if (task.id === id) {

                task.done = !task.done;

            }

        });

    }


    save();

    render();

});


// FILTER TASKS

filters.addEventListener("click", function(event) {

    if (!event.target.matches(".filter")) {
        return;
    }

    currentFilter = event.target.dataset.filter;

    document.querySelectorAll(".filter").forEach(function(btn) {

        btn.classList.remove("active");

    });

    event.target.classList.add("active");

    render();

});


// CLEAR COMPLETED TASKS

clear.addEventListener("click", function() {

    tasks = tasks.filter(function(task) {

        return !task.done;

    });

    save();

    render();

});


// INITIAL DISPLAY

render();