document.addEventListener('DOMContentLoaded', () => {
const TaskInput = document.getElementById('taskInput')
const addTaskBtn = document.getElementById('add-task-btn')
const taskList = document.getElementById('task-list')
const tasklist = document.getElementsByClassName("complete")

const addTask =(event) => {
    event.preventDefault();
const taskText = TaskInput.value.trim();
if(!taskText){
return;
}
const li = document.createElement('li');
li.innerHTML =`
<input type="checkbox" class="checkbox">
<span>${taskText}</span>
`;
li.textContent = taskText;
taskList.appendChild(li);
TaskInput.value = '';
};
addTaskBtn.addEventListener('click',addTask);
TaskInput.addEventListener('keypress',(e) => {
    if(e.key==='Enter'){
    addTask(e);
    }
})
} )

