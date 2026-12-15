import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, clearCompleted, removeTodo, toggleTodo } from '../../store';

export default function TodoPage() {
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState('all');
  const todos = useSelector((state) => state.todos.items);
  const dispatch = useDispatch();

  const visibleTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const completedCount = todos.filter((todo) => todo.completed).length;
  const activeCount = todos.length - completedCount;

  function submitTodo(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    dispatch(addTodo(cleanTitle));
    setTitle('');
  }

  return (
    <section className="todo-page">
      <header className="page-heading">
        <span className="eyebrow">ORGANISATION</span>
        <h1>Ma to-do list</h1>
      </header>

      <form className="todo-form" onSubmit={submitTodo}>
        <label htmlFor="todo-title">Nouvelle tâche</label>
        <div className="todo-form-row">
          <input
            id="todo-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Que faut-il faire ?"
            maxLength={120}
          />
          <button type="submit" disabled={!title.trim()}>Ajouter</button>
        </div>
      </form>

      <div className="todo-toolbar" aria-label="Filtrer les tâches">
        {[
          ['all', 'Toutes'],
          ['active', 'À faire'],
          ['completed', 'Terminées'],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            className={filter === value ? 'active' : ''}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {visibleTodos.length === 0 ? (
        <p className="todo-empty">
          {todos.length === 0 ? 'Aucune tâche pour le moment.' : 'Aucune tâche dans cette catégorie.'}
        </p>
      ) : (
        <ul className="todo-list">
          {visibleTodos.map((todo) => (
            <li key={todo.id} className={todo.completed ? 'completed' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => dispatch(toggleTodo(todo.id))}
                />
                <span>{todo.title}</span>
              </label>
              <button
                type="button"
                className="todo-delete"
                onClick={() => dispatch(removeTodo(todo.id))}
                aria-label={`Supprimer ${todo.title}`}
              >
                Supprimer
              </button>
            </li>
          ))}
        </ul>
      )}

      <footer className="todo-footer">
        <span><strong>{activeCount}</strong> à faire · <strong>{completedCount}</strong> terminée(s)</span>
        {completedCount > 0 && (
          <button type="button" onClick={() => dispatch(clearCompleted())}>
            Effacer les terminées
          </button>
        )}
      </footer>
    </section>
  );
}
