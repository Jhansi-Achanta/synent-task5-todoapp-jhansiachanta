let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

document.getElementById("taskInput")
.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        addTask();
    }
});

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskCount(){
    document.getElementById("taskCount").textContent =
    `Total Tasks: ${tasks.length}`;
}

function addTask(){

    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if(taskText === ""){
        alert("Enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed:false
    });

    saveTasks();
    displayTasks();

    input.value="";
}

function displayTasks(){

    let taskList = document.getElementById("taskList");
    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = task.text;

        if(task.completed){
            span.classList.add("completed");
        }

        span.onclick = ()=>{
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        };

        let btnGroup = document.createElement("div");
        btnGroup.classList.add("task-buttons");

        let editBtn = document.createElement("button");
        editBtn.textContent="Edit";
        editBtn.classList.add("edit-btn");

        editBtn.onclick = ()=>{
            let newTask = prompt("Edit Task", task.text);

            if(newTask && newTask.trim() !== ""){
                tasks[index].text = newTask;
                saveTasks();
                displayTasks();
            }
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent="Delete";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.onclick = ()=>{
            tasks.splice(index,1);
            saveTasks();
            displayTasks();
        };

        btnGroup.appendChild(editBtn);
        btnGroup.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(btnGroup);

        taskList.appendChild(li);
    });

    updateTaskCount();
}

function clearTasks(){

    if(confirm("Delete all tasks?")){
        tasks=[];
        saveTasks();
        displayTasks();
    }
}

function toggleDarkMode(){
    document.body.classList.toggle("dark");
}