import { configureStore, createSlice } from '@reduxjs/toolkit';

const todosStorageKey = 'redux-todos';

function loadTodos() {
  try {
    const savedTodos = localStorage.getItem(todosStorageKey);
    return savedTodos ? JSON.parse(savedTodos) : [];
  } catch {
    return [];
  }
}

const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    items: loadTodos(),
  },
  reducers: {
    addTodo: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      prepare(title) {
        return {
          payload: {
            id: crypto.randomUUID(),
            title,
            completed: false,
          },
        };
      },
    },
    toggleTodo(state, action) {
      const todo = state.items.find((item) => item.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    removeTodo(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearCompleted(state) {
      state.items = state.items.filter((item) => !item.completed);
    },
  },
});

export const { addTodo, toggleTodo, removeTodo, clearCompleted } = todoSlice.actions;

export const store = configureStore({
  reducer: {
    todos: todoSlice.reducer,
  },
});

store.subscribe(() => {
  localStorage.setItem(todosStorageKey, JSON.stringify(store.getState().todos.items));
});
