import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";

import Login from "./pages/login";
import DashboardPage from "./pages/DashboardPage";
import "./App.css";

export default function App() {
  return (
    <Router>
      <Routes>

        {/* Default route → Login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

    
        <Route
          path="/login"
          element={
            <>
              <SignedOut>
                <Login />
              </SignedOut>
              <SignedIn>
                <Navigate to="/dashboard" replace />
              </SignedIn>
            </>
          }
        />

        {/* Protected Dashboard */}
        <Route
          path="/dashboard"
          element={
            <>
              <SignedIn>
                <DashboardPage />
              </SignedIn>
              <SignedOut>
                <RedirectToSignIn redirectUrl="/login" />
              </SignedOut>
            </>
          }
        />

        {/* 404 */}
        <Route
          path="*"
          element={<h2 style={{ padding: 20 }}>Page Not Found</h2>}
        />
      </Routes>
    </Router>
  );
}
