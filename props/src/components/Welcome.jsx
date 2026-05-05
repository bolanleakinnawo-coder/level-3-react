import React from "react";

const Welcome = (props) => {
  return (
    <div>
      {props.gender == "Male" ? (
        <h1> Welcome, Mr {props.name}</h1>
      ) : (
        <h1>Welcome, Mrs {props.name}</h1>
      )}
    </div>
  );
};

export default Welcome;
 