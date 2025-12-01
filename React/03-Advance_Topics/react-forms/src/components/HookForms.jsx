/* eslint-disable no-unused-vars */
import React from "react";
import { useForm } from "react-hook-form";

function HookForms() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit(data) {
    await new Promise((timeOut) => setTimeout(timeOut, 1000));
    console.log("Form Data : ", data);
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="name">Name: </label>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            {...register("name", {
              required: true,
            })}
          />
          <br />
          {errors.name && (
            <span style={{ color: "red" }}>Name is required</span>
          )}
        </div>
        <br />
        <div>
          <label htmlFor="email">Email: </label>
          <input
            type="text"
            name="email"
            placeholder="Enter Email"
            {...register("email", {
              required: { value: true, message: "Email is required" },
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address",
              },
            })}
          />
          <br />
          {errors.email && (
            <span style={{ color: "red" }}>{errors.email.message}</span>
          )}
        </div>
        <br />
        <br />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Submitting" : "Submit"}
        </button>
      </form>
    </div>
  );
}

export default HookForms;
