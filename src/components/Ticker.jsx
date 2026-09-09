const TICKER_ITEMS = Object.freeze([
    "Die-Cast Cars", "RC Racers", "Limited Drops", "LED Kits",
    "Collectibles", "Racing Tracks", "Spin & Win", "Play & Earn",
    "Free Shipping", "Premium Quality",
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

export default Ticker;
