import { motion } from "framer-motion";

const CATEGORIES = Object.freeze([
    { name: "Die-Cast Cars", desc: "1:18 to 1:64 scale precision models", tag: "200+ models", icon: "🚗" },
    { name: "RC Racing Cars", desc: "High-speed radio controlled racers", tag: "50+ racers", icon: "🏎️" },
    { name: "Racing Tracks", desc: "Modular track systems & loop sets", tag: "New arrival", icon: "🛣️" },
    { name: "Collectible Edition", desc: "Museum-grade collector pieces", tag: "Rare finds", icon: "🏆" },
    { name: "LED Light Kits", desc: "Custom lighting for your builds", tag: "Bestseller", icon: "💡" },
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
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none overflow-hidden rounded-3xl">
            <div
                aria-hidden="true"
                className="w-full h-14 bg-gradient-to-b from-yellow-400/8 to-transparent"
                style={{ animation: "scanline 2.2s linear infinite" }}
            />
        </div>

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

export default FeaturedCategories;
