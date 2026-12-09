import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/firebase.js";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice.js";
import api from "../utils/api.js";

const Auth = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.user?.userData);
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const updateField = (key) => (event) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const switchMode = (next) => {
    setMode(next);
    setError("");
  };

  const handleEmailAuth = async (event) => {
    event.preventDefault();
    setError("");

    if (mode === "signup") {
      if (!form.name.trim()) {
        setError("Please enter your name.");
        return;
      }
      if (!form.email.trim()) {
        setError("Please enter your email.");
        return;
      }
      if (form.password.length < 6) {
        setError("Password must be at least 6 characters long.");
        return;
      }
      if (form.password !== form.confirm) {
        setError("Passwords do not match.");
        return;
      }
    } else {
      if (!form.email.trim() || !form.password) {
        setError("Please enter your email and password.");
        return;
      }
    }

    setLoading(true);
    try {
      const endpoint =
        mode === "signup" ? "/api/auth/register" : "/api/auth/login";
      const payload =
        mode === "signup"
          ? {
              name: form.name.trim(),
              email: form.email.trim(),
              password: form.password,
            }
          : { email: form.email.trim(), password: form.password };

      const result = await api.post(endpoint, payload);
      const loggedInUser = result.data?.user || result.data;

      dispatch(setUserData(loggedInUser));
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await signInWithPopup(auth, provider);
      const { displayName: name, email } = res.user;

      const result = await api.post("/api/auth/google", { email, name });
      const loggedInUser = result.data?.user || result.data;

      dispatch(setUserData(loggedInUser));
      onClose();
    } catch (err) {
      console.log(err);
      setError("Google login failed. Please try again.");
      dispatch(setUserData(null));
    } finally {
      setLoading(false);
    }
  };

  if (userData || !isOpen) {
    return null;
  }

  const isSignup = mode === "signup";

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 font-bold text-lg cursor-pointer"
          aria-label="Close"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold text-gray-800 mb-1 text-center">
          Welcome to AceRound
        </h2>
        <p className="text-xs text-gray-600 mb-4 text-center">
          {isSignup
            ? "Create an account to save your interviews and reports."
            : "Login to continue your interview preparation."}
        </p>

        <div className="flex bg-[#F1F8F5] rounded-lg p-1 mb-4">
          <button
            type="button"
            onClick={() => switchMode("login")}
            className={`flex-1 text-xs font-semibold py-2 rounded-md transition cursor-pointer ${
              !isSignup
                ? "bg-white text-[#2E7D32] shadow-sm"
                : "text-gray-500"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => switchMode("signup")}
            className={`flex-1 text-xs font-semibold py-2 rounded-md transition cursor-pointer ${
              isSignup
                ? "bg-white text-[#2E7D32] shadow-sm"
                : "text-gray-500"
            }`}
          >
            Signup
          </button>
        </div>

        <form onSubmit={handleEmailAuth} className="space-y-3">
          {isSignup && (
            <input
              type="text"
              value={form.name}
              onChange={updateField("name")}
              placeholder="Full name"
              className="w-full border border-[#C8E6C9] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#4CAF50]"
            />
          )}

          <input
            type="email"
            value={form.email}
            onChange={updateField("email")}
            placeholder="Email address"
            className="w-full border border-[#C8E6C9] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#4CAF50]"
          />

          <input
            type="password"
            value={form.password}
            onChange={updateField("password")}
            placeholder="Password"
            className="w-full border border-[#C8E6C9] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#4CAF50]"
          />

          {isSignup && (
            <input
              type="password"
              value={form.confirm}
              onChange={updateField("confirm")}
              placeholder="Confirm password"
              className="w-full border border-[#C8E6C9] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#4CAF50]"
            />
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#2E7D32] hover:bg-[#1B5E20] disabled:opacity-60 text-white font-semibold text-sm py-2.5 rounded-lg shadow transition cursor-pointer"
          >
            {loading
              ? "Please wait..."
              : isSignup
                ? "Create Account"
                : "Login"}
          </button>
        </form>

        {error && (
          <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2 mt-3 text-center">
            {error}
          </p>
        )}

        <div className="flex items-center gap-3 my-4">
          <span className="flex-1 h-px bg-gray-200" />
          <span className="text-[10px] text-gray-400 font-medium">OR</span>
          <span className="flex-1 h-px bg-gray-200" />
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center font-semibold text-sm bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-white py-2.5 px-4 rounded-lg shadow transition cursor-pointer"
        >
          Continue with Google
        </button>
      </div>
    </div>
  );
};

export default Auth;
