import { motion } from "framer-motion";
import { useState, useCallback } from "react";
import { Star, Sparkles } from "lucide-react";

const useEmailInput = () => {
    const [value, setValue] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const onChange = useCallback((e) => {
        const raw = e.target.value;
        const sanitised = raw.replace(/[^\w.+@\-]/g, "").slice(0, 254);
        setValue(sanitised);
        setError("");
    }, []);

    const validate = useCallback(() => {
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

export default JoinClub;
