import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const BASE = import.meta.env.VITE_DJANGO_BASE_URL;
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    password2: "",
  });
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await fetch(`${BASE}/api/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setMsg("Account created. Redirecting to login...");
        nav("/login");            // remove setTimeout and go directly
      } else {
        setMsg(data.username || data.password || JSON.stringify(data));
      }
    } catch (err) {
      console.error(err);
      setMsg("Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 px-4 py-10">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
        {/* Left / branding */}
        <div className="hidden md:flex flex-col justify-between px-10 py-10 text-white">
          <div>
            <h1 className="text-3xl font-extrabold tracking-[0.22em] mb-4">
              SHOP.CO
            </h1>
            <h2 className="text-3xl font-bold mb-4">
              Join the
              <br /> style community.
            </h2>
            <p className="text-sm text-slate-200 max-w-sm">
              Create an account to save wishlists, track orders, and receive
              curated recommendations that match your personal vibe.
            </p>
          </div>
          <div className="mt-8 text-xs text-slate-300">
            Fast signup • No hidden fees • Cancel anytime
          </div>
        </div>

        {/* Right / form */}
        <div className="bg-white px-6 py-8 sm:px-8 sm:py-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-slate-900">
            Create an account
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            It only takes a minute to get started.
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
                placeholder="Choose a username"
                required
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                onChange={handleChange}
                value={form.email}
                placeholder="you@example.com"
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
                placeholder="Create a password"
                required
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition"
              />
            </div>

            <div>
              <label
                htmlFor="password2"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Confirm Password
              </label>
              <input
                id="password2"
                name="password2"
                type="password"
                onChange={handleChange}
                value={form.password2}
                placeholder="Re-enter your password"
                required
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 bg-slate-900 text-white py-2.5 rounded-full text-sm font-semibold shadow-md hover:bg-black transition"
            >
              Create Account
            </button>
          </form>

          {msg && (
            <p
              className={`mt-4 text-sm ${msg.toLowerCase().includes("created")
                  ? "text-emerald-600"
                  : "text-red-500"
                }`}
            >
              {msg}
            </p>
          )}

          <div className="mt-6 text-xs text-slate-500">
            By creating an account, you agree to our{" "}
            <span className="font-semibold text-slate-900">Terms</span> and{" "}
            <span className="font-semibold text-slate-900">Privacy Policy</span>.
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;