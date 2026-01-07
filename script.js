document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const timeInput = document.getElementById('timeInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');

    // Load tasks from LocalStorage
    let tasks = JSON.parse(localStorage.getItem('chronoTasks')) || [];

    function saveTasks() {
        localStorage.setItem('chronoTasks', JSON.stringify(tasks));
    }

    function renderTasks() {
        taskList.innerHTML = '';

        if (tasks.length === 0) {
            taskList.innerHTML = '<div class="empty-state">No tasks planned yet. Add one to get started!</div>';
            return;
        }

        // Sort tasks by time
        tasks.sort((a, b) => a.time.localeCompare(b.time));

        tasks.forEach((task, index) => {
            const taskEl = document.createElement('div');
            taskEl.className = 'task-item';
            taskEl.innerHTML = `
                <div class="task-name">${task.name}</div>
                <div class="task-time">${formatTime(task.time)}</div>
                <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
            `;
            taskList.appendChild(taskEl);
        });
    }

    function formatTime(timeStr) {
        if (!timeStr) return '--:--';
        const [hours, minutes] = timeStr.split(':');
        const h = parseInt(hours);
        const ampm = h >= 12 ? 'PM' : 'AM';
        const hh = h % 12 || 12;
        return `${hh}:${minutes} ${ampm}`;
    }

    window.addTask = () => {
        const name = taskInput.value.trim();
        const time = timeInput.value;

        if (!name || !time) {
            alert('Please enter both a task name and a time.');
            return;
        }

        tasks.push({ name, time });
        saveTasks();
        renderTasks();

        // Clear inputs
        taskInput.value = '';
        timeInput.value = '';
        taskInput.focus();
    };

    window.deleteTask = (index) => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    };

    addBtn.addEventListener('click', addTask);

    // Enter key support
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') timeInput.focus();
    });

    timeInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    // Initial render
    renderTasks();
});
