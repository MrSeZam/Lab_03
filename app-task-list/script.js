const input = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// Завантажує список при старті
document.addEventListener('DOMContentLoaded', loadTaskList);

function addTask() {
    const taskText = input.value.trim();
    if (taskText === "") return;

    createTaskElement(taskText, false);
    saveTaskList(); // Зберігає у LocalStorage

    input.value = "";
    input.focus();
}

function createTaskElement(text, isCompleted) {
    const label = document.createElement('label');
    label.className = 'task-list-item';
    
    label.innerHTML = `
        <input type="checkbox" ${isCompleted ? 'checked' : ''}>
        <span class="task-checkmark"></span>
        <span class="task-text" contenteditable="true" spellcheck="false">${text}</span>
        <button class="delete-btn">✖</button>
    `;

    const textSpan = label.querySelector('.task-text');
    const checkbox = label.querySelector('input');
    const delBtn = label.querySelector('.delete-btn');

    // Щоб клік по тексту для редагування не перемикав галочку
    textSpan.addEventListener('click', (e) => e.preventDefault());

    // Зберігає зміни після редагування
    textSpan.addEventListener('blur', saveTaskList);
    textSpan.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            textSpan.blur();
        }
    });

    checkbox.addEventListener('change', saveTaskList);

    delBtn.addEventListener('click', () => {
        label.remove();
        saveTaskList(); // Оновлює сховище після видалення
    });

    taskList.appendChild(label);
}

function saveTaskList() {
    const tasks = [];
    document.querySelectorAll('.task-list-item').forEach(item => {
        tasks.push({
            text: item.querySelector('.task-text').innerText,
            completed: item.querySelector('input').checked
        });
    });
    localStorage.setItem('myTasks', JSON.stringify(tasks));
}

function loadTaskList() {
    taskList.innerHTML = ""; // Очищає перед завантаженням
    const saved = localStorage.getItem('myTasks');
    if (saved) {
        JSON.parse(saved).forEach(t => createTaskElement(t.text, t.completed));
    }
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});