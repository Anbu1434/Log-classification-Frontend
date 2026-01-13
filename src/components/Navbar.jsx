import {
  UserButton,
  SignedIn,
  SignedOut,
  SignInButton
} from "@clerk/clerk-react";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="logo">LogAI</span>
      </div>

      <div className="navbar-right">
        <span className="nav-link active">Dashboard</span>

        <SignedIn>
          <UserButton
            afterSignOutUrl="/"
            appearance={{
              elements: {
                avatarBox: "clerk-avatar"
              }
            }}
          />
        </SignedIn>

        <SignedOut>
          <SignInButton
            mode="modal"
            afterSignInUrl="/"
            afterSignUpUrl="/"
          >
            <button className="login-btn">Sign In</button>
          </SignInButton>
        </SignedOut>
      </div>
    </nav>
  );
}
