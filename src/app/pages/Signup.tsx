"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch } from "react-redux";
import { signup } from "../store/authSlice";
import { Box, TextField, Button, Typography } from "@mui/material";
import { v4 as uuidv4 } from "uuid";
import { useRouter } from "next/navigation";

const schema = z
  .object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    confirm: z.string().min(6),
  })
  .refine((data) => data.password === data.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });

type Form = z.infer<typeof schema>;
type LocalUser = { id: string; name: string; email: string; passwordHash: string };

export default function SignUp() {
  const dispatch = useDispatch();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Form>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: Form) => {
    const users: LocalUser[] = JSON.parse(localStorage.getItem("users") || "[]");
    const exists = users.find((u) => u.email === data.email);
    if (exists) {
      alert("User already exists");
      return;
    }

    dispatch(signup({ name: data.name, email: data.email, password: data.password }));
    users.push({
      name: data.name,
      email: data.email,
      passwordHash: data.password,
      id: uuidv4(),
    });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup success — you will be logged in.");
    router.push("/music");
  };

  return (
    <Box className="card" sx={{ maxWidth: 480, mx: "auto" }}>
      <Typography variant="h5" gutterBottom>
        Sign Up
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          label="Name"
          fullWidth
          margin="normal"
          {...register("name")}
          helperText={errors.name?.message}
          error={!!errors.name}
        />
        <TextField
          label="Email"
          type="email"
          fullWidth
          margin="normal"
          {...register("email")}
          helperText={errors.email?.message}
          error={!!errors.email}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          {...register("password")}
          helperText={errors.password?.message}
          error={!!errors.password}
        />
        <TextField
          label="Confirm Password"
          type="password"
          fullWidth
          margin="normal"
          {...register("confirm")}
          helperText={errors.confirm?.message}
          error={!!errors.confirm}
        />

        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Create account
        </Button>
      </form>

 
      <Typography variant="body2" sx={{ mt: 2 }}>
        Already have an account?{" "}
        <a href="/login" style={{ color: "#1976d2", textDecoration: "none" }}>
          Log in here
        </a>
      </Typography>
    </Box>
  );
}
