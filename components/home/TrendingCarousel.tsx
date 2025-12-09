'use client';

// Mock Data
const trending = [
    { id: '1', title: 'Pushpa 2', image: 'bg-red-900', rank: 1 },
    { id: '2', title: 'Devara', image: 'bg-blue-900', rank: 2 },
    { id: '3', title: 'Game Changer', image: 'bg-green-900', rank: 3 },
    { id: '4', title: 'War 2', image: 'bg-yellow-900', rank: 4 },
    { id: '5', title: 'Kantara 2', image: 'bg-purple-900', rank: 5 },
];

export default function TrendingCarousel() {
    return (
        <section className="py-8">
            <div className="flex items-center justify-between mb-6 px-4">
                <h2 className="text-2xl font-bold text-white">Trending Worldwide</h2>
                <button className="text-primary text-sm hover:underline">View Top 50</button>
            </div>

            {/* Horizontal Scroll Container */}
            <div className="flex gap-4 overflow-x-auto pb-6 px-4 snap-x hide-scrollbar">
                {trending.map((movie) => (
                    <div key={movie.id} className="snap-start flex-shrink-0 w-[200px] h-[300px] relative rounded-xl overflow-hidden group cursor-pointer border border-white/5">
                        {/* Placeholder Image replacement */}
                        <div className={`absolute inset-0 ${movie.image} opacity-60 group-hover:opacity-80 transition-opacity`}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

                        <div className="absolute bottom-0 left-0 right-0 p-4">
                            <div className="text-6xl font-black text-white/10 absolute -top-12 -left-2 z-0 font-outline-2">
                                {movie.rank}
                            </div>
                            <h3 className="text-xl font-bold text-white relative z-10 leading-tight group-hover:text-primary transition-colors">{movie.title}</h3>
                            <p className="text-xs text-gray-300 relative z-10 mt-1">Trending 🔥</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
