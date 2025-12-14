import React, { useState, useEffect } from "react";
import { SparklesCore } from "../../Components/ui/Sparkles";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { useNavigate, Link } from "react-router-dom";
import ThemeToggle from "../../Components/ui/ThemeToggle";
import { useAuth } from "../../Contexts/AuthContext";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  useEffect(() => {
    if (currentUser) {
      navigate("/dashboard");
    }
  }, [currentUser, navigate]);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    
    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setIsLoading(true);

    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
      setSuccess("Account created successfully. Redirecting to login...");
      setTimeout(() => {
        navigate("/");
      }, 900);
    } catch (err) {
      console.error("Register error:", err);
      setError(err.message || "Registration failed");
      setIsLoading(false);
    }
  };

  return (
    <div
      className="relative w-full min-h-screen flex items-center justify-center p-4 bg-black"
      style={{
        color: "var(--text-dark)"
      }}
    >
      {/* Theme Toggle Button */}
      <div style={{ position: "absolute", right: "18px", top: "18px", zIndex: 30 }}>
        <ThemeToggle
          style={{
            color: "#ffffff"
          }}
        />
      </div>

      {/* Sparkles Animation Background */}
      <div className="absolute inset-0">
        <SparklesCore
          background="transparent"
          particleColor="#ffffff"
          particleDensity={50}
          minSize={0.6}
          maxSize={1.4}
          className="w-full h-full"
        />
      </div>

      {/* REGISTER CARD */}
      <>
        <style>{`
          #register-email::placeholder,
          #register-password::placeholder {
            color: rgba(255, 255, 255, 0.7);
          }
        `}</style>
        <div
          className="text-center rounded-xl shadow-lg relative z-20"
          style={{
            backgroundColor: "#6b7280",
            color: "#ffffff",
            width: "400px",
            padding: "30px",
            textAlign: "center"
          }}
        >
          <h2 className="text-2xl font-bold mb-2" style={{ color: "#ffffff", marginBottom: "8px" }}>
            SMARTSTOCK
          </h2>
          <p className="text-sm mb-5" style={{ color: "#ffffff", marginBottom: "20px", fontSize: "14px" }}>
            Create your account
          </p>

        <form onSubmit={handleRegister}>
          {/* Input Fields */}
          <input
            type="email"
            id="register-email"
            placeholder="Email"
            style={{
              width: "90%",
              padding: "12px",
              marginBottom: "15px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              fontSize: "14px",
              backgroundColor: "#6b7280",
              color: "#ffffff"
            }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            id="register-password"
            placeholder="Password"
            style={{
              width: "90%",
              padding: "12px",
              marginBottom: "15px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              fontSize: "14px",
              backgroundColor: "#6b7280",
              color: "#ffffff"
            }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* Error Message */}
          {error && (
            <div className="text-sm mb-4" style={{ color: "#b00020", fontSize: "13px", marginTop: "10px" }}>
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="text-sm mb-4" style={{ color: "#0a7b00", fontSize: "13px", marginTop: "10px" }}>
              {success}
            </div>
          )}

          {/* Register Button */}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: "100%",
              padding: "12px",
              background: "#000000",
              color: "#ffffff",
              border: "none",
              borderRadius: "8px",
              fontSize: "15px",
              cursor: isLoading ? "not-allowed" : "pointer",
              transition: "0.3s",
              opacity: isLoading ? 0.7 : 1
            }}
            onMouseEnter={(e) => {
              if (!isLoading) e.target.style.opacity = "0.85";
            }}
            onMouseLeave={(e) => {
              if (!isLoading) e.target.style.opacity = "1";
            }}
          >
            {isLoading ? "Creating account..." : "Register"}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-4 text-sm" style={{ color: "#ffffff", fontSize: "14px", marginTop: "15px" }}>
          Already have an account?{" "}
          <Link
            to="/"
            className="font-semibold"
            style={{ 
              color: "#ffffff",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            Login
          </Link>
        </div>
      </div>
      </>
    </div>
  );
}