let tasks = JSON.parse(localStorage.getItem("tasks")) || [
  {id:1, title:"Design Homepage", assignee:"Yadvendra", priority:"High", status:"todo", comments:[]},
  {id:2, title:"Build Login Page", assignee:"Rahul", priority:"Medium", status:"doing", comments:["Working on it"]},
  {id:3, title:"Setup GitHub Repo", assignee:"Yadvendra", priority:"Low", status:"done", comments:[]}
];

const savedProject = localStorage.getItem("project");
if (savedProject) document.getElementById("currentProject").innerText = savedProject;

function createProject() {
  const name = document.getElementById("projectName").value.trim();
  if (!name) return alert("Enter project name");
  document.getElementById("currentProject").innerText = name;
  localStorage.setItem("project", name);
  document.getElementById("projectName").value = "";
}

function addTask() {
  const title = document.getElementById("taskTitle").value.trim();
  const assignee = document.getElementById("assignee").value.trim() || "Unassigned";
  const priority = document.getElementById("priority").value;
  if (!title) return alert("Enter task name");

  tasks.push({id:Date.now(), title, assignee, priority, status:"todo", comments:[]});
  document.getElementById("taskTitle").value = "";
  document.getElementById("assignee").value = "";
  saveAndShow();
}

function moveTask(id, status) {
  tasks.find(t => t.id === id).status = status;
  saveAndShow();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveAndShow();
}

function addComment(id) {
  const text = prompt("Write a comment:");
  if (!text) return;
  tasks.find(t => t.id === id).comments.push(text);
  saveAndShow();
}

function taskCard(t) {
  return `
  <div class="task">
    <span class="priority ${t.priority}">${t.priority}</span>
    <h4>${t.title}</h4>
    <p>👤 Assigned to: ${t.assignee}</p>
    ${t.comments.map(c => `<div class="comment">💬 ${c}</div>`).join("")}
    <button onclick="moveTask(${t.id},'todo')">To Do</button>
    <button onclick="moveTask(${t.id},'doing')">Doing</button>
    <button onclick="moveTask(${t.id},'done')">Done</button>
    <button onclick="addComment(${t.id})">Comment</button>
    <button class="delete" onclick="deleteTask(${t.id})">Delete</button>
  </div>`;
}

function saveAndShow() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  ["todo","doing","done"].forEach(status => {
    const list = tasks.filter(t => t.status === status);
    document.getElementById(status).innerHTML = list.map(taskCard).join("");
    document.getElementById(status + "Count").innerText = list.length;
  });
}

saveAndShow();