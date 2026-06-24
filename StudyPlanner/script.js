
const taskInput=document.getElementById('taskInput');
const dateInput=document.getElementById('dateInput');
const taskList=document.getElementById('taskList');
let tasks=JSON.parse(localStorage.getItem('tasks'))||[];
let filter='all';

function save(){
localStorage.setItem('tasks',JSON.stringify(tasks));
render();
}

document.getElementById('addBtn').onclick=()=>{
if(!taskInput.value.trim()) return;
tasks.push({text:taskInput.value,date:dateInput.value,completed:false});
taskInput.value=''; dateInput.value='';
save();
};

function render(){
taskList.innerHTML='';
tasks.filter(t=>filter==='all'||(filter==='completed'&&t.completed)||(filter==='pending'&&!t.completed))
.forEach(task=>{
const i=tasks.indexOf(task);
const li=document.createElement('li');
let due='';
if(task.date){
const days=Math.ceil((new Date(task.date)-new Date())/86400000);
due=days>=0?` (${days} days left)`:' (Overdue)';
}
li.innerHTML=`<span class="${task.completed?'completed':''}">${task.text}${due}</span>
<div>
<button onclick="toggleTask(${i})">✓</button>
<button onclick="deleteTask(${i})">🗑</button>
</div>`;
taskList.appendChild(li);
});
updateProgress();
}

function toggleTask(i){tasks[i].completed=!tasks[i].completed;save();}
function deleteTask(i){tasks.splice(i,1);save();}
function filterTasks(f){filter=f;render();}

function updateProgress(){
const done=tasks.filter(t=>t.completed).length;
const p=tasks.length?Math.round(done/tasks.length*100):0;
document.getElementById('progressText').textContent=p+'%';
document.getElementById('progressFill').style.width=p+'%';
}

document.getElementById('themeBtn').onclick=()=>document.body.classList.toggle('dark');
render();
