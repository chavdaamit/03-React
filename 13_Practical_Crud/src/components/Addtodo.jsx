import React, { useState, useEffect } from "react";

const Addtodo = ({ handelAdd, editVal }) => {
  const [input, setinput] = useState({
    task: "",
    description: "",
  });

  // Edit data form ma show karva
  useEffect(() => {
    if (editVal) {
      setinput({
        task: editVal.task,
        description: editVal.description,
      });
    } else {
      setinput({
        task: "",
        description: "",
      });
    }
  }, [editVal]);

  // Input handle
  const handelchange = (field, e) => {
    setinput((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  // Form Submit
  const handelSubmit = (e) => {
    e.preventDefault();

    handelAdd(input);

    if (!input.task.trim() || !input.description.trim()) {
      return;
    }

    setinput({
      task: "",
      description: "",
    });
  };

  return (
    <>
      <h1>Todo List</h1>

      <form onSubmit={handelSubmit}>
        <input
          type="text"
          placeholder="Enter Task"
          value={input.task}
          onChange={(e) => handelchange("task", e)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Enter Description"
          value={input.description}
          onChange={(e) => handelchange("description", e)}
        />

        <br />
        <br />

        <button type="submit">{editVal ? "Update" : "Add"}</button>
      </form>
    </>
  );
};

export default Addtodo;
