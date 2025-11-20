import React, { useState, useRef, useEffect } from "react";
import "./todo.css";
import { MdOutlineDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { GrCompliance } from "react-icons/gr";

function Todo() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const addItem = () => {
    if (editId) {
      const editTodo = todos.find((to) => to.id === editId);
      const updated = todos.map((to) =>
        to.id === editTodo.id ? { ...to, list: todo } : to
      );
      setTodos(updated);
      setEditId(0);
      setTodo("");
      return;
    }

    if (todo !== "") {
      setTodos([...todos, { list: todo, id: Date.now(), status: false }]);
      setTodo("");
    }
  };

  const inputRef = useRef("");

  useEffect(() => {
    inputRef.current.focus();
  });

  const onDelete = (id) => {
    setTodos(todos.filter((to) => to.id !== id));
  };

  const onComplete = (id) => {
    const updated = todos.map((item) =>
      item.id === id ? { ...item, status: !item.status } : item
    );
    setTodos(updated);
  };

  const onEdit = (id) => {
    const editTodo = todos.find((to) => to.id === id);
    setTodo(editTodo.list);
    setEditId(editTodo.id);
  };

  return (
    <div className="main-container">
      <div className="container" onSubmit={handleSubmit}>
        <h2>Todo App</h2>

        <form className="form-group">
          <input
            type="text"
            placeholder="Enter your task..."
            className="form-control"
            ref={inputRef}
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />

          <button className="button" type="button" onClick={addItem}>
            {editId ? "UPDATE" : "ADD"}
          </button>
        </form>

        <div className="list">
          <ul>
            {todos.map((to) => (
              <li key={to.id} className="list-item">
                <div
                  className={`list-item-text ${
                    to.status ? "completed" : ""
                  }`}
                >
                  {to.list}
                </div>

                <span className="icons">
                  <GrCompliance
                    className="icon"
                    id="complete"
                    title="Complete"
                    onClick={() => onComplete(to.id)}
                  />
                  <FaEdit
                    className="icon"
                    id="edit"
                    title="Edit"
                    onClick={() => onEdit(to.id)}
                  />
                  <MdOutlineDelete
                    className="icon"
                    id="delete"
                    title="Delete"
                    onClick={() => onDelete(to.id)}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Todo;
