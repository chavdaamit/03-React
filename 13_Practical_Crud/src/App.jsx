import React, { useState } from "react";
import Addtodo from "./components/Addtodo";
import ListTodo from "./components/ListTodo";

const App = () => {
  const initialTodos = [
    {
      id: 1,
      task: "Learn React",
      description: "You have to learn React daily",
      completed: false,
    },
    {
      id: 2,
      task: "Practical React",
      description: "Understand React concepts and practical",
      completed: false,
    },
  ];

  const [todos, settodos] = useState(initialTodos);
  const [editVal, setEditVal] = useState(null);

  // Add and Update
  const handelAdd = (input) => {
    if (!input.task.trim() || !input.description.trim()) {
      alert("Task data required");
      return;
    }

    if (editVal) {
      // Update
      settodos((prev) =>
        prev.map((t) =>
          t.id === editVal.id
            ? {
                ...t,
                task: input.task,
                description: input.description,
              }
            : t,
        ),
      );

      setEditVal(null);
    } else {
      // Add
      const newTodo = {
        id: Date.now(),
        task: input.task,
        description: input.description,
        completed: false,
      };

      settodos((prev) => [...prev, newTodo]);
    }
  };

  // Delete
  const handelDelete = (id) => {
    settodos((prev) => prev.filter((t) => t.id !== id));

    if (editVal?.id === id) {
      setEditVal(null);
    }
  };

  // Edit
  const handelEdit = (id) => {
    const todo = todos.find((t) => t.id === id);
    setEditVal(todo);
  };

  return (
    <>
      <Addtodo handelAdd={handelAdd} editVal={editVal} />

      <ListTodo
        todos={todos}
        handelDelete={handelDelete}
        handelEdit={handelEdit}
      />
    </>
  );
};

export default App;
