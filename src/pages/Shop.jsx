import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";

const PRODUCTS = [
    { id: 1, name: "Torqon GTR Racer", price: "$120", category: "RC Racers", img: "🏎️" },
    { id: 2, name: "Classic 911 Edition", price: "$85", category: "Die-Cast", img: "🚗" },
    { id: 3, name: "Drift King Pro", price: "$150", category: "RC Racers", img: "🛞" },
    { id: 4, name: "Neon Underglow Kit", price: "$40", category: "LED Kits", img: "💡" },
    { id: 5, name: "Speedster V8", price: "$65", category: "Collectibles", img: "🏎️" },
    { id: 6, name: "Mega Loop Track", price: "$200", category: "Racing Tracks", img: "🛣️" },
    { id: 7, name: "Vintage Muscle", price: "$90", category: "Die-Cast", img: "🚘" },
    { id: 8, name: "Carbon Fiber Wing", price: "$25", category: "Accessories", img: "🏎️" },
];

export default function Shop() {
    return (
        <div className="bg-[#0b0b0d] text-white min-h-screen flex flex-col">
            <Navbar />

            <main className="grow pt-32 pb-24 px-6 max-w-7xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter">
                        The <span className="text-yellow-400">Shop</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Browse our premium collection of RC cars, die-cast models, and exclusive accessories.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 hover:cursor-pointer">
                    {PRODUCTS.map((product, i) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1, duration: 0.4 }}
                            whileHover={{ y: -8 }}
                            className="bg-[#111] border border-[#1f1f1f] rounded-2xl p-6 group hover:border-yellow-400/50 transition-colors"
                        >
                            <div className="text-6xl text-center mb-6 py-8 bg-[#0a0a0a] rounded-xl group-hover:bg-[#151515] transition-colors">{product.img}</div>
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-bold text-lg leading-tight group-hover:text-yellow-400 transition-colors">{product.name}</h3>
                                    <p className="text-xs text-gray-500 mt-1">{product.category}</p>
                                </div>
                                <span className="font-black text-white">{product.price}</span>
                            </div>

                            <button className="w-full mt-4 py-3 rounded-lg bg-yellow-400/10 text-yellow-400 font-bold text-sm flex items-center justify-center gap-2 group-hover:bg-yellow-400 group-hover:text-black transition-colors">
                                <ShoppingCart size={16} /> Add to Cart
                            </button>
                        </motion.div>
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
}
