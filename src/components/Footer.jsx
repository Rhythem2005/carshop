import { Zap } from "lucide-react";

const Footer = () => (
  <footer className="bg-black py-16 px-6 border-t border-white/10">
    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 text-gray-400">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="bg-yellow-400 text-black p-1.5 rounded-md">
            <Zap size={14} fill="black" />
          </div>
          <h3 className="text-lg font-black tracking-widest text-white">TORQON</h3>
        </div>
        <p className="text-sm leading-relaxed">Premium automotive toys for collectors and racers.</p>
      </div>

      <div>
        <h4 className="text-white font-bold mb-4 text-sm tracking-wider">Quick Links</h4>
        <ul className="space-y-2 text-sm">
          {["Shop", "New Arrivals", "Best Sellers"].map((l) => (
            <li key={l}>
              <a href="#" className="hover:text-yellow-400 transition duration-150">{l}</a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-white font-bold mb-4 text-sm tracking-wider">Support</h4>
        <ul className="space-y-2 text-sm">
          {["Help Center", "Shipping Info", "Returns"].map((l) => (
            <li key={l}>
              <a href="#" className="hover:text-yellow-400 transition duration-150">{l}</a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-white font-bold mb-4 text-sm tracking-wider">Contact</h4>
        <p className="text-sm">support@torqon.com</p>
      </div>
    </div>

    <div className="text-center text-gray-700 mt-12 text-sm">
      © 2026 TORQON. All rights reserved.
    </div>
  </footer>
);

export default Footer;