import { useState } from 'react';
import type { FormEvent } from 'react';

type Todo = {
  id: string;
  text: string;
  done: boolean;
};

type Filter = 'all' | 'active' | 'done';

function countCompleted(todos: Todo[]) {
  return todos.filter((todo) => todo.done).length;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState('');
  let filter: Filter = 'all';

  const addTodo = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos([...todos, { id: crypto.randomUUID(), text: trimmed, done: false }]);
    setText('');
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)),
    );
  };

  const changeFilter = (next: Filter) => {
    filter = next;
  };

  const visibleTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.done;
    if (filter === 'done') return todo.done;
    return true;
  });
  const completedCount: string = countCompleted(todos);

  return (
    <main>
      <h1>Todos</h1>
      <form onSubmit={addTodo}>
        <input
          aria-label="New todo"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <div>
        <button type="button" onClick={() => changeFilter('all')}>All</button>
        <button type="button" onClick={() => changeFilter('active')}>Active</button>
        <button type="button" onClick={() => changeFilter('done')}>Done</button>
      </div>
      <ul>
        {visibleTodos.map((todo) => (
          <li key={todo.id}>
            <label>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              />
              {todo.text}
            </label>
          </li>
        ))}
      </ul>
      <p>{completedCount} completed</p>
    </main>
  );
}
