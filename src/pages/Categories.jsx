import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FeaturedCategories from "../components/FeaturedCategories";
import { motion } from "framer-motion";

export default function Categories() {
    return (
        <div className="bg-[#0b0b0d] text-white min-h-screen flex flex-col">
            <Navbar />

            <main className="grow pt-32 pb-24">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-6"
                >
                    <span className="inline-block px-4 py-1.5 rounded-full border border-yellow-400/40 text-yellow-400 text-xs font-semibold tracking-widest uppercase mb-4">
                        Our Collections
                    </span>
                    <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter">
                        Browse By <span className="text-yellow-400">Category</span>
                    </h1>
                </motion.div>

                {/* Reusing the FeaturedCategories component here */}
                <FeaturedCategories />
            </main>

            <Footer />
        </div>
    );
}
