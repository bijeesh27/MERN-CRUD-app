import { Link, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Home = () => {
  const { user } = useSelector((state) => state.auth);

  // If the logged-in user is an admin, redirect them to the Admin Dashboard
  if (user && user.role === "admin") {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
      <div className="space-y-6 max-w-2xl px-4 animate-in fade-in zoom-in duration-500">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent pb-2">
          Welcome, {user?.name}!
        </h1>

        <p className="text-xl text-slate-400 leading-relaxed">
          You are now securely logged in. Access your personalized profile,
          manage your settings, or explore the application features.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link
            to="/profile"
            className="px-8 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all shadow-lg shadow-indigo-500/30 w-full sm:w-auto"
          >
            Go to Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
