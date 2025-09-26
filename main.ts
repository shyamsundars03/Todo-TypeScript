interface Task {
  id: number;
  text: string;
  done: boolean;
}

class TaskManager {
  private tasks: Task[] = [];
  private taskInput: HTMLInputElement;
  private taskList: HTMLUListElement;

  constructor(inputId: string, listId: string) {
    this.taskInput = document.getElementById(inputId) as HTMLInputElement;
    this.taskList = document.getElementById(listId) as HTMLUListElement;
    this.loadTasks();
    this.renderTasks();
  }

  private saveTasks(): void {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  private loadTasks(): void {
    const stored = localStorage.getItem("tasks");
    if (stored) {
      this.tasks = JSON.parse(stored);
    }
  }

  private renderTasks(): void {
    this.taskList.innerHTML = "";

    this.tasks.forEach((task) => {
      const li = document.createElement("li");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;
      checkbox.onchange = () => this.toggleDone(task.id);

      const span = document.createElement("span");
      span.textContent = task.text;
      if (task.done) span.classList.add("done");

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

  public addTask(): void {
    const text = this.taskInput.value.trim();
    if (!text) return;

    const newTask: Task = {
      id: Date.now(),
      text,
      done: false,
    };

    this.tasks.push(newTask);
    this.taskInput.value = "";
    this.renderTasks();
  }

  private toggleDone(id: number): void {
    this.tasks = this.tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    );
    this.renderTasks();
  }

  private deleteTask(id: number): void {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.renderTasks();
  }

  private editTask(id: number): void {
    const newText = prompt("Edit the task:");
    if (newText !== null) {
      this.tasks = this.tasks.map((task) =>
        task.id === id ? { ...task, text: newText.trim() || task.text } : task
      );
      this.renderTasks();
    }
  }
}

// Initialization
let taskManager: TaskManager;

window.onload = () => {
  taskManager = new TaskManager("taskInput", "taskList");

  const addButton = document.getElementById("addButton") as HTMLButtonElement;
  addButton.onclick = () => taskManager.addTask();
};
