import Navbar from "./Navbar";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30">
      <Navbar />
      <main className="flex-grow pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {children}
      </main>
      <footer className="bg-slate-900 border-t border-slate-800 py-6 mt-12">
        <div className="text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} MERN Application. All rights
          reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
