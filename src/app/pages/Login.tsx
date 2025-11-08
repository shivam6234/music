"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { login } from "../store/authSlice";
import { Box, TextField, Button, Typography } from "@mui/material";

type Form = {
  email: string;
  password: string;
};

export default function Login() {
  const dispatch = useDispatch();
  const { register, handleSubmit } = useForm<Form>();
  const [redirect, setRedirect] = useState(false);

  const onSubmit = (data: Form) => {
    try {
      dispatch(login(data));
      setRedirect(true);
    } catch (e: unknown) {
      const error = e as Error;
      alert(error.message || "Invalid credentials");
    }
  };

  useEffect(() => {
    if (redirect) {
      window.location.href = "/music";
    }
  }, [redirect]);

  return (
    <Box className="card">
      <Typography variant="h5" gutterBottom>
        Login
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          label="Email"
          fullWidth
          margin="normal"
          {...register("email", { required: "Email is required" })}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          {...register("password", { required: "Password is required" })}
        />
        <Button variant="contained" type="submit" sx={{ mt: 2 }}>
          Sign In
        </Button>
      </form>

      <Typography variant="body2" sx={{ mt: 2 }}>
        Don’t have an account?{" "}
        <a href="/signup" style={{ color: "#1976d2", textDecoration: "none" }}>
          Sign up here
        </a>
      </Typography>
    </Box>
  );
}
