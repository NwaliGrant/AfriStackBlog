/* eslint-disable no-unused-vars */
// src/admin/Login.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { LogIn, Mail, Lock, Eye, EyeOff, Shield, AlertCircle } from "lucide-react";

// Import components
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate API call
    setTimeout(() => {
      // Simple hardcoded credentials (replace with real auth later)
      if (email === "admin@afristack.com" && password === "admin123") {
        // Save to localStorage
        localStorage.setItem("adminAuth", "true");
        
        // Save email if remember me is checked
        if (rememberMe) {
          localStorage.setItem("adminEmail", email);
        } else {
          localStorage.removeItem("adminEmail");
        }
        
        // Redirect to dashboard
        navigate("/admin/dashboard", { replace: true });
      } else {
        setError("Invalid email or password");
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-[#0E7490]/10 to-[#22C55E]/10 dark:from-[#0E7490]/20 dark:to-[#22C55E]/20 flex items-center justify-center p-4"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-[#0E7490]/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -20, 0],
            y: [0, 20, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#22C55E]/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, 20, 0],
            y: [0, -20, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Login Card */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="w-full max-w-md relative z-10"
      >
        <Card className="p-8 backdrop-blur-sm bg-white/90 dark:bg-[#0B1220]/90 border-2 border-[#0E7490]/20 dark:border-[#22C55E]/20 shadow-2xl">
          {/* Logo and Header */}
          <motion.div variants={fadeInUp} className="text-center mb-8">
            <motion.div
              className="inline-block p-4 bg-gradient-to-r from-[#0E7490] to-[#22C55E] rounded-2xl mb-4"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Shield className="h-8 w-8 text-white" />
            </motion.div>
            
            <h1 className="text-3xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-2">
              Admin Login
            </h1>
            <p className="text-[#94A3B8] text-sm">
              Enter your credentials to access the dashboard
            </p>
          </motion.div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3 text-red-500"
            >
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </motion.div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Field */}
            <motion.div variants={fadeInUp}>
              <label className="block text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC] mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#94A3B8]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@afristack.com"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0E7490] dark:focus:border-[#22C55E] transition-colors"
                />
              </div>
            </motion.div>

            {/* Password Field */}
            <motion.div variants={fadeInUp}>
              <label className="block text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC] mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#94A3B8]" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-12 py-3 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0E7490] dark:focus:border-[#22C55E] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#94A3B8] hover:text-[#0E7490] transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </motion.div>

            {/* Remember Me & Forgot Password */}
            <motion.div variants={fadeInUp} className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[#94A3B8]/30 text-[#0E7490] focus:ring-[#0E7490]"
                />
                <span className="text-sm text-[#94A3B8]">Remember me</span>
              </label>
              <button
                type="button"
                className="text-sm text-[#0E7490] dark:text-[#22C55E] hover:underline"
              >
                Forgot password?
              </button>
            </motion.div>

            {/* Login Button */}
            <motion.div variants={fadeInUp}>
              <Button
                type="submit"
                size="lg"
                className="w-full gap-2"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                    Logging in...
                  </>
                ) : (
                  <>
                    <LogIn className="h-5 w-5" />
                    Login to Dashboard
                  </>
                )}
              </Button>
            </motion.div>
          </form>

          {/* Demo Credentials */}
          {/* <motion.div variants={fadeInUp} className="mt-8 pt-6 border-t border-[#94A3B8]/20">
            <p className="text-xs text-[#94A3B8] text-center mb-3">
              Demo Credentials (for testing)
            </p>
            <div className="bg-[#F8FAFC] dark:bg-[#0B1220] rounded-lg p-3 border border-[#94A3B8]/20">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-[#94A3B8]">Email:</span>
                <code className="text-[#0E7490] dark:text-[#22C55E] font-mono">
                  admin@afristack.com
                </code>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#94A3B8]">Password:</span>
                <code className="text-[#0E7490] dark:text-[#22C55E] font-mono">
                  admin123
                </code>
              </div>
            </div>
          </motion.div> */}

          {/* Back to Site Link */}
          <motion.div variants={fadeInUp} className="mt-6 text-center">
            <a
              href="/"
              className="text-sm text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] transition-colors"
            >
              ← Back to AfriStack
            </a>
          </motion.div>
        </Card>

        {/* Footer Note */}
        <motion.p
          variants={fadeInUp}
          className="text-center text-xs text-[#94A3B8] mt-4"
        >
          Secure admin access • Unauthorized access is prohibited
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
