import React, { useState } from "react";
import { registerUser } from "../api/api";
import { TextField, Button, Card, CardContent, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await registerUser(name, email, password); // pass args correctly
      alert("Registration successful! You can now login.");
      navigate("/"); // go to login page
    } catch (err) {
      console.error(err);
      setError("Registration failed! Email might already exist.");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "5rem" }}>
      <Card style={{ width: "400px", padding: "2rem" }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>Register</Typography>

          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            margin="normal"
          />

          {error && <Typography color="error">{error}</Typography>}

          <Button
            variant="contained"
            color="primary"
            fullWidth
            style={{ marginTop: "1rem" }}
            onClick={handleRegister}
          >
            Register
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
