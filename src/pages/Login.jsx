import { useState } from "react";
import { auth } from "../services/firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { showToast } from "../components/Toast";
import { FiMail, FiLock, FiLogIn, FiUserPlus } from "react-icons/fi";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      showToast.error("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      showToast.success("Login successful!");
      nav("/dashboard");
    } catch (err) {
      showToast.error(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async () => {
    if (!email || !password) {
      showToast.error("Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      showToast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);
      await createUserWithEmailAndPassword(auth, email, password);
      showToast.success("Account created successfully!");
      nav("/dashboard");
    } catch (err) {
      showToast.error(err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !loading) {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-900 shadow-2xl rounded-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="text-4xl mb-2">📚</div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
              StudyTracker
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Track your learning journey
            </p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Email
              </label>

              <div className="flex items-center mt-1 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 focus-within:ring-2 focus-within:ring-purple-500">
                <FiMail className="text-gray-400 mr-2" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Password
              </label>

              <div className="flex items-center mt-1 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 focus-within:ring-2 focus-within:ring-purple-500">
                <FiLock className="text-gray-400 mr-2" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="pt-4 space-y-3">
              <button
                onClick={handleLogin}
                disabled={loading}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2.5 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <FiLogIn />
                {loading ? "Signing in..." : "Login"}
              </button>

              <button
                onClick={handleSignup}
                disabled={loading}
                className="w-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white py-2.5 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <FiUserPlus />
                {loading ? "Creating..." : "Create Account"}
              </button>
            </div>
          </div>

          {/* Footer */}
          <p className="text-xs text-center text-gray-500 mt-6">
            🔐 Secure authentication powered by Firebase
          </p>
        </div>
      </div>
    </div>
  );
}