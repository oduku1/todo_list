import { useReducer } from "react";
import "./App.css";

const initialState = {
  todos: [],
  newTodo: "",
  editingId: null,
  editText: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_NEW_TODO":
      return { ...state, newTodo: action.payload };

    case "ADD_TODO":
      if (!state.newTodo.trim()) return state;
      const newItem = {
        id: Date.now(),
        text: state.newTodo.trim(),
        completed: false,
      };
      return { ...state, todos: [newItem, ...state.todos], newTodo: "" };

    case "TOGGLE_COMPLETE":
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.payload ? { ...t, completed: !t.completed } : t
        ),
      };

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((t) => t.id !== action.payload),
      };

    case "START_EDIT":
      return {
        ...state,
        editingId: action.payload.id,
        editText: action.payload.text,
      };

    case "SET_EDIT_TEXT":
      return { ...state, editText: action.payload };

    case "SAVE_EDIT":
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === state.editingId ? { ...t, text: state.editText } : t
        ),
        editingId: null,
        editText: "",
      };

    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: "ADD_TODO" });
  };

  return (
    <div className="container">
      <h1>Todo List</h1>


      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Add a new todo..."
          value={state.newTodo}
          onChange={(e) =>
            dispatch({ type: "SET_NEW_TODO", payload: e.target.value })
          }
        />
        <button type="submit">Add Task</button>
      </form>


      <ul className="todo-list">
        {state.todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() =>
                dispatch({ type: "TOGGLE_COMPLETE", payload: todo.id })
              }
            />

            {state.editingId === todo.id ? (
              <>
                <input
                  type="text"
                  value={state.editText}
                  onChange={(e) =>
                    dispatch({ type: "SET_EDIT_TEXT", payload: e.target.value })
                  }
                />
                <button onClick={() => dispatch({ type: "SAVE_EDIT" })}>
                  Save
                </button>
              </>
            ) : (
              <>
                <span
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                  }}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() =>
                    dispatch({
                      type: "START_EDIT",
                      payload: { id: todo.id, text: todo.text },
                    })
                  }
                >
                  Edit
                </button>
                <button
                  onClick={() =>
                    dispatch({ type: "DELETE_TODO", payload: todo.id })
                  }
                  disabled={!todo.completed}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;