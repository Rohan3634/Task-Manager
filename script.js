// Simple Login Simulation
function login() {
    const user = document.getElementById('username').value;
    if (user) {
        document.getElementById('auth-section').style.display = 'none';
        document.getElementById('task-section').style.display = 'block';
    }
}

// CRUD Operations
function addTask() {
    const input = document.getElementById('taskInput');
    if (input.value === '') return;

    const li = document.createElement('li');
    li.innerHTML = `
        <span>${input.value}</span>
        <button onclick="this.parentElement.remove()" style="background:red;">Delete</button>
    `;
    
    // Add Update (Click text to edit)
    li.querySelector('span').onclick = function() {
        const newVal = prompt("Update task:", this.innerText);
        if (newVal) this.innerText = newVal;
    };

    document.getElementById('taskList').appendChild(li);
    input.value = '';
}