import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Hero = () => (
  <section className="relative flex flex-col items-center text-center px-6 pt-24 pb-32 overflow-hidden">
    {/* Background glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-400/5 rounded-full blur-[120px] pointer-events-none" />

    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="mb-8"
    >
      <img
        src="/car.png"
        alt="Toy Car"
        className="w-36 mx-auto drop-shadow-[0_0_40px_rgba(250,204,21,0.3)]"
        style={{ animation: "float 3s ease-in-out infinite" }}
      />
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <span className="inline-block px-5 py-2 rounded-full border border-yellow-400/40 text-yellow-400 text-xs font-semibold tracking-widest uppercase mb-8">
        Premium Automotive Collection
      </span>

      <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter text-white mb-6">
        Drive Your
        <br />
        <span className="text-yellow-400">Imagination</span>
      </h1>

      <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-xl mx-auto">
        RC Racers · Die-Cast Collectors · Limited Drops
      </p>

      <div className="flex gap-4 flex-wrap justify-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="px-8 py-4 rounded-xl bg-yellow-400 text-black font-bold text-sm tracking-wide hover:bg-yellow-300 transition flex items-center gap-2"
        >
          Shop Now <ArrowRight size={16} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="px-8 py-4 rounded-xl border border-yellow-400/50 text-yellow-400 font-bold text-sm tracking-wide hover:bg-yellow-400/10 transition"
        >
          Play & Earn
        </motion.button>
      </div>
    </motion.div>

    <style>{`
      @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(-2deg); }
        50% { transform: translateY(-14px) rotate(2deg); }
      }
    `}</style>
  </section>
);

export default Hero;