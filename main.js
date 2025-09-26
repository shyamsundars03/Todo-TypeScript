"use strict";
class TaskManager {
    constructor(inputId, listId) {
        this.tasks = [];
        this.taskInput = document.getElementById(inputId);
        this.taskList = document.getElementById(listId);
        this.loadTasks();
        this.renderTasks();
    }
    saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
    }
    loadTasks() {
        const stored = localStorage.getItem("tasks");
        if (stored) {
            this.tasks = JSON.parse(stored);
        }
    }
    renderTasks() {
        this.taskList.innerHTML = "";
        this.tasks.forEach((task) => {
            const li = document.createElement("li");
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.done;
            checkbox.onchange = () => this.toggleDone(task.id);
            const span = document.createElement("span");
            span.textContent = task.text;
            if (task.done)
                span.classList.add("done");
            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.onclick = () => this.editTask(task.id);
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.onclick = () => this.deleteTask(task.id);
            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(editBtn);
            li.appendChild(deleteBtn);
            this.taskList.appendChild(li);
        });
        this.saveTasks();
    }
    addTask() {
        const text = this.taskInput.value.trim();
        if (!text)
            return;
        const newTask = {
            id: Date.now(),
            text,
            done: false,
        };
        this.tasks.push(newTask);
        this.taskInput.value = "";
        this.renderTasks();
    }
    toggleDone(id) {
        this.tasks = this.tasks.map((task) => task.id === id ? Object.assign(Object.assign({}, task), { done: !task.done }) : task);
        this.renderTasks();
    }
    deleteTask(id) {
        this.tasks = this.tasks.filter((task) => task.id !== id);
        this.renderTasks();
    }
    editTask(id) {
        const newText = prompt("Edit the task:");
        if (newText !== null) {
            this.tasks = this.tasks.map((task) => task.id === id ? Object.assign(Object.assign({}, task), { text: newText.trim() || task.text }) : task);
            this.renderTasks();
        }
    }
}
// Initialization
let taskManager;
window.onload = () => {
    taskManager = new TaskManager("taskInput", "taskList");
    const addButton = document.getElementById("addButton");
    addButton.onclick = () => taskManager.addTask();
};
