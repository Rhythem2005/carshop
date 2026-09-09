import { motion } from "framer-motion";
import { Search, ShoppingCart, User, Zap } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "Categories", path: "/categories" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      className="flex items-center justify-between px-10 py-5 sticky top-0 z-50 bg-[#0b0b0d]/90 backdrop-blur-xl border-b border-white/5"
    >
      <Link to="/" className="flex items-center gap-3">
        <motion.div
          animate={{ rotate: [0, 8, -8, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="bg-yellow-400 text-black p-2 rounded-lg flex items-center justify-center"
          aria-hidden="true"
        >
          <Zap size={18} fill="black" />
        </motion.div>
        <span className="text-2xl font-black tracking-widest select-none">TORQON</span>
      </Link>

      <div className="hidden md:flex gap-10 text-sm font-medium tracking-wide text-gray-400">
        {NAV_LINKS.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`hover:text-yellow-400 transition-colors duration-200 relative group ${isActive ? "text-yellow-400" : ""}`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-px bg-yellow-400 transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
            </Link>
          );
        })}
      </div>

      <div className="flex items-center gap-5 text-gray-400">
        {([Search, ShoppingCart, User]).map((Icon, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.18 }}
            whileTap={{ scale: 0.92 }}
            aria-label={["Search", "Cart", "Profile"][i]}
            className="hover:text-yellow-400 transition-colors duration-200 relative"
          >
            <Icon size={20} />
            {i === 1 && (
              <motion.span
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ repeat: Infinity, duration: 2.2 }}
                className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-yellow-400 rounded-full text-black text-[10px] font-black flex items-center justify-center"
                aria-label="3 items in cart"
              >
                3
              </motion.span>
            )}
          </motion.button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
