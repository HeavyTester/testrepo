import type { Todo } from "./todo-store.js";

/** A todo shaped for JSON output — dates become ISO strings. */
export interface FormattedTodo {
  id: number;
  title: string;
  done: boolean;
  createdAt: string;
}

/** Convert an internal Todo into its serializable form. */
export function formatTodo(todo: Todo): FormattedTodo {
  return {
    id: todo.id,
    title: todo.title,
    done: todo.done,
    createdAt: todo.createdAt.toISOString(),
  };
}
