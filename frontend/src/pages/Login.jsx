import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveTokens } from "../utils/auth";

function Login() {
  const BASE = import.meta.env.VITE_DJANGO_BASE_URL;
  const [form, setForm] = useState({ username: "", password: "" });
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await fetch(`${BASE}/api/token/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        saveTokens(data);
        setMsg("Login successful!");
        setTimeout(() => nav("/"), 800);
      } else {
        setMsg(data.detail || "Invalid credentials");
      }
    } catch (err) {
      console.error(err);
      setMsg("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 px-4 py-10">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
        {/* Left branding / intro */}
        <div className="hidden md:flex flex-col justify-between px-10 py-10 text-white">
          <div>
            <h1 className="text-3xl font-extrabold tracking-[0.22em] mb-4">
              SHOP.CO
            </h1>
            <h2 className="text-3xl font-bold mb-4">
              Welcome back,
              <br /> stylish human.
            </h2>
            <p className="text-sm text-slate-200 max-w-sm">
              Sign in to manage your orders, save your favourite outfits, and
              stay updated with the latest drops curated just for you.
            </p>
          </div>
          <div className="mt-8 text-xs text-slate-300">
            Secure login • Encrypted authentication • No password sharing
          </div>
        </div>

        {/* Right form */}
        <div className="bg-white px-6 py-8 sm:px-8 sm:py-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-slate-900">
            Login
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Enter your credentials to access your account.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Username
              </label>
              <input
                id="username"
                name="username"
                onChange={handleChange}
                value={form.username}
                placeholder="Enter your username"
                required
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                onChange={handleChange}
                value={form.password}
                placeholder="Enter your password"
                required
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 bg-slate-900 text-white py-2.5 rounded-full text-sm font-semibold shadow-md hover:bg-black transition"
            >
              Login
            </button>
          </form>

          {msg && (
            <p
              className={`mt-4 text-sm ${
                msg.toLowerCase().includes("success")
                  ? "text-emerald-600"
                  : "text-red-500"
              }`}
            >
              {msg}
            </p>
          )}

          <div className="mt-6 text-sm text-slate-600">
            Don&apos;t have an account?{" "}
            <a href="/signup" className="font-semibold text-slate-900 underline-offset-2 hover:underline">
              Sign up
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;