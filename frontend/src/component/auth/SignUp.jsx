import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const navigate = useNavigate();
  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getStrength = (pw) => {
    let s = 0;
    if (pw.length >= 8) s++;
    if (/[A-Z]/.test(pw)) s++;
    if (/[0-9]/.test(pw)) s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return s;
  };

  const strengthColor = ["", "#E24B4A", "#EF9F27", "#378ADD", "#1D9E75"];
  const strength = getStrength(password);

  const handleSignUp = async () => {
    if (!firstname || !lastname || !username || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/v1/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, firstname, lastname }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message);
      } else {
        setError("");
        localStorage.setItem("token", data.token);
        navigate("/dashboard");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white border border-gray-200 rounded-xl p-9 w-full max-w-md">

        {/* Brand */}
        <div className="flex items-center gap-2.5 mb-7">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
            </svg>
          </div>
          <span className="font-medium text-gray-900">UserDesk</span>
        </div>

        <h1 className="text-lg font-medium text-gray-900 mb-1">Create an account</h1>
        <p className="text-sm text-gray-500 mb-6">Fill in your details to get started</p>

        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 mb-5 text-sm text-red-700">
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12" y2="16.5" strokeLinecap="round"/>
            </svg>
            {error}
          </div>
        )}

        {/* Name row */}
        <div className="grid grid-cols-2 gap-3 mb-3.5">
          {[
            { label: "First name", value: firstname, set: setFirstName, placeholder: "Jane" },
            { label: "Last name",  value: lastname,  set: setLastName,  placeholder: "Doe"  },
          ].map(({ label, value, set, placeholder }) => (
            <div key={label}>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">{label}</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                  </svg>
                </span>
                <input
                  type="text" placeholder={placeholder} value={value}
                  onChange={(e) => set(e.target.value)}
                  className="w-full pl-9 pr-3 h-10 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Username */}
        <div className="mb-3.5">
          <label className="block text-xs font-medium text-gray-500 mb-1.5">Username</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">@</span>
            <input
              type="text" placeholder="janedoe" value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full pl-8 pr-3 h-10 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>
        </div>

        {/* Password */}
        <div className="mb-2">
          <label className="block text-xs font-medium text-gray-500 mb-1.5">Password</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </span>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-9 pr-9 h-10 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white outline-none focus:ring-2 focus:ring-blue-200"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              {/* eye icon */}
            </button>
          </div>
        </div>

        {/* Password strength */}
        {password && (
          <div className="flex gap-1 mb-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="flex-1 h-1 rounded-full transition-colors duration-200"
                style={{ background: i <= strength ? strengthColor[strength] : "#e5e7eb" }} />
            ))}
          </div>
        )}

        <button onClick={handleSignUp} disabled={loading}
          className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-60 mt-1">
          {loading ? "Creating account…" : "Create account"} →
        </button>

        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-gray-100" />
          <span className="text-xs text-gray-400">or</span>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}
            className="text-blue-600 font-medium cursor-pointer hover:underline">Sign in</span>
        </p>
      </div>
    </div>
  );
}