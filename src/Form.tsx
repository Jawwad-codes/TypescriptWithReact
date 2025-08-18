/** @format */

import React, { useRef, useState } from "react";

interface FormData {
  name: string;
  email: string;
  age: number;
  role: string;
  password: string;
}

const Form = () => {
  const [submitted, setSubmitted] = useState<FormData>({
    name: "",
    email: "",
    age: 0,
    role: "",
    password: "",
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted({
      name: name.current?.value || "",
      email: email.current?.value || "",
      age: parseInt(age.current?.value || "0"),
      role: role.current?.value || "",
      password: password.current?.value || "",
    });
  };
  const name = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const age = useRef<HTMLInputElement>(null);
  const role = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Enter your name" ref={name} />
      <input type="email" placeholder="Enter your email" ref={email} />
      <input type="password" placeholder="Enter your password" ref={password} />
      <button type="submit">Submit</button>

      <section>
        <h1>Name: {submitted.name}</h1>
        <h1>Email: {submitted.email}</h1>
        <h1>Password: {submitted.password}</h1>
      </section>
    </form>
  );
};

export default Form;
