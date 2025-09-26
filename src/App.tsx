import { useSelector, useDispatch } from 'react-redux';
import { useState } from 'react';
import type { RootState, AppDispatch } from './store';
import type { Todo } from './todosReducer';
import './App.css';

export default function App() {
    const todos = useSelector((state: RootState) => state.todos);
    const dispatch = useDispatch<AppDispatch>();
    const [text, setText] = useState('');

    const addTodo = () => {
        if (text.trim() === '') return;
        dispatch({ type: 'ADD_TODO', payload: text });
        setText('');
    };

    return (
        <div className="app">
            <h2>Todo List</h2>

        <div className="todo-input">
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="New task"
                onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            />
            <button onClick={addTodo}>Add</button>
        </div>

        <ul>
            {todos.map((t: Todo) => (
            <li key={t.id}>
                <input
                type="checkbox"
                checked={t.done}
                onChange={() => dispatch({ type: 'TOGGLE_TODO', payload: t.id })}
                />
                <span className={t.done ? 'done' : ''}>{t.text}</span>
                <button onClick={() => dispatch({ type: 'REMOVE_TODO', payload: t.id })}>
                ✕
                </button>
            </li>
            ))}
        </ul>
        </div>
    );
}
