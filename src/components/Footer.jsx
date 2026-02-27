import { Zap } from "lucide-react";

const FOOTER_LINKS = Object.freeze({
  "Quick Links": ["Shop", "New Arrivals", "Best Sellers"],
  "Support": ["Help Center", "Shipping Info", "Returns"],
});

const Footer = () => (
  <footer className="bg-black py-16 px-6 border-t border-white/10" role="contentinfo">
    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 text-gray-400">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="bg-yellow-400 text-black p-1.5 rounded-md" aria-hidden="true">
            <Zap size={14} fill="black" />
          </div>
          <span className="text-lg font-black tracking-widest text-white">TORQON</span>
        </div>
        <p className="text-sm leading-relaxed">Premium automotive toys for collectors and racers.</p>
      </div>

      {Object.entries(FOOTER_LINKS).map(([title, items]) => (
        <nav key={title} aria-label={title}>
          <h4 className="text-white font-bold mb-4 text-sm tracking-wider">{title}</h4>
          <ul className="space-y-2 text-sm">
            {items.map((l) => (
              <li key={l}>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="hover:text-yellow-400 transition-colors duration-150"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ))}

      <div>
        <h4 className="text-white font-bold mb-4 text-sm tracking-wider">Contact</h4>
        <a href="mailto:support@torqon.com" className="text-sm hover:text-yellow-400 transition-colors">
          support@torqon.com
        </a>
      </div>
    </div>
    <div className="text-center text-gray-700 mt-12 text-sm">
      © {new Date().getFullYear()} TORQON. All rights reserved.
    </div>
  </footer>
);

export default Footer;