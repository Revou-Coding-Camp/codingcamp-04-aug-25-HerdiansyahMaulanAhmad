const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const addBtn = document.getElementById('addBtn');
const filterBtn = document.getElementById('filterBtn');
const deleteAllBtn = document.getElementById('deleteAllBtn');
const taskTable = document.getElementById('taskTable');

let tasks = [];

function renderTasks(taskList) {
  taskTable.innerHTML = '';
  if (taskList.length === 0) {
    taskTable.innerHTML = '<tr><td colspan="4">No task found</td></tr>';
    return;
  }

  taskList.forEach((task, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${task.name}</td>
      <td>${task.date}</td>
      <td>${task.completed ? 'Done' : 'Pending'}</td>
      <td>
        <button onclick="toggleStatus(${index})">✓</button>
        <button onclick="deleteTask(${index})">🗑</button>
      </td>
    `;
    taskTable.appendChild(row);
  });
}

function addTask() {
  const name = taskInput.value.trim();
  const date = dateInput.value;

  if (name === '' || date === '') {
    alert('Please fill in both fields!');
    return;
  }

  tasks.push({ name, date, completed: false });
  taskInput.value = '';
  dateInput.value = '';
  renderTasks(tasks);
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks(tasks);
}

function toggleStatus(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks(tasks);
}

function deleteAll() {
  if (confirm('Are you sure you want to delete all tasks?')) {
    tasks = [];
    renderTasks(tasks);
  }
}

function filterTasks() {
  const filtered = tasks.filter(t => !t.completed);
  renderTasks(filtered);
}

addBtn.addEventListener('click', addTask);
deleteAllBtn.addEventListener('click', deleteAll);
filterBtn.addEventListener('click', filterTasks);

// Initial display
renderTasks(tasks);
