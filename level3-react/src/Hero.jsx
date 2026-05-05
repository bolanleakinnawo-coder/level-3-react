import React, { useState } from "react";

const Hero = () => {
  const [name, setName] = useState("pinkie");

  const Changename = () => {
    setName("david");
  };
  const students = [
    { name: "Rokibat", height: 2 },
    { name: "Darasimi", height: 2.4 },
    { name: "Anuoluwapo", height: 3.5 },
    { name: "Taiwo", height: 1.4 },
    { name: "Kenny", height: 1.3 },
  ];
  return (
    <>
      {students.map((student, index) => (
        <div key={index}>
          <h1>{student.name}</h1>
          <h1>{student.height}</h1>

          <p>Hello {name}</p>

          <button onClick={Changename}>ChangeName</button>
        </div>
      ))}
      <div>Hero</div>;
    </>
  );
};

export default Hero;
