import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Simple React App - Single File</h1>

      {/* Form Section */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
        <label>Name: </label><br />
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        /><br /><br />

        <label>Email: </label><br />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        /><br /><br />

        <label>Age: </label><br />
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
        /><br /><br />

        <button type="submit">Submit</button>
      </form>

      {/* Display Section */}
      {submittedData && (
        <div style={{ background: "#f2f2f2", padding: "20px" }}>
          <h2>Submitted Details</h2>
          <p><strong>Name:</strong> {submittedData.name}</p>
          <p><strong>Email:</strong> {submittedData.email}</p>
          <p><strong>Age:</strong> {submittedData.age}</p>
        </div>
      )}
    </div>
  );
}

export default App;
