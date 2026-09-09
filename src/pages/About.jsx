import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { Shield, Target, Trophy, Users } from "lucide-react";

export default function About() {
    return (
        <div className="bg-[#0b0b0d] text-white min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow pt-32 pb-24 px-6 max-w-5xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter">
                        About <span className="text-yellow-400">TORQON</span>
                    </h1>
                    <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
                        We are passionate automotive enthusiasts dedicated to bringing you the highest quality RC cars, die-cast models, and limited drops. What started as a small garage hobby has evolved into the premier destination for collectors and racers alike.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="rounded-3xl bg-[#111] p-10 border border-[#1f1f1f]"
                    >
                        <Target size={40} className="text-yellow-400 mb-6" />
                        <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                        <p className="text-gray-400 leading-relaxed">
                            To ignite the passion of car enthusiasts worldwide by providing unparalleled access to meticulously crafted models and high-performance RC vehicles, fostering a community of speed and precision.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="rounded-3xl bg-yellow-400 p-10 text-black border border-yellow-500"
                    >
                        <Trophy size={40} className="mb-6" />
                        <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
                        <p className="text-black/80 font-medium leading-relaxed">
                            To be the globally recognized standard for automotive replicas and racing culture, where every collector and racer finds their perfect machine.
                        </p>
                    </motion.div>
                </div>

                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-10">Why Choose Us?</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                        {[
                            { icon: Shield, title: "Premium Built", desc: "Museum-grade quality and durable components." },
                            { icon: Users, title: "Community First", desc: "Join 12,000+ passionate members in our club." },
                            { icon: Target, title: "Exclusive Drops", desc: "Access to limited edition models you won't find anywhere else." }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="flex flex-col items-center"
                            >
                                <div className="w-16 h-16 rounded-full bg-yellow-400/10 flex items-center justify-center mb-4 border border-yellow-400/20">
                                    <feature.icon className="text-yellow-400" size={24} />
                                </div>
                                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                <p className="text-gray-500 text-sm max-w-xs">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </main>

            <Footer />
        </div>
    );
}
