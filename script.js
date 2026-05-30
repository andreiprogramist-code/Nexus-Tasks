// Стан додатку
let tasks = JSON.parse(localStorage.getItem('pro-todos')) || [];
let currentFilter = 'all';

// DOM Елементи
const taskInput = document.getElementById('task-input');
const prioritySelect = document.getElementById('priority-select');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const statsText = document.getElementById('task-stats');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearBtn = document.getElementById('clear-completed');

// Ініціалізація
document.addEventListener('DOMContentLoaded', renderTasks);

// Обробники подій
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.dataset.filter;
        renderTasks();
    });
});

clearBtn.addEventListener('click', () => {
    tasks = tasks.filter(task => !task.completed);
    saveAndRender();
});

// Функції логіки
function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    const newTask = {
        id: Date.now().toString(),
        text: text,
        priority: prioritySelect.value,
        completed: false
    };

    tasks.unshift(newTask); // Додаємо на початок списку
    taskInput.value = '';
    saveAndRender();
}

function toggleTask(id) {
    tasks = tasks.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveAndRender();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRender();
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    const newText = prompt('Редагувати завдання:', task.text);
    if (newText !== null && newText.trim() !== '') {
        task.text = newText.trim();
        saveAndRender();
    }
}

// Функції відображення
function renderTasks() {
    taskList.innerHTML = '';
    
    let filteredTasks = tasks;
    if (currentFilter === 'active') filteredTasks = tasks.filter(t => !t.completed);
    if (currentFilter === 'completed') filteredTasks = tasks.filter(t => t.completed);

    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');

        li.innerHTML = `
            <div class="priority-dot prio-${task.priority}"></div>
            <div class="task-content">
                <span class="task-text">${task.text}</span>
            </div>
            <div class="actions">
                <button class="btn-edit" onclick="editTask('${task.id}')"><i class="fas fa-pen"></i></button>
                <button class="btn-complete" onclick="toggleTask('${task.id}')"><i class="fas fa-check"></i></button>
                <button class="btn-delete" onclick="deleteTask('${task.id}')"><i class="fas fa-trash"></i></button>
            </div>
        `;
        taskList.appendChild(li);
    });

    updateStats();
}

function updateStats() {
    const activeTasks = tasks.filter(t => !t.completed).length;
    statsText.innerText = `${activeTasks} завдань залишилось`;
}

function saveAndRender() {
    localStorage.setItem('pro-todos', JSON.stringify(tasks));
    renderTasks();
}