export default class Task {
  private id: number;
  private title: string;
  private isCompleted: boolean;

  constructor(id: number, title: string, isCompleted: boolean = false) {
    this.id = id;
    this.title = title;
    this.isCompleted = isCompleted;
  }

  toggleComplete(): void {
    this.isCompleted = !this.isCompleted;
  }

  getInfo(): string {
    return `${this.id}. ${this.title} [${this.isCompleted ? "✔" : "❌"}]`;
  }

  getId(): number {
    return this.id;
  }

  getTitle(): string {
    return this.title;
  }

  getStatus(): boolean {
    return this.isCompleted;
  }
}
