import React from "react";
import { ToastContainer, toast } from "react-toastify";

import { useState } from "react";

const Todo = () => {
  const [k, setK] = useState(null);
  const [todoList, settodoList] = useState([]);

  const [todo, settodo] = useState("");

  const [isEditing, setIsEditing] = useState(false);

  const handletodo = (e) => settodo(e.target.value);

  const editDetails = (index) => {
    setIsEditing(true);

    settodo(todoList[index].todo);

    setK(index);
  };
  const handleEdit = () => {
    if (!todo) {
      return toast.error("Kindly enter a todo");
    }

    const updatedDetails = [...todoList];

    updatedDetails[k] = {
      todo,
    };

    settodoList(updatedDetails);
    setIsEditing(false);

    settodo("");

    toast.success("Data updated successfully");
  };
  const deleteTodo = (index) => {
    // console.log(todoList);

    // console.log(index);
    // const newarray = [...todoList];
    // newarray.splice(index, 1);

    // settodoList(newarray);
    // console.log(newarray);

    settodoList(todoList.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!todo) {
      return toast.error("kindly fill all field");
    }

    toast.success("Data added successfully");

    settodoList([...todoList, { todo }]);

    settodo("");

    console.log(todoList);
  };

  return (
    <div className="container">
      <input value={todo} onChange={handletodo} placeholder="Add an item...." />

      {isEditing ? (
        <button className="update" onClick={handleEdit}>
          Update
        </button>
      ) : (
        <button className="submit" onClick={handleSubmit}>
          Add
        </button>
      )}

      <ToastContainer />

      <table>
        <thead>
          <tr>
            <td>SN</td>

            <td>Todo</td>
            <td>Action</td>
          </tr>
        </thead>

        <tbody>
          {todoList.map((details, index) => (
            <tr key={index}>
              <td>{index + 1}</td>

              <td>{details.todo}</td>
              <td>
                <button onClick={() => editDetails(index)}>Edit</button>
                <button onClick={() => deleteTodo(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Todo;
