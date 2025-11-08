"use client";

import AuthLayout from "../pages/AuthLayout";
import Login from "../pages/Login";


export default function LoginPage() {
  return (
    <AuthLayout title="Welcome Back">
      <Login />
    </AuthLayout>
  );
}
