import { motion } from "framer-motion";
import { Shield, Truck, Star, Package } from "lucide-react";

const BADGES = Object.freeze([
    { icon: Shield, label: "Premium Quality" },
    { icon: Truck, label: "Fast Shipping" },
    { icon: Star, label: "Limited Editions" },
    { icon: Package, label: "500+ Models" },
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

export default FeatureBadges;
