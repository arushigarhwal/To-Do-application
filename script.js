let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

addButton.addEventListener("click", addTask);

function addTask(){
    const text = taskInput.value.trim();
    if (text == "") return alert("Please enter a text");

    tasks.push({ text, done : false});
    taskInput.value = "";
    saveAndRender();
}
function toggleTask(index){
    tasks[index].done = !tasks[index].done;
    saveAndRender();
}
function deleteTask(index){
    tasks.splice(index, 1);
    saveAndRender();
}
function saveAndRender(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}
function renderTasks(){
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span class="${task.done ? 'completed' : ''}">${task.text}</span>
            <div>
                <button onclick="toggleTask(${index})">✅</button>
                <button onclick="deleteTask(${index})">❌</button>
            </div>
        `;
        taskList.appendChild(li);        
    });
}
renderTasks();