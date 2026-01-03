import { Link, useLocation } from "react-router-dom";
import { Hand } from "lucide-react";

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Gesture to Voice", path: "/gesture-to-voice" },
    { name: "About", path: "/about" },
  ];

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <nav className="flex items-center gap-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-2 py-2 pr-2 shadow-xl hover:shadow-2xl transition-all duration-300 ring-1 ring-white/10">
        {/* Logo Section */}

        <Link
          to="/"
          className="flex items-center justify-center w-10 h-10 bg-white rounded-full text-black hover:scale-105 transition-transform mr-4 ml-1"
        >
          <Hand size={20} strokeWidth={2.5} />
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                isActive(item.path)
                  ? "bg-white text-black shadow-lg"
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Contact Us (Pill on the right like reference) */}
        <div className="ml-4 pl-4 border-l border-white/20">
          <Link
            to="/contact"
            className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-gray-200 transition-colors block"
          >
            Contact Us
          </Link>
        </div>
      </nav>
    </div>
  );
}
