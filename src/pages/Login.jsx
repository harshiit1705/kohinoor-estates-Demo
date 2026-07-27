import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineEnvelope, HiOutlineLockClosed, HiOutlineEye, HiOutlineEyeSlash } from "react-icons/hi2";
import { useAppStore } from "../store/AppStore";

export default function Login() {
  const { login } = useAppStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(email, password);
    if (result.ok) {
      const from = location.state?.from;
      if (result.user.role === "admin") {
        navigate(from && from.startsWith("/admin") ? from : "/admin", { replace: true });
      } else {
        navigate(from && !from.startsWith("/admin") ? from : "/", { replace: true });
      }
    } else {
      setError(result.error || "Incorrect email or password.");
    }
  };

  return (
    <div className="min-h-screen bg-navy relative overflow-hidden flex items-center justify-center px-6 py-16">
      <div className="absolute -left-32 top-1/4 w-96 h-96 rounded-full bg-royal-600/10 blur-3xl" />
      <div className="absolute -right-32 bottom-1/4 w-96 h-96 rounded-full bg-royal-600/10 blur-3xl" />
      <div className="absolute inset-0 opacity-[0.03] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:48px_48px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        <div className="text-center mb-8">
          <span className="font-display text-2xl text-white tracking-tight">
            Kohinoor <span className="italic font-normal">Estates</span>
          </span>
          <div className="eyebrow justify-center mt-3 text-royal-300">
            <span className="w-8 h-px bg-royal-300" />
            Welcome
          </div>
        </div>

        <div className="bg-white/[0.04] border border-white/10 backdrop-blur-xl rounded-2xl shadow-premium p-8">
          <h1 className="font-display text-2xl text-white mb-1">Sign in</h1>
          <p className="text-white/50 text-sm mb-8">
            Sign in to browse listings, save searches, and talk to your AI advisor.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block">
              <span className="text-xs text-white/50 font-medium mb-2 block">Email</span>
              <div className="relative">
                <HiOutlineEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-royal-400 focus-ring"
                  placeholder="you@email.com"
                  autoComplete="username"
                />
              </div>
            </label>

            <label className="block">
              <span className="text-xs text-white/50 font-medium mb-2 block">Password</span>
              <div className="relative">
                <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl pl-11 pr-11 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-royal-400 focus-ring"
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                >
                  {showPassword ? <HiOutlineEyeSlash /> : <HiOutlineEye />}
                </button>
              </div>
            </label>

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setError("Password resets aren't wired up in this demo yet.")}
                className="text-royal-300 text-xs hover:text-royal-200 transition-colors focus-ring rounded"
              >
                Forgot password?
              </button>
            </div>

            {error && (
              <p className="text-xs text-orange-300 bg-orange-500/10 border border-orange-500/20 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button type="submit" className="btn-primary w-full !bg-royal-600 hover:!bg-royal-500">
              Sign In
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-white/50 text-sm">
              New here?{" "}
              <Link to="/register" className="text-royal-300 hover:text-royal-200 font-medium transition-colors">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
