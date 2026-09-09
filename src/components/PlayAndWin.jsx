import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback } from "react";
import { Trophy, Sparkles, TrendingUp, Users } from "lucide-react";

/* ─── Stats Counter ─── */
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

/* ─── Spinning Coin ─── */
const Coin = ({ delay = 0 }) => (
    <span
        aria-hidden="true"
        style={{ animation: `coinY 1.8s linear ${delay}s infinite`, display: "inline-block" }}
        className="w-5 h-5 rounded-full bg-yellow-400 flex items-center justify-center text-black text-[8px] font-black"
    >
        XP
    </span>
);

/* ─── Live Counter ─── */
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

/* ─── Progress Bar ─── */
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

            <div className="w-full bg-[#1a1a1a] rounded-full h-3.5 overflow-visible relative">
                <motion.div
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="h-3.5 rounded-full relative bar-shine overflow-hidden"
                    style={{ background: "linear-gradient(90deg,#b45309,#facc15,#fef08a)" }}
                >
                    <motion.div
                        aria-hidden="true"
                        animate={{ left: ["-30%", "130%"] }}
                        transition={{ repeat: Infinity, duration: 2.2, ease: "linear", repeatDelay: 1 }}
                        className="absolute top-0 bottom-0 w-1/4 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
                    />
                </motion.div>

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

                {[25, 50, 75].map((m) => (
                    <div
                        key={m}
                        aria-hidden="true"
                        className="absolute top-1/2 -translate-y-1/2 w-0.5 h-5 bg-[#2a2a2a]"
                        style={{ left: `${m}%` }}
                    />
                ))}
            </div>

            <div className="flex justify-between mt-3 text-[10px] text-gray-600 font-medium">
                {["500 XP", "1000 XP", "1500 XP", "2000 XP ✦"].map((l) => (
                    <span key={l}>{l}</span>
                ))}
            </div>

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

/* ─── Game Card ─── */
const GAMES = Object.freeze([
    { name: "Mini Racing", desc: "Race against real players in real-time", reward: "+150 XP / race", players: 284, emoji: "🏎️" },
    { name: "Car Customizer", desc: "Design your dream build and show it off", reward: "+80 XP / build", players: 97, emoji: "🎨" },
    { name: "Spin & Win", desc: "Daily spins for coins and exclusive drops", reward: "+50 XP / day", players: 512, emoji: "🎰" },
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

/* ─── Main Section ─── */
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

            <div className="grid grid-cols-3 gap-6 mb-14 max-w-2xl mx-auto">
                <StatBox end={893} suffix="+" label="Players Online" icon={Users} />
                <StatBox end={12400} suffix="+" label="Club Members" icon={Trophy} />
                <StatBox end={500} suffix="K" label="XP Earned Today" icon={TrendingUp} />
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-14">
                {GAMES.map((game, i) => <GameCard key={game.name} game={game} i={i} />)}
            </div>

            <ProgressBar />
        </motion.div>
    </section>
);

export default PlayAndWin;
