
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const memberSelect = document.getElementById("memberSelect");
const taskList = document.getElementById("taskList");
const totalEl = document.getElementById("totalTasks");
const completedEl = document.getElementById("completedTasks");
const pendingEl = document.getElementById("pendingTasks");

let tasks = JSON.parse(localStorage.getItem("studymate-tasks")) || [];

function saveTasks(){ localStorage.setItem("studymate-tasks", JSON.stringify(tasks)); }
function updateCounts(){
  totalEl.textContent = tasks.length;
  completedEl.textContent = tasks.filter(t => t.done).length;
  pendingEl.textContent = tasks.length - tasks.filter(t => t.done).length;
}
function renderTasks(){
  taskList.innerHTML = "";
  if(tasks.length === 0){
    taskList.innerHTML = '<li style="color:#888">No tasks yet. Add your first task! 📚</li>';
  }
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.done ? " done" : "");
    li.innerHTML = `<label style="display:flex;gap:10px;cursor:pointer"><input type="checkbox" ${task.done ? "checked" : ""} onchange="toggleTask(${index})"><span>${task.text} <small style="color:#2b5aa6;background:#e0eaff;padding:2px 8px;border-radius:10px;font-size:11px">👤 ${task.member}</small></span></label><button onclick="deleteTask(${index})" style="background:none;border:none;cursor:pointer">❌</button>`;
    taskList.appendChild(li);
  });
  updateCounts(); saveTasks();
}
function toggleTask(i){ tasks[i].done = !tasks[i].done; renderTasks(); }
function deleteTask(i){ tasks.splice(i,1); renderTasks(); }
taskForm.addEventListener("submit", function(e){
  e.preventDefault();
  const text = taskInput.value.trim();
  if(text === "") return;
  tasks.push({text: text, member: memberSelect.value, done: false});
  taskInput.value = "";
  renderTasks();
});
renderTasks();