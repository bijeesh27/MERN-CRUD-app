import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout, reset } from "../features/auth/authSlice";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const onLogout = () => {
    dispatch(logout());
    dispatch(reset());
    navigate("/login");
  };

  // Helper function for active link styling
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-white bg-slate-800 px-3 py-2 rounded-md text-sm font-medium transition-colors border border-slate-700 shadow-sm shadow-black/50"
      : "text-slate-300 hover:text-white hover:bg-slate-800/50 px-3 py-2 rounded-md text-sm font-medium transition-colors";

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link
              to="/"
              className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 text-transparent bg-clip-text hover:opacity-80 transition-opacity"
            >
              MERN App
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {(!user || user.role !== "admin") && (
                <NavLink to="/" className={linkClass}>
                  Home
                </NavLink>
              )}

              {user ? (
                <>
                  <NavLink to="/profile" className={linkClass}>
                    Profile
                  </NavLink>

                  {user.role === "admin" && (
                    <NavLink to="/admin" className={linkClass}>
                      Admin
                    </NavLink>
                  )}

                  <button
                    onClick={onLogout}
                    className="bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/50 px-4 py-2 rounded-lg text-sm font-medium transition-all ml-2"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" className={linkClass}>
                    Login
                  </NavLink>

                  {/* Register keeps its distinct button look, but we can add an active indicator if needed. 
                       For now, let's keep it as a Call-to-Action button. */}
                  <NavLink to="/register" className={linkClass}>
                    Register
                  </NavLink>

                  <NavLink to="/admin-login" className={linkClass}>
                    Admin Interface
                  </NavLink>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
