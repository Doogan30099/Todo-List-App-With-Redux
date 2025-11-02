import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store"
import { addTodo, toggleTodo, deleteTodo } from "../redux/todoReducers"
import { useState } from "react"


const TodoList: React.FC = () => {
    const [ text, setText ] = useState("");
    const todos = useSelector((state: RootState) => state.todos.todos);
    const dispatch = useDispatch();

    const handleAdd = () => {
        if (text.trim()) { 
            dispatch(addTodo(text));
            setText("");
        }
    };

    return (
      <div className="container mt-4">
        <h2 className="mb-3">Todo List</h2>
        <div className="input-group mb-3">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="form-control"
            placeholder="Enter a new task"
          />
          <button className="btn btn-primary" onClick={handleAdd}>
            Add
          </button>
        </div>

        <ul className="list-group">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className={`list-group-item d-flex justify-content-between align-items-center ${
                todo.completed ? "list-group-item-secondary" : ""
              }`}
            >
              <span
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                  cursor: "pointer",
                }}
                onClick={() => dispatch(toggleTodo(todo.id))}
              >
                {todo.text}
              </span>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => dispatch(deleteTodo(todo.id))}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
};

export default TodoList;