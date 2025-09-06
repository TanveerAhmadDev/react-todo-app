import React, { useState } from "react";

const TodoList = () => {
  let [todos, setTodos] = useState([]);
  let [newTodo, setNewTodo] = useState("");

  let Submited = () => {
    setTodos([...todos, { text: newTodo, isCompleted: false }]);
    setNewTodo("");
  };

  let updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };

  let StatusChange = (indexOfItem) => {
    setTodos((prevTodos) => {
      const updatedTodos = prevTodos.map((todo, index) => {
        if (index === indexOfItem) {
          return { ...todo, isCompleted: !todo.isCompleted };
        }
        return todo;
      });
      console.log(updatedTodos);
      return updatedTodos;
    });
  };

  return (
    <>
      <div className="fields">
        <input
          type="text"
          placeholder="Add a task"
          value={newTodo}
          onChange={updateTodoValue}
        />
        <button onClick={Submited}>Add Task</button>
      </div>

      <hr />

      <div className="TodoList">
        <ul>
          {todos.map((todo, index) => (
            <div className="item" key={index}>
              <li
                style={{
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                  color: todo.isCompleted ? "white" : "white",
                }}
              >
                {todo.text}
              </li>
              <button className="StatusBtn" onClick={() => StatusChange(index)}>
                {todo.isCompleted ? "Undo" : "Completed"}
              </button>
            </div>
          ))}
        </ul>
      </div>
    </>
  );
};

export default TodoList;
