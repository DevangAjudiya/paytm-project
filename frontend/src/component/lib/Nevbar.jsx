import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="h-14 bg-white border-b border-gray-100 flex items-center justify-between px-6">

      {/* Brand */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
            <path d="M9 12l2 2 4-4"/>
          </svg>
        </div>
        <span className="font-medium text-gray-900 text-sm">paytm</span>
      </div>

      {/* Links + actions */}
      <div className="flex items-center gap-1">
        {["About", "Contact", "Help"].map((item) => (
          <span
            key={item}
            className="px-3 py-1.5 text-sm text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
          >
            {item}
          </span>
        ))}

        <div className="w-px h-4 bg-gray-200 mx-2" />

        <button
          onClick={() => navigate("/signup")}
          className="px-3.5 h-8 text-sm font-medium text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
        >
          Sign up
        </button>
        <button
          onClick={() => navigate("/login")}
          className="ml-1.5 px-3.5 h-8 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:opacity-80 transition-opacity"
        >
          Log in
        </button>
      </div>
    </nav>
  );
}