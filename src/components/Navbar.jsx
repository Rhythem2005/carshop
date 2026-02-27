import { Search, ShoppingCart, User, Zap } from "lucide-react";

const Navbar = () => (
  <nav className="flex items-center justify-between px-10 py-6 sticky top-0 z-50 bg-[#0b0b0d]/80 backdrop-blur-xl border-b border-white/5">
    <div className="flex items-center gap-3">
      <div className="bg-yellow-400 text-black p-2 rounded-lg font-bold flex items-center justify-center">
        <Zap size={18} fill="black" />
      </div>
      <h1 className="text-2xl font-black tracking-widest">TORQON</h1>
    </div>

    <div className="hidden md:flex gap-10 text-sm font-medium tracking-wide text-gray-400">
      {["Home", "Shop", "Categories", "About", "Contact"].map((link) => (
        <a key={link} href="#" className="hover:text-yellow-400 transition duration-200 relative group">
          {link}
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-yellow-400 group-hover:w-full transition-all duration-300" />
        </a>
      ))}
    </div>

    <div className="flex items-center gap-5 text-gray-400">
      {[Search, ShoppingCart, User].map((Icon, i) => (
        <button key={i} className="hover:text-yellow-400 transition duration-200 relative">
          <Icon size={20} />
          {i === 1 && (
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-yellow-400 rounded-full text-black text-[10px] font-bold flex items-center justify-center">
              3
            </span>
          )}
        </button>
      ))}
    </div>
  </nav>
);

export default Navbar;