import React, { useState } from "react";

function ControlledForms() {
  // useState hook creates state for form data
  // formData object stores the current values of all form inputs
  // setFormData is the function used to update formData
  const [formData, setFormData] = useState({
    name: "", // Initial value for name input
    email: "", // Initial value for email input
  });

  const [error, setError] = useState({
    name: "",
    email: "",
  });

  // handleChange is called whenever an input value changes
  // It updates the corresponding field in formData state
  const handleChange = (e) => {
    // e.target gives us the input element that triggered the change
    // name: the input's name attribute (identifies which field changed)
    // value: the new value typed by the user
    const { name, value } = e.target;

    // setFormData updates state using the previous state
    // We spread (...prev) to keep other fields unchanged
    // [name]: value dynamically sets the field that changed
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    let isValid = true;
    const newError = {};

    if (!formData.name.trim()) {
      newError.name = "Name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newError.email = "Email is required";
      isValid = false;
    }

    setError(newError);
    return isValid;
  };

  // handleSubmit is called when form is submitted (button clicked)
  const handleSubmit = (e) => {
    // e.preventDefault() stops the page from reloading on submit
    e.preventDefault();

    // Log the form data to console to see what was submitted
    if (validateForm()) {
      console.log("Form Submitted : ", formData);
    } else {
      console.log("Form has errors. Please fix them before submitting.");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {/* Name input field */}
        <div>
          <label htmlFor="name">Name: </label>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            onChange={handleChange} // Trigger handleChange on input
            value={formData.name} // Display value from state (controlled)
          />
          <br />
          {error.name && <span style={{ color: "red" }}>{error.name}</span>}
        </div>
        <br />

        {/* Email input field */}
        <div>
          <label htmlFor="email">Email: </label>
          <input
            type="text"
            name="email"
            onChange={handleChange} // Trigger handleChange on input
            placeholder="Enter Email"
            value={formData.email} // Display value from state (controlled)
          />
          <br />
          {error.email && <span style={{ color: "red" }}>{error.email}</span>}
        </div>
        <br />
        <br />

        {/* Submit button triggers handleSubmit */}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ControlledForms;
