// src/pages/Login.jsx
import { SignIn } from "@clerk/clerk-react";
import "../styles/Login.css";

export default function Login() {
  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Welcome to LogAI</h1>
        <p className="login-subtitle">Sign in to access your dashboard</p>

        <SignIn
          path="/login"
          routing="path"
          signUpUrl="/sign-up"
          fallbackRedirectUrl="/dashboard"
        />
      </div>
    </div>
  );
}
