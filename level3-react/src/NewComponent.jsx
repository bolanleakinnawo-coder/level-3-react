import React, { useState } from "react";

const NewComponent = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);
  const [course, setCourse] = useState("");

  const handleCourse = (e) => {
    setCourse(e.target.value);
  };

  //  

  return (
    <div>
      <div>
        <h1>Hello My name os {name}</h1>
        <p>I am {age} years old</p>

        <p>I am studying {course}</p>
      </div>

      {/* <button onClick={ChangeDetails}>Chnage Details </button>
      <button onClick={ChangeAge}>Increase Age</button> */}

      <input
        onChange={(e) => setName(e.target.value)}
        name=""
        placeholder="Enter NAme"
      />

      <input onChange={handleCourse} name="" placeholder="Enter your course" />
    </div>
  );
};

export default NewComponent;
