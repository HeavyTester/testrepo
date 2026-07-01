/** A single todo item. */
export interface Todo {
  id: number;
  title: string;
  done: boolean;
  createdAt: Date;
}

/**
 * In-memory store for todo items. Not persistent — resets on process restart.
 * Kept deliberately simple: this is QA sandbox code, not production.
 */
export class TodoStore {
  private items = new Map<number, Todo>();
  private nextId = 1;

  /** Add a new todo and return the created item. */
  add(title: string): Todo {
    const trimmed = title.trim();
    if (trimmed.length === 0) {
      throw new Error("Todo title must not be empty");
    }
    const todo: Todo = {
      id: this.nextId++,
      title: trimmed,
      done: false,
      createdAt: new Date(),
    };
    this.items.set(todo.id, todo);
    return todo;
  }

  /** Mark a todo as done. Returns the updated item, or undefined if not found. */
  complete(id: number): Todo | undefined {
    const todo = this.items.get(id);
    if (!todo) {
      return undefined;
    }
    todo.done = true;
    return todo;
  }

  /** List all todos, most recently created first. */
  list(): Todo[] {
    return [...this.items.values()].sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  /** Number of todos currently stored. */
  get size(): number {
    return this.items.size;
  }
}
