"use client";

import AuthLayout from "../pages/AuthLayout";
import SignUp from "../pages/Signup";


export default function SignUpPage() {
  return (
    <AuthLayout title="Create Account">
      <SignUp />
    </AuthLayout>
  );
}
