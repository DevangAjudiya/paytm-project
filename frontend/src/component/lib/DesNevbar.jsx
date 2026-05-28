import { useNavigate } from "react-router-dom";

export default function DesNavbar() {
  const navigate = useNavigate();

  return (
    <nav className="flex justify-between items-center px-6 h-14 bg-white border-b border-gray-100">
      
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center">
          <span className="text-white text-xs font-bold">₹</span>
        </div>
        <span className="text-gray-900 font-medium text-lg tracking-tight">paytm</span>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-1">
        <span className="text-sm text-gray-500 px-3">Hello, Devang</span>

        <div className="w-px h-5 bg-gray-200 mx-1" />

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-medium mx-2">
          U
        </div>

        {/* Logout */}
        <button
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/login");
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-800 transition-colors cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
          </svg>
          Logout
        </button>
      </div>
    </nav>
  );
}