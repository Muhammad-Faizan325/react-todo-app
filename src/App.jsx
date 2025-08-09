import Form from "./components/Form";
import React, { useState } from "react";
import Todolist from "./components/Todolist";

function App() {
  const [todos, setTodos] = useState([]);
  return (
    <div className="App">
      <div className="header">
        <h1>Todo List</h1>
        <div>
          <Form todos={todos} setTodos={setTodos} />
        </div>
        <div>
          <Todolist todos={todos} setTodos={setTodos} />
        </div>
      </div>
    </div>
  );
}

export default App;
