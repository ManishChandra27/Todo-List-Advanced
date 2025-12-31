const inpTask = document.querySelector(".input-bar input");
const taskList = document.querySelector(".task-list");
const clearBtn = document.querySelector(".btn-clear");
const saveBtn = document.querySelector(".inp-btn");
const categoryList = document.querySelector(".list");

let todos = [];
let currentCategory = "today";

// ================= ADD TODO =================
function addTodo() {
    const text = inpTask.value.trim();
    if (text === "") return;

    todos.push({
        id: Date.now(),
        text: text,
        completed: false,
        category: currentCategory
    });

    inpTask.value = "";
    renderTodos();
}

// Enter key support
inpTask.addEventListener("keyup", (e) => {
    if (e.key === "Enter") addTodo();
});

// Save button
saveBtn.addEventListener("click", addTodo);

// ================= RENDER TODOS =================
function renderTodos() {
    taskList.innerHTML = "";

    const filtered = todos.filter(t => t.category === currentCategory);

    filtered.forEach(todo => {
        const li = document.createElement("li");
        li.dataset.id = todo.id;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        const span = document.createElement("span");
        span.className = "todo-task";
        span.innerText = todo.text;

        const del = document.createElement("i");
        del.className = "uil uil-trash";

        if (todo.completed) li.classList.add("checked");

        li.append(checkbox, span, del);
        taskList.appendChild(li);
    });

    updateCount();
}

// ================= TASK ACTIONS =================
taskList.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;

    const id = Number(li.dataset.id);
    const todo = todos.find(t => t.id === id);

    if (e.target.classList.contains("uil-trash")) {
        todos = todos.filter(t => t.id !== id);
        renderTodos();
        return;
    }else{
        let checkbox=li.querySelector("input");
        todo.completed =!todo.completed;
        console.log(checkbox)
        renderTodos();
        
        
    }
    
    
});

// ================= CATEGORY CHANGE =================
categoryList.addEventListener("click", (e) => {
    if (!e.target.matches("li")) return;

    document.querySelectorAll(".list li").forEach(li =>
        li.classList.remove("active")
    );

    e.target.classList.add("active");
    currentCategory = e.target.dataset.category;

    renderTodos(); 
});

// ================= CLEAR ALL =================
clearBtn.addEventListener("click", () => {
    if (!confirm("Delete all tasks in this category?")) return;

    todos = todos.filter(t => t.category !== currentCategory);
    renderTodos();
});

// ================= UPDATE COUNT =================
function updateCount() {
    const count = todos.filter(
        t => t.category === currentCategory && !t.completed
    ).length;

    document.querySelector(".pending span").innerText = count;
}
