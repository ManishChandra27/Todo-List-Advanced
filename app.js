const inpTask = document.querySelector(".input-bar input");
const taskList = document.querySelector(".task-list");
const clearBtn = document.querySelector(".btn-clear");
const saveBtn = document.querySelector(".inp-btn");
const categoryList = document.querySelector(".list");


let todos = JSON.parse(localStorage.getItem("tasks")) || [];
let currentCategory = "today";
renderTodos();

saveTodo=()=>{
localStorage.setItem("tasks", JSON.stringify(todos));
}
// ================= ADD TODO =================
function addTodo() {
    const text = inpTask.value.trim();
    if (text === "") return;

    todos.push({
        id: Date.now(),
        text: text,
        isCompleted: false,
        category: currentCategory
    });

    inpTask.value = "";
    
    renderTodos();
    saveTodo();

}

// Enter key support
inpTask.addEventListener("keyup", (e) => {
    if (e.key === "Enter") addTodo();
});

// Button click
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
        checkbox.checked = todo.isCompleted;

        const span = document.createElement("span");
        span.className = "todo-task";
        span.innerText = todo.text;

        const del = document.createElement("i");
        del.className = "uil uil-trash";

        if (todo.isCompleted) {
            li.classList.add("checked");
        }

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

    // Delete
    if (e.target.classList.contains("uil-trash")) {
        todos = todos.filter(t => t.id !== id);
        renderTodos();
        saveTodo();
        return;
    }else{
           
            const todo=todos.find(t=>t.id===id);
            todo.isCompleted=!todo.isCompleted;
            renderTodos();
            saveTodo();
        }
});

// ================= CATEGORY CHANGE =================
categoryList.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;

    document.querySelectorAll(".list li").forEach(item =>
        item.classList.remove("active")
    );

    li.classList.add("active");
    currentCategory = li.dataset.category;

    renderTodos();
});

// ================= CLEAR ALL =================
clearBtn.addEventListener("click", () => {
    if (!confirm("Delete all tasks in this category?")) return;

    todos = todos.filter(t => t.category !== currentCategory);
    renderTodos();
    saveTodo();
});

// ================= UPDATE COUNT =================
function updateCount() {
    const count = todos.filter(
        t => t.category === currentCategory && !t.isCompleted
    ).length;

    document.querySelector(".pending span").innerText = count;
}
