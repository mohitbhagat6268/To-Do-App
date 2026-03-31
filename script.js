let todos = []; // Array to hold the todo items

function Todo(task){
    this.task = task;
}

const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const list = document.getElementById('taskList');

form.addEventListener("submit", function(event){
    event.preventDefault();

    let taskvalue = input.value;

    if(taskvalue === ""){
        alert("Task can not be empty!");
        return;
    }

    let newTodo = new Todo(taskvalue);

    todos.push(newTodo);

    input.value = "";

    displayTasks();
});

function displayTasks(){
    list.innerHTML = "";

    todos.forEach(function(todo, index){
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.innerText = todo.task;

        // VERY BASIC COMPLETE FEATURE
        span.addEventListener("click", function(){
            span.style.textDecoration = "line-through";
        });

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";

        deleteBtn.addEventListener("click", function(){
            deleteTask(index);
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });
}
function deleteTask(index){
    todos.splice(index, 1);
    displayTasks();
    alert("Task Deleted Successfully");
}
function deleteAll(){
    todos = [];
    displayTasks();
    alert("All Tasks Deleted");
}