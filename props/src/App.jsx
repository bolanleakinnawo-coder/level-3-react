import React from "react";
import Navbar from "./components/Navbar";
import Welcome from "./components/Welcome";
import UserInfo from "./components/UserInfo";
import Register from "./components/Register";
import { useState } from "react";

const App = () => {
  const [view, setView] = useState("register");
  const [data, setData] = useState({
    name: "",
    age: "",
    gender: "",
    department: "",
    course: "",
    institution: "",
  });
  return (
    <div>
      <Navbar />
      <Register />
      <Welcome name="Toms" age={20} gender="Male" />
      <UserInfo department="Baking" institution="SQI" course="React" />
    </div>
  );
};

export default App;
