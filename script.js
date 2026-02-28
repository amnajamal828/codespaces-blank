document.addEventListener('DOMContentLoaded', () => {
    const addBtn = document.getElementById('add-btn');
    const newTaskInput = document.getElementById('new-task');
    const tasksList = document.getElementById('tasks');

    function addTask(text) {
        const li = document.createElement('li');
        li.textContent = text;
        const del = document.createElement('button');
        del.textContent = 'Delete';
        del.className = 'delete-btn';
        del.addEventListener('click', () => {
            tasksList.removeChild(li);
        });
        li.appendChild(del);
        tasksList.appendChild(li);
    }

    addBtn.addEventListener('click', () => {
        const val = newTaskInput.value.trim();
        if (val) {
            addTask(val);
            newTaskInput.value = '';
            newTaskInput.focus();
        }
    });

    newTaskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addBtn.click();
        }
    });
});