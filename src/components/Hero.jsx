import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { ArrowRight, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

/* ─────────────── CANVAS PARTICLE FIELD ─────────────── */
const ParticleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const NUM = 55;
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

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250,204,21,${p.alpha})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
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

/* ─────────────── HERO RING ─────────────── */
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

/* Speed-line SVG */
const SpeedLines = () => (
  <svg
    aria-hidden="true"
    className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
    xmlns="http://www.w3.org/2000/svg"
  >
    {[
      [200, 120, 420, 118], [180, 160, 350, 157], [220, 200, 460, 199],
      [150, 240, 380, 238], [200, 280, 500, 279], [160, 320, 340, 318],
      [240, 360, 480, 360], [130, 400, 310, 397], [250, 440, 530, 438],
    ].map(([x1, y1, x2, y2], i) => (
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

/* Central animated emblem */
const HeroEmblem = () => (
  <div className="relative w-48 h-48 mx-auto mb-10 flex items-center justify-center" aria-hidden="true">
    <div className="absolute inset-0 rounded-full border-2 border-yellow-400/30 border-dashed spin-slow" />
    <div className="absolute inset-4 rounded-full border border-yellow-400/50 spin-rev" />
    <motion.div
      className="absolute inset-8 rounded-full bg-yellow-400/10 breathe"
      animate={{
        boxShadow: [
          "0 0 20px 4px rgba(250,204,21,0.2)",
          "0 0 50px 16px rgba(250,204,21,0.45)",
          "0 0 20px 4px rgba(250,204,21,0.2)",
        ]
      }}
      transition={{ repeat: Infinity, duration: 2.6 }}
    />
    <motion.div
      animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.06, 1] }}
      transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      className="relative z-10 bg-yellow-400 rounded-2xl p-5"
    >
      <Zap size={36} fill="black" color="black" />
    </motion.div>

    <motion.div
      className="absolute w-3 h-3 rounded-full bg-yellow-400"
      style={{ top: "50%", left: "50%", marginTop: -6, marginLeft: -6 }}
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
    >
      <motion.div
        className="w-3 h-3 rounded-full bg-yellow-400"
        style={{ position: "absolute", top: 0, left: 0, transformOrigin: "-68px 6px" }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
      />
    </motion.div>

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

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative flex flex-col items-center text-center px-6 pt-20 pb-24 overflow-hidden min-h-[92vh] justify-center"
      aria-label="Hero section"
    >
      <ParticleCanvas />
      <SpeedLines />

      <HeroRing size={320} duration={22} reverse={false} opacity={0.20} dashed={false} />
      <HeroRing size={500} duration={30} reverse={true} opacity={0.14} dashed={true} />
      <HeroRing size={700} duration={40} reverse={false} opacity={0.09} dashed={false} />
      <HeroRing size={900} duration={55} reverse={true} opacity={0.06} dashed={true} />

      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(250,204,21,0.1) 0%,transparent 70%)" }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <HeroEmblem />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 34 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.25 }}
        className="relative z-10"
      >
        <span className="inline-block px-5 py-2 rounded-full border border-yellow-400/40 text-yellow-400 text-xs font-semibold tracking-widest uppercase mb-8">
          Gear Up. Gift Better.
        </span>

        <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter mb-6">
          <span className="text-white">Drive Your</span>
          <br />
          <span className="grad-move">Imagination</span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-xl mx-auto">
         · Limited Drops
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <motion.button
            onClick={() => navigate('/shop')}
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
};

export default Hero;
