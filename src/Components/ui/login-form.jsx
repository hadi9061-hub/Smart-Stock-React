import React, { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "../../lib/firebase"
import { useNavigate, Link } from "react-router-dom"

export default function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password)
      navigate("/dashboard")
    } catch (err) {
      console.error("Login error:", err)
      setError(err.message || "Login failed. Please check your credentials.")
      setIsLoading(false)
    }
  }

  return (
    <div style={{ width: "400px", margin: "0 auto" }}>
      <div 
        className="rounded-xl shadow-lg relative"
        style={{
          backgroundColor: "var(--card)",
          color: "var(--text-dark)",
          width: "400px",
          padding: "30px",
          textAlign: "center"
        }}
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text-dark)", marginBottom: "8px" }}>
            SMARTSTOCK
          </h2>
          <p className="text-sm" style={{ color: "var(--text-light)", margin: "0 0 25px", fontSize: "14px" }}>
            Login to continue
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <input
            type="email"
            id="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "90%",
              padding: "12px",
              marginBottom: "15px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              fontSize: "14px",
              backgroundColor: "var(--card)",
              color: "var(--text-dark)"
            }}
            required
          />

          {/* Password + Eye Icon */}
          <div className="relative" style={{ width: "90%", margin: "0 auto 15px" }}>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                paddingRight: "40px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                fontSize: "14px",
                backgroundColor: "var(--card)",
                color: "var(--text-dark)"
              }}
              required
            />
            {/* Eye Icon Button */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: "var(--text-light)"
              }}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="text-sm mb-4" style={{ color: "#b00020", fontSize: "13px", marginTop: "10px" }}>
              {error}
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: "100%",
              padding: "12px",
              background: "#1e1e2d",
              color: "white",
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
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-4 text-sm" style={{ color: "var(--text-light)", fontSize: "14px", marginTop: "15px" }}>
          Don't have an account?{" "}
          <Link 
            to="/register" 
            className="font-semibold"
            style={{ 
              color: "#1e1e2d",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  )
}
