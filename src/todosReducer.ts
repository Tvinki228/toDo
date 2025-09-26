export interface Todo {
  id: number;
  text: string;
  done: boolean;
}

export interface TodosState {
  todos: Todo[];
}

const initialState: TodosState = {
  todos: [],
};

type AddTodoAction = { type: 'ADD_TODO'; payload: string };
type ToggleTodoAction = { type: 'TOGGLE_TODO'; payload: number };
type RemoveTodoAction = { type: 'REMOVE_TODO'; payload: number };

type TodosAction = AddTodoAction | ToggleTodoAction | RemoveTodoAction;

// Reducer
export function todosReducer(
  state: TodosState = initialState,
  action: TodosAction
): TodosState {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, { id: Date.now(), text: action.payload, done: false }],
      };
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.payload ? { ...t, done: !t.done } : t
        ),
      };
    case 'REMOVE_TODO':
      return {
        ...state,
        todos: state.todos.filter((t) => t.id !== action.payload),
      };
    default:
      return state;
  }
}
