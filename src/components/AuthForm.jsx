import React, { useState } from "react";

const AuthForm = ({ onSubmit, type }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  return (
    <div>
      <h2>{type === "login" ? "Login" : "Register"}</h2>
      {type === "register" && (
        <input
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
      )}
      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={() => onSubmit({ name, email, password })}>
        {type === "login" ? "Login" : "Register"}
      </button>
    </div>
  );
};

export default AuthForm;
