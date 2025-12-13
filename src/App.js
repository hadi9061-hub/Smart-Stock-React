// // import React, { useState, useEffect } from "react";
// // import { Sun, Moon } from "lucide-react";

// import LoginForm from "./Components/ui/login-form";
// import { SparklesCore } from "./Components/ui/Sparkles";

// // export default function Login() {
// //   const [theme, setTheme] = useState("light");
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");

// //   // Theme Toggle
// //   const toggleTheme = () => {
// //     const newTheme = theme === "light" ? "dark" : "light";
// //     setTheme(newTheme);
// //   };

// //   // Apply theme to <html>
// //   useEffect(() => {
// //     if (theme === "dark") {
// //       document.documentElement.classList.add("dark");
// //     } else {
// //       document.documentElement.classList.remove("dark");
// //     }
// //   }, [theme]);

// //   const handleLogin = () => {
// //     console.log("Email:", email);
// //     console.log("Password:", password);
// //   };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-[#f5f6fa] dark:bg-[#071025] transition-all duration-300">

// //       {/* Theme Switch Button */}
// //       <button
// //         onClick={toggleTheme}
// //         className="absolute right-8 top-6 flex items-center gap-2 text-gray-700 dark:text-gray-200 text-sm font-medium"
// //       >
// //         {theme === "light" ? <Sun size={18} /> : <Moon size={18} />} 
// //         {theme === "light" ? "Light" : "Dark"}
// //       </button>

// //       {/* Login Card */}
// //       <div className="bg-white dark:bg-[#0f1724] w-[450px] px-10 py-10 rounded-2xl shadow-lg text-center">
        
// //         <h2 className="text-2xl font-bold text-[#1e1e2d] dark:text-gray-100 mb-2">
// //           SMARTSTOCK
// //         </h2>

// //         <p className="text-gray-500 dark:text-gray-300 mb-6">
// //           Login to continue
// //         </p>

// //         {/* Email Input */}
// //         <input
// //           type="email"
// //           placeholder="Email"
// //           value={email}
// //           onChange={(e) => setEmail(e.target.value)}
// //           className="w-full p-3 mb-4 border border-gray-300 rounded-lg bg-white dark:bg-[#1b2433] dark:text-gray-100 dark:border-gray-600"
// //         />

// //         {/* Password Input */}
// //         <input
// //           type="password"
// //           placeholder="Password"
// //           value={password}
// //           onChange={(e) => setPassword(e.target.value)}
// //           className="w-full p-3 mb-5 border border-gray-300 rounded-lg bg-white dark:bg-[#1b2433] dark:text-gray-100 dark:border-gray-600"
// //         />

// //         {/* Login Button */}
// //         <button
// //           onClick={handleLogin}
// //           className="w-full p-3 bg-[#1e1e2d] dark:bg-[#1e1e2d] text-white rounded-lg hover:opacity-90 transition"
// //         >
// //           Login
// //         </button>

// //         {/* Footer */}
// //         <div className="mt-4 text-gray-600 dark:text-gray-300">
// //           Don’t have an account?{" "}
// //           <a
// //             href="/register"
// //             className="font-semibold text-[#1e1e2d] dark:text-gray-100"
// //           >
// //             Register
// //           </a>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// export default function LoginPage() {
//   return (
//     <div className="w-full min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
//       <div className="w-full absolute inset-0 h-screen">
//         <SparklesCore
//           id="tsparticlesloginpage"
//           background="transparent"
//           minSize={0.6}
//           maxSize={1.4}
//           particleDensity={50}
//           className="w-full h-full"
//           particleColor="#FFFFFF"
//         />
//       </div>

//       <div className="absolute inset-0 bg-black/60" />

//       <div className="relative z-20 w-full">
//         <LoginForm />
//       </div>
//     </div>
//   )
// }


import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Pages/Dashboard/login";
import Register from "./Pages/Dashboard/Register";
import Dashboard from "./Pages/Dashboard/Dashboard";
import AddProduct from "./Pages/Dashboard/AddProduct";
import InventoryList from "./Pages/Dashboard/InventoryList";
import ActivityLogs from "./Pages/Dashboard/ActivityLogs";
import ProtectedRoute from "./Components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/add-product"
          element={
            <ProtectedRoute>
              <AddProduct />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/inventory"
          element={
            <ProtectedRoute>
              <InventoryList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/logs"
          element={
            <ProtectedRoute>
              <ActivityLogs />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
