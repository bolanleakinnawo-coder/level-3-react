import React, { useState } from "react";

const Register = (props) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [department, setDepartment] = useState("");
  const [course, setCourse] = useState("");
  const [institution, setInstitution] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      name,
      age,
      gender,
      department,
      course,
      institution,
    };

    console.log(data);
  };

  return (
    <div className="register-container">
      <h2>Register</h2>

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <label>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Age */}
        <label>Age</label>
        <input
          type="number"
          placeholder="Enter your age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        {/* Gender */}
        <label>Gender</label>
        <input
          type="text"
          placeholder="Enter your gender"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        />

        {/* Department */}
        <label>Department</label>
        <input
          type="text"
          placeholder="Enter your department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        {/* Course */}
        <label>Course</label>
        <input
          type="text"
          placeholder="Enter your course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        {/* Institution */}
        <label>Institution</label>
        <input
          type="text"
          placeholder="Enter your institution"
          value={institution}
          onChange={(e) => setInstitution(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Register;
