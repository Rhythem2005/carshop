import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Bell, Flame } from "lucide-react";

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

/* ─── Countdown ─── */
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

/* ─── Main Component ─── */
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

                {[0, 0.9, 1.8].map((d, i) => (
                    <div
                        key={i}
                        aria-hidden="true"
                        className="absolute top-10 left-10 w-4 h-4 rounded-full border-2 border-yellow-400/40 pointer-events-none"
                        style={{ animation: `rippleOut 2.6s ease-out ${d}s infinite` }}
                    />
                ))}

                <div className="relative grid md:grid-cols-2 gap-14 items-center">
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

                    <div className="flex flex-col gap-6">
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

                        <div className="bg-[#0d0d0d] rounded-2xl border border-[#1f1f1f] p-5 flex items-center gap-4">
                            <div className="flex -space-x-2">
                                {Array.from({ length: 6 }).map((_, i) => (
                                    <motion.div
                                        key={i}
                                        animate={{ y: [0, -4, 0] }}
                                        transition={{ repeat: Infinity, duration: 2.2, delay: i * 0.22 }}
                                        className="w-7 h-7 rounded-full border-2 border-[#0d0d0d]"
                                        style={{ background: `hsl(${40 + i * 8},70%,${30 + i * 5}%)` }}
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

export default LimitedDrop;
