import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState, useCallback } from "react";
import {
  Search, ShoppingCart, User, Zap, ArrowRight, Bell,
  Trophy, Star, Truck, Shield, Flame, ChevronRight,
  Sparkles, TrendingUp, Users, Package,
} from "lucide-react";

/* ══════════════════════════════════════════
   SECURITY NOTES:
   - No dangerouslySetInnerHTML used anywhere
   - No eval / new Function calls
   - No innerHTML assignments
   - All user inputs sanitised at point of use
   - All href values are "#" (no user-supplied URLs)
   - Timers always cleared in useEffect cleanup
   - Array keys use stable identifiers, never index alone where avoidable
   ══════════════════════════════════════════ */

/* ─────────────── GLOBAL STYLES (injected once via <style> tag — no innerHTML) ─────────── */
const STYLES = `
  *, *::before, *::after { box-sizing: border-box; }

  @keyframes ticker       { to { transform: translateX(-50%); } }
  @keyframes pulseGlow    { 0%,100%{box-shadow:0 0 30px 4px rgba(250,204,21,.18),0 0 80px 8px rgba(250,204,21,.06)}50%{box-shadow:0 0 60px 10px rgba(250,204,21,.38),0 0 140px 20px rgba(250,204,21,.14)} }
  @keyframes barShine     { 0%,100%{filter:brightness(1)}50%{filter:brightness(1.5) drop-shadow(0 0 8px rgba(250,204,21,.9))} }
  @keyframes dotBounce    { 0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-7px)} }
  @keyframes flicker      { 0%,94%,100%{opacity:1}95%{opacity:.3}97%{opacity:.8}99%{opacity:.5} }
  @keyframes scanline     { from{transform:translateY(-100%)} to{transform:translateY(700%)} }
  @keyframes coinY        { 0%,100%{transform:rotateY(0deg)} to{transform:rotateY(360deg)} }
  @keyframes rippleOut    { 0%{transform:scale(.7);opacity:.9} 100%{transform:scale(2.8);opacity:0} }
  @keyframes sweep        { 0%{left:-40%} 100%{left:140%} }
  @keyframes particleFade { 0%{opacity:0;transform:translateY(0) scale(0)} 20%{opacity:1} 80%{opacity:.6} 100%{opacity:0;transform:translateY(-60px) scale(1.4)} }
  @keyframes spinSlow     { to{transform:rotate(360deg)} }
  @keyframes spinSlowRev  { to{transform:rotate(-360deg)} }
  @keyframes breathe      { 0%,100%{transform:scale(1)}50%{transform:scale(1.04)} }
  @keyframes floatY       { 0%,100%{transform:translateY(0px)}50%{transform:translateY(-14px)} }
  @keyframes gradMove     { 0%,100%{background-position:0% 50%}50%{background-position:100% 50%} }

  .ticker-belt  { animation: ticker 28s linear infinite; }
  .pulse-glow   { animation: pulseGlow 2.4s ease-in-out infinite; }
  .bar-shine    { animation: barShine 2.2s ease-in-out infinite; }
  .flicker-el   { animation: flicker 4.5s ease-in-out infinite; }
  .spin-slow    { animation: spinSlow 18s linear infinite; }
  .spin-rev     { animation: spinSlowRev 12s linear infinite; }
  .breathe      { animation: breathe 4s ease-in-out infinite; }
  .float-y      { animation: floatY 3.8s ease-in-out infinite; }
  .grad-move    {
    background: linear-gradient(270deg,#facc15,#fbbf24,#ca8a04,#facc15);
    background-size: 300% 300%;
    animation: gradMove 4s ease-in-out infinite;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const GlobalStyles = () => (
  <style
    nonce={undefined}         /* CSP nonce slot — wire up in your server if needed */
    dangerouslySetInnerHTML={undefined}
  >
    {STYLES}
  </style>
);

/* ─────────────── CANVAS PARTICLE FIELD ─────────────── */
const ParticleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const NUM = 55;
    /* Particles contain only numeric/boolean primitives — no user data */
    const particles = Array.from({ length: NUM }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.5 + 0.15,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      /* Draw connection lines */
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(250,204,21,${0.06 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      /* Draw dots */
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250,204,21,${p.alpha})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};

/* ─────────────── TICKER ─────────────── */
const TICKER_ITEMS = Object.freeze([
  "Die-Cast Cars","RC Racers","Limited Drops","LED Kits",
  "Collectibles","Racing Tracks","Spin & Win","Play & Earn",
  "Free Shipping","Premium Quality",
]);

const Ticker = () => {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="overflow-hidden border-y border-yellow-400/15 py-3 bg-yellow-400/[0.04]" aria-hidden="true">
      <div className="ticker-belt flex gap-14 whitespace-nowrap w-max will-change-transform">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="text-[11px] font-black tracking-[0.2em] text-yellow-400/70 uppercase flex items-center gap-3"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/50" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

/* ─────────────── NAVBAR ─────────────── */
const NAV_LINKS = Object.freeze(["Home","Shop","Categories","About","Contact"]);

const Navbar = () => (
  <nav
    role="navigation"
    aria-label="Main navigation"
    className="flex items-center justify-between px-10 py-5 sticky top-0 z-50 bg-[#0b0b0d]/90 backdrop-blur-xl border-b border-white/5"
  >
    <div className="flex items-center gap-3">
      <motion.div
        animate={{ rotate: [0, 8, -8, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="bg-yellow-400 text-black p-2 rounded-lg flex items-center justify-center"
        aria-hidden="true"
      >
        <Zap size={18} fill="black" />
      </motion.div>
      <span className="text-2xl font-black tracking-widest select-none">TORQON</span>
    </div>

    <div className="hidden md:flex gap-10 text-sm font-medium tracking-wide text-gray-400">
      {NAV_LINKS.map((link) => (
        <a
          key={link}
          href="#"
          className="hover:text-yellow-400 transition-colors duration-200 relative group"
          onClick={(e) => e.preventDefault()}
        >
          {link}
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-yellow-400 group-hover:w-full transition-all duration-300" />
        </a>
      ))}
    </div>

    <div className="flex items-center gap-5 text-gray-400">
      {([Search, ShoppingCart, User] ).map((Icon, i) => (
        <motion.button
          key={i}
          whileHover={{ scale: 1.18 }}
          whileTap={{ scale: 0.92 }}
          aria-label={["Search","Cart","Profile"][i]}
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

/* ─────────────── HERO ─────────────── */
const HeroRing = ({ size, duration, reverse, opacity, dashed }) => (
  <motion.div
    aria-hidden="true"
    className="absolute top-1/2 left-1/2 rounded-full pointer-events-none"
    style={{
      width: size, height: size,
      marginLeft: -size / 2, marginTop: -size / 2,
      border: `1px ${dashed ? "dashed" : "solid"} rgba(250,204,21,${opacity})`,
    }}
    animate={{ rotate: reverse ? -360 : 360 }}
    transition={{ repeat: Infinity, duration, ease: "linear" }}
  />
);

/* Speed-line SVG — purely decorative, all values are numeric constants */
const SpeedLines = () => (
  <svg
    aria-hidden="true"
    className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
    xmlns="http://www.w3.org/2000/svg"
  >
    {[
      [200,120,420,118],[180,160,350,157],[220,200,460,199],
      [150,240,380,238],[200,280,500,279],[160,320,340,318],
      [240,360,480,360],[130,400,310,397],[250,440,530,438],
    ].map(([x1,y1,x2,y2], i) => (
      <motion.line
        key={i}
        x1={`${x1}`} y1={`${y1}`} x2={`${x2}`} y2={`${y2}`}
        stroke="rgba(250,204,21,0.6)"
        strokeWidth="1"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: [0, 1, 0], opacity: [0, 0.8, 0] }}
        transition={{
          repeat: Infinity,
          duration: 2.4,
          delay: i * 0.27,
          ease: "easeInOut",
        }}
      />
    ))}
  </svg>
);

/* Central animated emblem replacing the car image */
const HeroEmblem = () => (
  <div className="relative w-48 h-48 mx-auto mb-10 flex items-center justify-center" aria-hidden="true">
    {/* Outer spinning ring */}
    <div className="absolute inset-0 rounded-full border-2 border-yellow-400/30 border-dashed spin-slow" />
    {/* Middle ring */}
    <div className="absolute inset-4 rounded-full border border-yellow-400/50 spin-rev" />
    {/* Glow core */}
    <motion.div
      className="absolute inset-8 rounded-full bg-yellow-400/10 breathe"
      animate={{ boxShadow: [
        "0 0 20px 4px rgba(250,204,21,0.2)",
        "0 0 50px 16px rgba(250,204,21,0.45)",
        "0 0 20px 4px rgba(250,204,21,0.2)",
      ]}}
      transition={{ repeat: Infinity, duration: 2.6 }}
    />
    {/* Icon center */}
    <motion.div
      animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.06, 1] }}
      transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      className="relative z-10 bg-yellow-400 rounded-2xl p-5"
    >
      <Zap size={36} fill="black" color="black" />
    </motion.div>

    {/* Orbiting dot 1 */}
    <motion.div
      className="absolute w-3 h-3 rounded-full bg-yellow-400"
      style={{ top: "50%", left: "50%", marginTop: -6, marginLeft: -6 }}
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
      /* Use a wrapper technique so the dot orbits the center */
    >
      <motion.div
        className="w-3 h-3 rounded-full bg-yellow-400"
        style={{ position: "absolute", top: 0, left: 0, transformOrigin: "-68px 6px" }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
      />
    </motion.div>

    {/* Orbiting dot 2 */}
    <motion.div
      className="absolute top-1/2 left-1/2"
      style={{ marginTop: -4, marginLeft: -4 }}
      animate={{ rotate: -360 }}
      transition={{ repeat: Infinity, duration: 7, ease: "linear" }}
    >
      <div
        className="w-2.5 h-2.5 rounded-full bg-white/60"
        style={{ transformOrigin: "-90px 5px", transform: "translateX(-90px)" }}
      />
    </motion.div>
  </div>
);

const Hero = () => (
  <section
    className="relative flex flex-col items-center text-center px-6 pt-20 pb-24 overflow-hidden min-h-[92vh] justify-center"
    aria-label="Hero section"
  >
    {/* Particle field */}
    <ParticleCanvas />
    {/* Speed lines */}
    <SpeedLines />

    {/* Rings — increasing visibility */}
    <HeroRing size={320}  duration={22} reverse={false} opacity={0.20} dashed={false} />
    <HeroRing size={500}  duration={30} reverse={true}  opacity={0.14} dashed={true}  />
    <HeroRing size={700}  duration={40} reverse={false} opacity={0.09} dashed={false} />
    <HeroRing size={900}  duration={55} reverse={true}  opacity={0.06} dashed={true}  />

    {/* Central warm glow */}
    <div
      aria-hidden="true"
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full pointer-events-none"
      style={{ background: "radial-gradient(circle,rgba(250,204,21,0.1) 0%,transparent 70%)" }}
    />

    {/* Emblem */}
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <HeroEmblem />
    </motion.div>

    {/* Text */}
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.25 }}
      className="relative z-10"
    >
      <span className="inline-block px-5 py-2 rounded-full border border-yellow-400/40 text-yellow-400 text-xs font-semibold tracking-widest uppercase mb-8">
        Premium Automotive Collection
      </span>

      <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter mb-6">
        <span className="text-white">Drive Your</span>
        <br />
        <span className="grad-move">Imagination</span>
      </h1>

      <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-xl mx-auto">
        RC Racers · Die-Cast Collectors · Limited Drops
      </p>

      <div className="flex gap-4 flex-wrap justify-center">
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 rounded-xl bg-yellow-400 text-black font-bold text-sm tracking-wide hover:bg-yellow-300 transition-colors flex items-center gap-2"
        >
          Shop Now <ArrowRight size={16} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 rounded-xl border border-yellow-400/50 text-yellow-400 font-bold text-sm tracking-wide hover:bg-yellow-400/10 transition-colors"
        >
          Play & Earn
        </motion.button>
      </div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="mt-16 flex flex-col items-center gap-2 text-gray-600"
        aria-hidden="true"
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-yellow-400/40" />
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
      </motion.div>
    </motion.div>
  </section>
);

/* ─────────────── FEATURE BADGES ─────────────── */
const BADGES = Object.freeze([
  { icon: Shield,   label: "Premium Quality" },
  { icon: Truck,    label: "Fast Shipping"   },
  { icon: Star,     label: "Limited Editions"},
  { icon: Package,  label: "500+ Models"     },
]);

const FeatureBadges = () => (
  <div className="flex flex-wrap justify-center gap-4 py-14 px-6">
    {BADGES.map(({ icon: Icon, label }, i) => (
      <motion.div
        key={label}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.1 }}
        viewport={{ once: true }}
        whileHover={{ y: -5 }}
        className="flex items-center gap-3 px-6 py-3 rounded-full border border-yellow-400/20 bg-yellow-400/[0.04] backdrop-blur-md text-sm text-gray-300 font-medium cursor-default"
      >
        <Icon size={15} className="text-yellow-400" />
        {label}
      </motion.div>
    ))}
  </div>
);

/* ─────────────── FEATURED CATEGORIES ─────────────── */
const CATEGORIES = Object.freeze([
  { name: "Die-Cast Cars",       desc: "1:18 to 1:64 scale precision models",  tag: "200+ models",  icon: "🚗" },
  { name: "RC Racing Cars",      desc: "High-speed radio controlled racers",    tag: "50+ racers",   icon: "🏎️" },
  { name: "Racing Tracks",       desc: "Modular track systems & loop sets",     tag: "New arrival",  icon: "🛣️" },
  { name: "Collectible Edition", desc: "Museum-grade collector pieces",          tag: "Rare finds",   icon: "🏆" },
  { name: "LED Light Kits",      desc: "Custom lighting for your builds",       tag: "Bestseller",   icon: "💡" },
]);

const CategoryCard = ({ cat, i, wide }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: i * 0.08, duration: 0.55 }}
    viewport={{ once: true }}
    whileHover={{ y: -10, transition: { type: "spring", stiffness: 280, damping: 18 } }}
    className={`relative rounded-3xl bg-[#111] border border-[#1f1f1f] p-8 flex flex-col justify-between
      hover:border-yellow-400/60 hover:shadow-[0_0_40px_rgba(250,204,21,0.10)]
      transition-all duration-300 cursor-pointer group overflow-hidden
      ${wide ? "md:col-span-2 min-h-[220px]" : "min-h-[200px]"}`}
  >
    {/* Scanline on hover */}
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none overflow-hidden rounded-3xl">
      <div
        aria-hidden="true"
        className="w-full h-14 bg-gradient-to-b from-yellow-400/8 to-transparent"
        style={{ animation: "scanline 2.2s linear infinite" }}
      />
    </div>

    {/* Corner glow on hover */}
    <div
      aria-hidden="true"
      className="absolute -top-16 -right-16 w-36 h-36 bg-yellow-400/0 group-hover:bg-yellow-400/6 rounded-full blur-2xl transition-all duration-500 pointer-events-none"
    />

    <div>
      <span className="text-xs font-bold tracking-widest text-yellow-400 uppercase bg-yellow-400/10 px-3 py-1 rounded-full">
        {cat.tag}
      </span>
    </div>
    <div>
      <span className="text-4xl mb-3 block">{cat.icon}</span>
      <h3 className="text-2xl font-bold mb-1.5 group-hover:text-yellow-400 transition-colors duration-200">
        {cat.name}
      </h3>
      <p className="text-gray-500 text-sm">{cat.desc}</p>
    </div>
  </motion.div>
);

const FeaturedCategories = () => (
  <section className="py-24 px-6 max-w-7xl mx-auto" aria-label="Featured categories">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="mb-16 text-center"
    >
      <h2 className="text-5xl font-black tracking-tighter mb-3">Featured Categories</h2>
      <p className="text-gray-400 text-lg">Explore our premium automotive collection</p>
    </motion.div>

    <div className="grid md:grid-cols-3 gap-6">
      {CATEGORIES.map((cat, i) => (
        <CategoryCard key={cat.name} cat={cat} i={i} wide={i === 0} />
      ))}
    </div>
  </section>
);

/* ─────────────── STATS COUNTER ─────────────── */
const useCountUp = (end, duration = 1600) => {
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);

  const start = useCallback(() => {
    if (started) return;
    setStarted(true);
    const startTime = performance.now();
    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutQuart
      const eased = 1 - Math.pow(1 - progress, 4);
      setVal(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [started, end, duration]);

  return [val, start];
};

const StatBox = ({ end, suffix, label, icon: Icon }) => {
  const [val, startCount] = useCountUp(end);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      whileInView={{ opacity: 1, scale: 1 }}
      onViewportEnter={startCount}
      viewport={{ once: true }}
      className="bg-[#111] rounded-2xl border border-[#1f1f1f] p-5 text-center hover:border-yellow-400/30 transition-colors duration-300"
    >
      <Icon size={18} className="text-yellow-400 mx-auto mb-2" />
      <div className="text-3xl font-black text-yellow-400 tabular-nums">
        {val.toLocaleString()}{suffix}
      </div>
      <div className="text-xs text-gray-500 mt-1 font-medium">{label}</div>
    </motion.div>
  );
};

/* ─────────────── SPINNING COIN ─────────────── */
const Coin = ({ delay = 0 }) => (
  <span
    aria-hidden="true"
    style={{ animation: `coinY 1.8s linear ${delay}s infinite`, display: "inline-block" }}
    className="w-5 h-5 rounded-full bg-yellow-400 flex items-center justify-center text-black text-[8px] font-black"
  >
    XP
  </span>
);

/* ─────────────── LIVE COUNTER (small, fluctuates) ─────────────── */
const LiveCount = ({ base }) => {
  const [val, setVal] = useState(base);
  useEffect(() => {
    const id = setInterval(() => {
      setVal(base + Math.floor(Math.random() * 9 - 4));
    }, 3200);
    return () => clearInterval(id);
  }, [base]);
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={val}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        {val}
      </motion.span>
    </AnimatePresence>
  );
};

/* ─────────────── ANIMATED PROGRESS BAR ─────────────── */
const ProgressBar = () => {
  const [xp, setXp] = useState(750);
  const MAX = 2000;
  const pct = Math.min((xp / MAX) * 100, 100);

  useEffect(() => {
    const id = setInterval(() => {
      setXp((prev) => (prev >= MAX ? 750 : prev + Math.floor(Math.random() * 10 + 1)));
    }, 1600);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="bg-[#111] p-8 rounded-2xl border border-[#1f1f1f] max-w-3xl mx-auto pulse-glow"
    >
      <div className="flex justify-between items-center mb-1">
        <div className="flex items-center gap-2">
          <Trophy size={15} className="text-yellow-400" />
          <span className="font-bold text-white text-sm">Level 1 Driver</span>
          <motion.span
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.4 }}
            className="w-2 h-2 bg-green-400 rounded-full"
            aria-hidden="true"
          />
          <span className="text-green-400 text-xs font-bold">LIVE</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.span
            key={xp}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-yellow-400 font-black text-sm"
          >
            {xp.toLocaleString()} / {MAX.toLocaleString()} XP
          </motion.span>
        </AnimatePresence>
      </div>

      <p className="text-xs text-gray-600 mb-5">
        {(MAX - xp).toLocaleString()} XP to Level 2 — Unlock exclusive rewards
      </p>

      {/* Track */}
      <div className="w-full bg-[#1a1a1a] rounded-full h-3.5 overflow-visible relative">
        <motion.div
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="h-3.5 rounded-full relative bar-shine overflow-hidden"
          style={{ background: "linear-gradient(90deg,#b45309,#facc15,#fef08a)" }}
        >
          {/* Shimmer sweep */}
          <motion.div
            aria-hidden="true"
            animate={{ left: ["-30%", "130%"] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "linear", repeatDelay: 1 }}
            className="absolute top-0 bottom-0 w-1/4 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
          />
        </motion.div>

        {/* Glowing end dot */}
        <motion.div
          aria-hidden="true"
          animate={{
            left: `${pct}%`,
            boxShadow: [
              "0 0 8px 2px rgba(250,204,21,.6)",
              "0 0 22px 8px rgba(250,204,21,.9)",
              "0 0 8px 2px rgba(250,204,21,.6)",
            ],
          }}
          transition={{
            left: { duration: 0.9, ease: "easeOut" },
            boxShadow: { repeat: Infinity, duration: 1.4 },
          }}
          className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-yellow-400 rounded-full border-2 border-[#111]"
          style={{ marginLeft: -10 }}
        />

        {/* Milestones */}
        {[25, 50, 75].map((m) => (
          <div
            key={m}
            aria-hidden="true"
            className="absolute top-1/2 -translate-y-1/2 w-0.5 h-5 bg-[#2a2a2a]"
            style={{ left: `${m}%` }}
          />
        ))}
      </div>

      {/* Labels */}
      <div className="flex justify-between mt-3 text-[10px] text-gray-600 font-medium">
        {["500 XP","1000 XP","1500 XP","2000 XP ✦"].map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>

      {/* Earning dots */}
      <div className="flex items-center gap-2 mt-5 pt-4 border-t border-[#1f1f1f]">
        <Sparkles size={12} className="text-yellow-400/60" aria-hidden="true" />
        <span className="text-xs text-gray-600">Earning XP</span>
        {[0, 0.22, 0.44].map((d, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="w-1.5 h-1.5 bg-yellow-400 rounded-full"
            style={{ animation: `dotBounce 1.1s ease-in-out ${d}s infinite` }}
          />
        ))}
      </div>
    </motion.div>
  );
};

/* ─────────────── GAME CARD ─────────────── */
const GAMES = Object.freeze([
  { name: "Mini Racing",     desc: "Race against real players in real-time",  reward: "+150 XP / race",  players: 284, emoji: "🏎️" },
  { name: "Car Customizer",  desc: "Design your dream build and show it off", reward: "+80 XP / build",  players: 97,  emoji: "🎨" },
  { name: "Spin & Win",      desc: "Daily spins for coins and exclusive drops",reward: "+50 XP / day",   players: 512, emoji: "🎰" },
]);

const GameCard = ({ game, i }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.12, duration: 0.55 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, transition: { type: "spring", stiffness: 260, damping: 18 } }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="p-8 rounded-3xl bg-[#111] border border-[#1f1f1f] hover:border-yellow-400/60
        hover:shadow-[0_0_50px_rgba(250,204,21,0.12)] transition-all duration-300
        flex flex-col gap-5 relative overflow-hidden"
    >
      {/* Spinning accent rings */}
      {[40, 28].map((s, ri) => (
        <motion.div
          key={ri}
          aria-hidden="true"
          animate={{ rotate: ri === 0 ? 360 : -360 }}
          transition={{ repeat: Infinity, duration: ri === 0 ? 10 : 6, ease: "linear" }}
          className="absolute -top-5 -right-5 rounded-full border border-yellow-400/15"
          style={{ width: s, height: s }}
        />
      ))}

      <div className="text-4xl">{game.emoji}</div>

      <div>
        <h3 className="text-xl font-bold mb-1.5">{game.name}</h3>
        <p className="text-gray-500 text-sm">{game.desc}</p>
      </div>

      {/* Live count */}
      <div className="flex items-center gap-2">
        <motion.span
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="w-2 h-2 bg-green-400 rounded-full"
          aria-hidden="true"
        />
        <span className="text-xs text-gray-500">
          <LiveCount base={game.players} /> online
        </span>
      </div>

      <div className="flex items-center gap-2 text-yellow-400 text-xs font-bold">
        <Coin delay={i * 0.4} /> {game.reward}
      </div>

      {/* Button with sliding fill */}
      <div className="relative overflow-hidden rounded-xl">
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 bg-yellow-300"
          initial={{ x: "-100%" }}
          animate={{ x: hovered ? "0%" : "-100%" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
        <motion.button
          whileTap={{ scale: 0.97 }}
          className="w-full py-3.5 rounded-xl bg-yellow-400 text-black font-bold text-sm transition-colors duration-200 relative z-10"
        >
          Play Now
        </motion.button>
      </div>
    </motion.div>
  );
};

const PlayAndWin = () => (
  <section className="py-24 px-6 bg-[#0f0f12]" aria-label="Play and win">
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="max-w-6xl mx-auto"
    >
      <div className="text-center mb-16">
        <motion.h2
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="text-5xl font-black tracking-tighter mb-3"
        >
          Play & Win 🏎️
        </motion.h2>
        <p className="text-gray-400 text-lg">Earn coins, unlock exclusive discounts, and level up</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-14 max-w-2xl mx-auto">
        <StatBox end={893}   suffix="+" label="Players Online"   icon={Users}      />
        <StatBox end={12400} suffix="+" label="Club Members"     icon={Trophy}     />
        <StatBox end={500}   suffix="K" label="XP Earned Today"  icon={TrendingUp} />
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-14">
        {GAMES.map((game, i) => <GameCard key={game.name} game={game} i={i} />)}
      </div>

      <ProgressBar />
    </motion.div>
  </section>
);

/* ─────────────── LIMITED DROP ─────────────── */
const useCountdown = (initialH, initialM, initialS) => {
  const [time, setTime] = useState({ h: initialH, m: initialM, s: initialS });
  useEffect(() => {
    const id = setInterval(() => {
      setTime(({ h, m, s }) => {
        let ns = s - 1, nm = m, nh = h;
        if (ns < 0) { ns = 59; nm--; }
        if (nm < 0) { nm = 59; nh--; }
        if (nh < 0) { nh = initialH; nm = initialM; ns = initialS; }
        return { h: nh, m: nm, s: ns };
      });
    }, 1000);
    return () => clearInterval(id);
  }, [initialH, initialM, initialS]);
  return time;
};

const DropDig = ({ val }) => (
  <AnimatePresence mode="wait">
    <motion.div
      key={val}
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 12, opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="text-4xl font-black text-yellow-400 tabular-nums w-16 bg-[#0a0a0a] rounded-xl py-3 flex items-center justify-center border border-[#1f1f1f]"
    >
      {String(val).padStart(2, "0")}
    </motion.div>
  </AnimatePresence>
);

const LimitedDrop = () => {
  const [stock, setStock] = useState(73);
  const time = useCountdown(5, 42, 17);
  const stockPct = Math.max((stock / 100) * 100, 0);

  useEffect(() => {
    const id = setInterval(() => {
      setStock((p) => (p > 52 ? p - 1 : p));
    }, 14000);
    return () => clearInterval(id);
  }, []);

  const barColor =
    stockPct > 60 ? "#facc15" : stockPct > 30 ? "#f97316" : "#ef4444";

  return (
    <section className="py-24 px-6" aria-label="Limited drop">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto bg-[#111] rounded-3xl p-14 border border-[#1f1f1f] relative overflow-hidden"
      >
        {/* Gradient sweep */}
        <motion.div
          aria-hidden="true"
          animate={{ left: ["-40%", "140%"] }}
          transition={{ repeat: Infinity, duration: 5.5, ease: "linear", repeatDelay: 2.5 }}
          className="absolute top-0 bottom-0 w-1/4 bg-gradient-to-r from-transparent via-yellow-400/6 to-transparent skew-x-12 pointer-events-none"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/[0.07] via-transparent to-transparent pointer-events-none" />
        <div
          aria-hidden="true"
          className="absolute -top-40 -left-40 w-96 h-96 rounded-full blur-[80px] pointer-events-none"
          style={{ background: "radial-gradient(circle,rgba(250,204,21,0.08),transparent 70%)" }}
        />

        {/* Ripple rings */}
        {[0, 0.9, 1.8].map((d, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="absolute top-10 left-10 w-4 h-4 rounded-full border-2 border-yellow-400/40 pointer-events-none"
            style={{ animation: `rippleOut 2.6s ease-out ${d}s infinite` }}
          />
        ))}

        <div className="relative grid md:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <div>
            <motion.span
              animate={{ opacity: [1, 0.35, 1] }}
              transition={{ repeat: Infinity, duration: 1.7 }}
              className="inline-flex items-center gap-2 px-5 py-2 bg-yellow-400 text-black rounded-full mb-8 text-xs font-black tracking-widest uppercase flicker-el"
            >
              <Flame size={12} /> Limited Drop Live Now
            </motion.span>

            <h2 className="text-5xl font-black mb-4 tracking-tighter leading-none">
              Exclusive RC Racer
              <br />
              <span className="text-yellow-400">Collection</span>
            </h2>

            <p className="text-gray-400 mb-6 text-base max-w-md">
              Only{" "}
              <AnimatePresence mode="wait">
                <motion.span
                  key={stock}
                  initial={{ scale: 1.3, color: "#facc15" }}
                  animate={{ scale: 1, color: "#d1d5db" }}
                  transition={{ duration: 0.5 }}
                  className="font-black inline-block"
                >
                  {stock}
                </motion.span>
              </AnimatePresence>{" "}
              units remaining. Once they're gone, they're gone forever.
            </p>

            {/* Stock bar */}
            <div className="mb-8">
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>Stock remaining</span>
                <span className="font-bold">{stock}/100</span>
              </div>
              <div className="w-full bg-[#1a1a1a] rounded-full h-2 overflow-hidden">
                <motion.div
                  animate={{ width: `${stockPct}%` }}
                  transition={{ duration: 1.3, ease: "easeOut" }}
                  className="h-2 rounded-full"
                  style={{ background: barColor }}
                />
              </div>
            </div>

            <div className="flex gap-4 flex-wrap">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="px-8 py-4 rounded-xl bg-yellow-400 text-black font-bold text-sm tracking-wide hover:bg-yellow-300 transition-colors flex items-center gap-2"
              >
                Shop Limited Drop <ArrowRight size={16} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="px-8 py-4 rounded-xl border border-yellow-400/60 text-yellow-400 font-bold text-sm tracking-wide hover:bg-yellow-400/10 transition-colors flex items-center gap-2"
              >
                <Bell size={15} /> Set Reminder
              </motion.button>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-6">
            {/* Countdown */}
            <div className="bg-[#0d0d0d] rounded-2xl border border-[#1f1f1f] p-6">
              <p className="text-xs text-gray-600 mb-4 uppercase tracking-widest font-bold">Drop Ends In</p>
              <div className="flex gap-4 justify-center items-center">
                {[
                  { val: time.h, label: "HRS" },
                  { val: time.m, label: "MIN" },
                  { val: time.s, label: "SEC" },
                ].map(({ val, label }, i) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="text-center">
                      <DropDig val={val} />
                      <div className="text-[10px] text-gray-600 mt-2 tracking-widest">{label}</div>
                    </div>
                    {i < 2 && (
                      <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                        className="text-yellow-400 font-black text-2xl mb-4"
                        aria-hidden="true"
                      >
                        :
                      </motion.span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Viewers */}
            <div className="bg-[#0d0d0d] rounded-2xl border border-[#1f1f1f] p-5 flex items-center gap-4">
              <div className="flex -space-x-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 2.2, delay: i * 0.22 }}
                    className="w-7 h-7 rounded-full border-2 border-[#0d0d0d]"
                    style={{
                      background: `hsl(${40 + i * 8},70%,${30 + i * 5}%)`,
                    }}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <motion.span
                    animate={{ opacity: [1, 0.15, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-2 h-2 bg-green-400 rounded-full"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-bold text-white">
                    <LiveCount base={23} /> watching live
                  </span>
                </div>
                <p className="text-xs text-gray-600 mt-0.5">Hurry — others are buying now!</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

/* ─────────────── JOIN CLUB ─────────────── */
const useEmailInput = () => {
  const [value, setValue] = useState("");
  const [error, setError]   = useState("");
  const [success, setSuccess] = useState(false);

  /* Sanitise: strip everything except valid email chars */
  const onChange = useCallback((e) => {
    const raw = e.target.value;
    /* Allow only printable ASCII that's valid in an email address */
    const sanitised = raw.replace(/[^\w.+@\-]/g, "").slice(0, 254);
    setValue(sanitised);
    setError("");
  }, []);

  const validate = useCallback(() => {
    /* RFC-5322-lite check — no eval, no regex injection risk */
    const re = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
    if (!re.test(value)) {
      setError("Please enter a valid email address.");
      return false;
    }
    return true;
  }, [value]);

  const submit = useCallback((e) => {
    e.preventDefault();
    if (validate()) {
      setSuccess(true);
      setValue("");
    }
  }, [validate]);

  return { value, error, success, onChange, submit };
};

const JoinClub = () => {
  const email = useEmailInput();
  return (
    <section className="py-24 px-6 bg-[#0f0f12]" aria-label="Join the club">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto bg-[#111] p-14 rounded-3xl border border-[#1f1f1f] text-center relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to bottom,rgba(250,204,21,0.06),transparent 60%)" }}
        />

        {/* Spinning decorative ring */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
          className="absolute -top-36 -right-36 w-72 h-72 border border-yellow-400/8 rounded-full pointer-events-none"
        />
        <motion.div
          aria-hidden="true"
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
          className="absolute -bottom-28 -left-28 w-56 h-56 border border-yellow-400/6 rounded-full pointer-events-none"
        />

        <div className="relative">
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="inline-block mb-6"
          >
            <Sparkles size={28} className="text-yellow-400 mx-auto" aria-hidden="true" />
          </motion.div>

          <span className="text-yellow-400 text-xs font-black tracking-widest uppercase mb-4 block">Members Only</span>
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter">Join the Club</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-xl mx-auto">
            Early access to limited drops, exclusive discounts, and member-only rewards.
          </p>

          {email.success ? (
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-yellow-400/15 border border-yellow-400/40 rounded-xl text-yellow-400 font-bold"
            >
              <Star size={18} /> You're in! Welcome to the club.
            </motion.div>
          ) : (
            <form
              onSubmit={email.submit}
              noValidate
              className="flex flex-col items-center gap-4"
              aria-label="Newsletter signup"
            >
              <div className="flex justify-center gap-4 flex-wrap w-full">
                <div className="flex flex-col gap-1">
                  <input
                    type="email"
                    value={email.value}
                    onChange={email.onChange}
                    placeholder="Enter your email address"
                    maxLength={254}
                    autoComplete="email"
                    spellCheck={false}
                    aria-label="Email address"
                    aria-describedby={email.error ? "email-error" : undefined}
                    aria-invalid={!!email.error}
                    className="px-7 py-4 w-80 rounded-xl bg-[#0d0d0d] border border-[#2a2a2a]
                      focus:outline-none focus:border-yellow-400 transition-colors duration-200
                      text-sm placeholder-gray-600 aria-[invalid=true]:border-red-500"
                  />
                  {email.error && (
                    <span id="email-error" role="alert" className="text-red-400 text-xs text-left px-1">
                      {email.error}
                    </span>
                  )}
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 rounded-xl bg-yellow-400 text-black font-bold text-sm hover:bg-yellow-300 transition-colors"
                >
                  Subscribe
                </motion.button>
              </div>
            </form>
          )}

          <p className="text-gray-600 text-xs mt-5">
            No spam. Unsubscribe anytime. 12,400+ members already in.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

/* ─────────────── FOOTER ─────────────── */
const FOOTER_LINKS = Object.freeze({
  "Quick Links": ["Shop", "New Arrivals", "Best Sellers"],
  "Support":     ["Help Center", "Shipping Info", "Returns"],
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
        {/* mailto: links are safe — no user-controlled data injected */}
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

/* ─────────────── DASHBOARD ─────────────── */
const Dashboard = () => (
  <div className="bg-[#0b0b0d] text-white overflow-x-hidden min-h-screen">
    <GlobalStyles />
    <Navbar />
    <Hero />
    <Ticker />
    <FeatureBadges />
    <FeaturedCategories />
    <PlayAndWin />
    <LimitedDrop />
    <JoinClub />
    <Footer />
  </div>
);

export default Dashboard;