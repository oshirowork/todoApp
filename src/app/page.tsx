"use client";

import { useState, useRef, useEffect } from "react";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const composing = useRef(false);

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos((prev) => [...prev, { id: Date.now(), text, done: false }]);
    setInput("");
    inputRef.current?.focus();
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-stone-800">
            やること
          </h1>
          {todos.length > 0 && (
            <p className="mt-1 text-sm text-stone-400">
              残り{" "}
              <span className="font-semibold text-stone-600">{remaining}</span>{" "}
              件
            </p>
          )}
        </div>

        {/* Input */}
        <div className="flex gap-2 mb-8">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onCompositionStart={() => { composing.current = true; }}
            onCompositionEnd={() => { composing.current = false; }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !composing.current) addTodo();
            }}
            placeholder="タスクを入力..."
            className="flex-1 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 placeholder-stone-300 shadow-sm outline-none transition focus:border-stone-400 focus:shadow-md"
          />
          <button
            onClick={addTodo}
            disabled={!input.trim()}
            className="rounded-xl bg-stone-800 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-stone-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            追加
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-2">
          {todos.length === 0 && (
            <li className="py-12 text-center text-sm text-stone-300">
              タスクがありません
            </li>
          )}
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="group flex items-center gap-3 rounded-xl bg-white px-4 py-3.5 shadow-sm transition hover:shadow-md"
            >
              {/* Checkbox */}
              <button
                onClick={() => toggleTodo(todo.id)}
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                  todo.done
                    ? "border-stone-800 bg-stone-800"
                    : "border-stone-300 hover:border-stone-500"
                }`}
                aria-label={todo.done ? "未完了にする" : "完了にする"}
              >
                {todo.done && (
                  <svg
                    className="h-3 w-3 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </button>

              {/* Text */}
              <span
                className={`flex-1 text-sm leading-relaxed transition ${
                  todo.done
                    ? "text-stone-300 line-through"
                    : "text-stone-700"
                }`}
              >
                {todo.text}
              </span>

              {/* Delete */}
              <button
                onClick={() => deleteTodo(todo.id)}
                className="ml-1 opacity-0 transition group-hover:opacity-100"
                aria-label="削除"
              >
                <svg
                  className="h-4 w-4 text-stone-300 hover:text-red-400 transition"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </li>
          ))}
        </ul>

        {/* Clear done */}
        {todos.some((t) => t.done) && (
          <button
            onClick={() => setTodos((prev) => prev.filter((t) => !t.done))}
            className="mt-6 w-full rounded-xl border border-stone-200 py-2.5 text-sm text-stone-400 transition hover:border-stone-300 hover:text-stone-600"
          >
            完了済みを削除
          </button>
        )}
      </div>
    </main>
  );
}
