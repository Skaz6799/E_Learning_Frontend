import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Logo from "../../components/common/Logo";
import AlertMessage from "../../components/common/AlertMessage";
import { Lock, Mail, UserCheck, ArrowRight } from "lucide-react";

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("Admin"); // Default matching Slide 11
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Please fill in both Email and Password");
      return;
    }

    try {
      setLoading(true);
      const user = await login(email, password, userType);

      // Route to destination according to role
      const userRole = user.role.toLowerCase();
      if (userRole === "admin") {
        navigate("/adminHome/addCourse");
      } else if (userRole === "instructor") {
        navigate("/facultyHome");
      } else {
        navigate("/studentHome/viewCourseByStudent");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Invalid login credentials"
      );
    } finally {
      setLoading(false);
    }
  };

  // Handle Reset button matching Slide 11
  const handleReset = () => {
    setEmail("");
    setPassword("");
    setUserType("Admin");
    setError(null);
  };

  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center px-4 py-12">
      {/* Central Login Card styled precisely like Slide 11 */}
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-xl p-8 sm:p-10 space-y-6">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center space-y-3">
          <Logo to="/" size="normal" />
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight pt-2">
            Login Page
          </h2>
        </div>

        {error && <AlertMessage type="error" message={error} onClose={() => setError(null)} />}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email input */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="admin@learneasepro.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition"
              />
            </div>
          </div>

          {/* Password input */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition"
              />
            </div>
          </div>

          {/* TypeOfUser Radio Group (Matching Slide 11: Admin, Faculty, Student) */}
          <div className="pt-2">
            <span className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
              TypeOfUser
            </span>
            <div className="flex items-center space-x-6">
              {["Admin", "Faculty", "Student"].map((type) => (
                <label
                  key={type}
                  className="flex items-center space-x-2 text-sm text-slate-700 cursor-pointer select-none"
                >
                  <input
                    type="radio"
                    name="userType"
                    value={type}
                    checked={userType === type}
                    onChange={(e) => setUserType(e.target.value)}
                    className="w-4 h-4 text-sky-600 border-slate-300 focus:ring-sky-500"
                  />
                  <span className="font-medium">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Action Buttons: SignIn & Reset (Matching Slide 11) */}
          <div className="pt-3 flex items-center space-x-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-semibold py-2.5 px-4 rounded-xl shadow-md transition disabled:opacity-50 text-sm"
            >
              {loading ? "Signing In..." : "SignIn"}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 px-4 rounded-xl transition text-sm border border-slate-300"
            >
              Reset
            </button>
          </div>

          {/* SignUp Link (Matching Slide 11) */}
          <div className="text-sm text-left pt-2 text-center">
            <span>Do not have a account? </span>
            <Link
              to="/register"
              className="text-sm font-semibold text-blue-700 hover:text-blue-800 hover:underline"
            >
              SignUp
            </Link>
          </div>
        </form>

        {/* Demo credentials hint */}
        {/* <div className="bg-sky-50/70 border border-sky-200 rounded-xl p-3 text-xs text-sky-800 space-y-1.5">
          <p className="font-bold text-sky-900">Your Admin Credentials (from .env):</p>
          <p>
            • <strong>Email:</strong> <span className="font-mono font-medium select-all">admin@learneasepro.com</span>
          </p>
          <p>
            • <strong>Password:</strong> <span className="font-mono font-medium select-all">admin@123456</span>
          </p>
          <p className="text-[11px] text-slate-500 pt-0.5">
            Faculty: <span className="font-mono">zaif@test.com</span> | Student: <span className="font-mono">abuzaif@test.com</span>
          </p>
        </div> */}
      </div>
    </div>
  );
};

export default LoginPage;
