import { createServer } from "node:http";
import { Todo, TodoStore } from "./todo-store.js";
import { formatTodo } from "./format.js";

/**
 * Minimal in-memory Todo HTTP service used as the LGTM QA sandbox codebase.
 * It is intentionally small, clean, and idiomatic so a code-review pass has
 * genuine (but non-problematic) source to index and approve.
 */

const store = new TodoStore();

const server = createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "GET" && req.url === "/todos") {
    const todos = store.list().map(formatTodo);
    res.writeHead(200);
    res.end(JSON.stringify({ todos }));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not found" }));
});

const port = Number(process.env.PORT ?? 3000);

if (process.env.NODE_ENV !== "test") {
  server.listen(port, () => {
    console.log(`todo-service listening on http://localhost:${port}`);
  });
}

export { server, store };
export type { Todo };
