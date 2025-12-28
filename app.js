const inpTask=document.querySelector(".input-bar input");
const inpBtn=document.querySelector(".input-bar button");
const taskList=document.querySelector(".task-list");

let count =0;
inpTask.addEventListener("keyup",(e)=>{
    if(e.key=="Enter" && inpTask.value.length > 0){
        if(inpTask.value.trim() === "") return;
       
        let li=`<li id="today">
        <input type="checkbox">
        <span class="todo-task">${inpTask.value.trim()}</span>
        <i class="uil uil-trash" ></i>
        </li>`
        taskList.insertAdjacentHTML("beforeend",li);
        inpTask.value="";
        count++;
        changeCount()
        console.log("element added")
    }
})

inpBtn.addEventListener("click",()=>{
    if(inpTask.value.trim() === "") return;
    let li=`<li>
    <input type="checkbox">
    <span class="todo-task">${inpTask.value}</span>
    <i class="uil uil-trash"></i>
    </li>`
    taskList.insertAdjacentHTML("beforeend",li);
    inpTask.value="";
    count++;
    changeCount();
    console.log("element added")
})

changeCount=()=>{
    const pending=document.querySelector(".pending span");
    pending.innerText=count;
    
}

changeCount();


taskList.addEventListener("click", (e) => {
    if (e.target.classList.contains("uil-trash")) {
        e.target.parentElement.remove();
        count--;
        changeCount();
        console.log("element removed")
        return;
    }
    if(e.target.closest("li")){
         const li = e.target.closest("li");
        const checkbox = li.querySelector("input");
        if(!checkbox.checked){
            count--;

        }else{
            count++;
        }
        checkbox.checked = !checkbox.checked;
        li.classList.toggle("checked", checkbox.checked);
        
        changeCount();
        
    }
});


const clearBtn=document.querySelector(".btn-clear");
clearBtn.addEventListener("click",()=>{
    taskList.innerHTML="";
    count=0;
    changeCount();
    inpTask.value="";
})


const category=document.querySelector(".list");
category.addEventListener("click",(e)=>{
    if (!e.target.matches("li")) return;

    document.querySelectorAll(".list li").forEach(li => {
        li.classList.remove("active");
    });
    e.target.classList.add("active")
    
})