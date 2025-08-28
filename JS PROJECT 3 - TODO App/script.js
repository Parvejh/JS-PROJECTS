const input = document.getElementById('taskInput');
const form = document.getElementById('inputForm');
const taskList = document.getElementById('taskList');
const completedTaskOutput = document.getElementById('completedTasks');
const filters = document.querySelectorAll('.filter');

// ✅ Load tasks from storage (filter out invalid entries)
let tasks = load();
let currentId = tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1;

// --- Event Listeners ---

form.addEventListener('submit', e => {
    e.preventDefault();
    const content = input.value.trim();
    if (!content) return;
    addTask(content);
    input.value = "";
});

filters.forEach(filter => {
    filter.addEventListener('click', () => {
        // highlight active filter
        filters.forEach(f => f.classList.remove("active"));
        filter.classList.add("active");
        render(filter.textContent);
    });
});

// --- Functions ---

function addTask(content, isDone = false) {
    const newTask = { id: currentId++, content, isDone };
    tasks.push(newTask);
    save();
    render();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    save();
    render();
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, isDone: !task.isDone } : task
    );
    save();
    render();
}

function render(filter = 'All') {
    let completedCount = 0;
    taskList.innerHTML = "";

    tasks.forEach(task => {
        if (filter === 'Active' && task.isDone) return;
        if (filter === 'Completed' && !task.isDone) return;

        const li = document.createElement('li');
        li.innerHTML = `
            <p id=${task.id} class="taskItem ${task.isDone ? "completed" : ""}">
                ${task.content}
            </p>
            <div class="btns">
                <button class="donebtn">Done</button>
                <button class="deletebtn">Delete</button>
            </div>
        `;

        // --- Editing ---
        const taskText = li.querySelector('p');
        taskText.addEventListener("dblclick", () => makeEditable(li, task, filter));

        // --- Buttons ---
        li.querySelector(".donebtn").addEventListener("click", () => toggleTask(task.id));
        li.querySelector(".deletebtn").addEventListener("click", () => deleteTask(task.id));

        taskList.appendChild(li);

        if (task.isDone) completedCount++;
    });

    completedTaskOutput.innerText = completedCount;
}

function makeEditable(li, task, filter) {
    const input = document.createElement("input");
    input.type = "text";
    input.value = task.content;
    input.className = "editInput";

    li.replaceChild(input, li.querySelector('p'));
    input.focus();

    const saveEdit = () => {
        task.content = input.value.trim() || task.content;
        save();
        render(filter);
    };

    input.addEventListener("keypress", e => e.key === "Enter" && saveEdit());
    input.addEventListener("blur", saveEdit);
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function load() {
    try {
        const raw = localStorage.getItem("tasks");
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr.filter(t => t && typeof t.id === "number") : [];
    } catch {
        console.warn("Corrupt tasks in storage, resetting.");
        return [];
    }
}

// --- Initial Render ---
render();
