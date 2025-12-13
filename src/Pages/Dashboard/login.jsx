import LoginForm from "../../Components/ui/login-form";
import { SparklesCore } from "../../Components/ui/Sparkles";
import ThemeToggle from "../../Components/ui/ThemeToggle";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Contexts/AuthContext";
import { useEffect } from "react";

export default function Login() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate("/dashboard");
    }
  }, [currentUser, navigate]);

  return (
    <div
      className="w-full min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text-dark)"
      }}
    >
      {/* Theme Toggle Button */}
      <div style={{ position: "absolute", right: "18px", top: "18px", zIndex: 30 }}>
        <ThemeToggle
          style={{
            color: "var(--text-dark)"
          }}
        />
      </div>

      <div className="w-full absolute inset-0 h-screen">
        <SparklesCore
          id="tsparticlesloginpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={50}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />
      </div>

      <div
        className="absolute inset-0"
        style={{ backgroundColor: "var(--bg)", opacity: 0.6 }}
      />

      <div className="relative z-20 flex items-center justify-center w-full">
        <LoginForm />
      </div>
    </div>
  );
}

