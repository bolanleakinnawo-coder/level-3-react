import React from "react";
import "./hello.css";

const Hello = () => {
  const HelloStyles = {
    backgroundColor: "green",
  };
  return (
    <>
      <div className="hello">Hello</div>
      <div style={{ color: "red", fontSize: "36px" }}>Hello</div>
      <div style={HelloStyles}>Hello</div>
    </>
  );
};

export default Hello;
