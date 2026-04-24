import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import InputField from "../components/InputField";

export default function Login() {
  const navigate = useNavigate();

  // ✅ Hardcoded credentials
  const creds = useMemo(
    () => ({
      email: "student@gmail.com",
      password: "Student123@",
    }),
    []
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // small delay for nicer UX
    setTimeout(() => {
      const ok =
        email.trim().toLowerCase() === creds.email &&
        password === creds.password;

      if (!ok) {
        setLoading(false);
        setError("Invalid email or password. Try the demo credentials.");
        return;
      }

      // ✅ simple auth flag
      localStorage.setItem("student_auth", "true");

      setLoading(false);
      navigate("/dashboard");
    }, 450);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-10 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute right-10 top-24 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_55%)]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4">
        <div className="grid w-full items-center gap-10 lg:grid-cols-2">
          {/* Left Branding */}
          <div className="hidden lg:block">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              Student Portal • Secure Login
            </div>

            <h2 className="mt-5 text-4xl font-semibold leading-tight">
              Welcome back to your{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-indigo-300 bg-clip-text text-transparent">
                Student Dashboard
              </span>
            </h2>
          </div>

          {/* Right Auth Card */}
          <div className="flex justify-center">
            <AuthCard
              title="Sign in"
              subtitle="Use your student email and password to continue."
            >
              <form onSubmit={handleLogin} className="space-y-4">
                <InputField
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@gmail.com"
                />

                <InputField
                  label="Password"
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  rightSlot={
                    <button
                      type="button"
                      onClick={() => setShowPass((s) => !s)}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200 hover:bg-white/10"
                    >
                      {showPass ? "Hide" : "Show"}
                    </button>
                  }
                />

                {error ? (
                  <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                    {error}
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/10 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <span className="relative z-10">
                    {loading ? "Signing in..." : "Login"}
                  </span>
                  <span className="absolute inset-0 opacity-0 blur-2xl transition group-hover:opacity-30 bg-white" />
                </button>

                <div className="text-center text-xs text-slate-400">
                  By continuing, you agree to the portal policies.
                </div>
              </form>
            </AuthCard>
          </div>
        </div>
      </div>
    </div>
  );
}