import Task from "./Task";

export default class TaskManager {
  private tasks: Task[] = [];
  private nextId: number = 1;

  constructor() {
    if (typeof window !== "undefined") {
      this.loadFromStorage();
    }
  }

  addTask(title: string): void {
    const task = new Task(this.nextId, title);
    this.tasks.push(task);
    this.nextId++;
    this.saveToStorage();
  }

  removeTask(id: number): void {
    this.tasks = this.tasks.filter(task => task.getId() !== id);
    this.saveToStorage();
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  toggleTask(id: number): void {
    const task = this.tasks.find(t => t.getId() === id);
    if (task) {
      task.toggleComplete();
      this.saveToStorage();
    }
  }

  private saveToStorage(): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(
      "tasks",
      JSON.stringify(this.tasks.map(t => ({
        id: t.getId(),
        title: t.getTitle(),
        isCompleted: t.getStatus()
      })))
    );
    localStorage.setItem("nextId", this.nextId.toString());
  }

  private loadFromStorage(): void {
    if (typeof window === "undefined") return;

    const storedTasks = localStorage.getItem("tasks");
    const storedNextId = localStorage.getItem("nextId");

    if (storedTasks) {
      const parsed = JSON.parse(storedTasks);
      this.tasks = parsed.map(
        (t: any) => new Task(t.id, t.title, t.isCompleted)
      );
    }

    if (storedNextId) {
      this.nextId = parseInt(storedNextId, 10);
    }
  }
}
