import AdBanner from "@/components/shared/AdBanner";
import { Star, Play, Calendar, DollarSign, Clock } from 'lucide-react';
import Link from "next/link";

export default function MovieDetailPage({ params }: { params: { slug: string } }) {
    // Mock Data based on slug (In real app, fetch from API)
    const movie = {
        title: 'Pushpa 2: The Rule',
        posterColor: 'bg-red-900',
        backdropColor: 'bg-red-950',
        rating: 9.2,
        releaseDate: '15 Aug 2024',
        runtime: '2h 45m',
        language: 'Telugu, Hindi',
        budget: '₹500cr',
        boxOffice: '₹850cr',
        synopsis: 'Pushpa Raj scales new heights of power and influence, but new enemies and old rivalries threaten his rule. The stakes are higher, the action is louder, and the swag is unmatched.',
        cast: [
            { name: 'Allu Arjun', role: 'Pushpa Raj' },
            { name: 'Rashmika Mandanna', role: 'Srivalli' },
            { name: 'Fahadh Faasil', role: 'Bhanwar Singh Shekhawat' },
        ]
    };

    return (
        <div className="min-h-screen pb-20">
            {/* Hero Section */}
            <div className={`relative h-[50vh] md:h-[70vh] w-full ${movie.backdropColor} overflow-hidden`}>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] to-transparent"></div>

                <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 flex flex-col md:flex-row items-end gap-8">
                    {/* Poster */}
                    <div className={`w-40 md:w-64 aspect-[2/3] ${movie.posterColor} rounded-xl shadow-2xl shadow-black/50 border border-white/10 hidden md:block relative z-10`}>
                        {/* Poster Image Here */}
                    </div>

                    <div className="flex-1 mb-4">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="bg-primary text-black px-2 py-1 rounded text-xs font-bold uppercase">Now Showing</span>
                            <span className="text-gray-300 text-sm border border-white/20 px-2 py-1 rounded">Action / Thriller</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">{movie.title}</h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 mb-6">
                            <span className="flex items-center gap-1"><Star className="text-primary" size={16} fill="currentColor" /> {movie.rating}/10</span>
                            <span className="flex items-center gap-1"><Clock size={16} /> {movie.runtime}</span>
                            <span className="flex items-center gap-1"><Calendar size={16} /> {movie.releaseDate}</span>
                        </div>

                        <div className="flex gap-4">
                            <button className="bg-primary text-black px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                                <Play size={20} fill="currentColor" /> Watch Trailer
                            </button>
                            <button className="bg-white/10 text-white px-8 py-3 rounded-full font-bold border border-white/10 hover:bg-white/20 transition-colors">
                                Rate Movie
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Column: Details */}
                <div className="lg:col-span-2 space-y-12">
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Synopsis</h2>
                        <p className="text-gray-300 leading-relaxed text-lg">
                            {movie.synopsis}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Top Cast</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {movie.cast.map(actor => (
                                <div key={actor.name} className="text-center group cursor-pointer">
                                    <div className="w-24 h-24 mx-auto rounded-full bg-white/10 mb-2 overflow-hidden border-2 border-transparent group-hover:border-primary transition-colors"></div>
                                    <h3 className="font-bold text-white text-sm group-hover:text-primary transition-colors">{actor.name}</h3>
                                    <p className="text-xs text-gray-500">{actor.role}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Box Office Breakdown</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="glass-card p-6 rounded-xl">
                                <h3 className="text-gray-400 text-sm mb-1 uppercase">Total Gross</h3>
                                <div className="text-4xl font-bold text-primary">{movie.boxOffice}</div>
                                <div className="text-green-400 text-sm mt-2 font-bold">Blockbuster</div>
                            </div>
                            <div className="glass-card p-6 rounded-xl">
                                <h3 className="text-gray-400 text-sm mb-1 uppercase">Budget</h3>
                                <div className="text-2xl font-bold text-white">{movie.budget}</div>
                                <div className="text-gray-500 text-sm mt-2">Recovery: <span className="text-green-400">170%</span></div>
                            </div>
                        </div>
                        {/* Chart Placeholder */}
                        <div className="h-64 bg-white/5 rounded-xl mt-6 border border-white/5 flex items-center justify-center text-gray-500">
                            [ Daily Earnings Chart ]
                        </div>
                    </section>
                </div>

                {/* Right Column: Sidebar */}
                <div className="space-y-8">
                    <AdBanner format="rectangle" />

                    <div className="glass-card p-6 rounded-xl">
                        <h3 className="font-bold text-white mb-4">Information</h3>
                        <div className="space-y-4 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Status</span>
                                <span className="text-white">Released</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Language</span>
                                <span className="text-white">{movie.language}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Certification</span>
                                <span className="text-white">U/A</span>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-xl">
                        <h3 className="font-bold text-white mb-4">Reviews</h3>
                        <div className="space-y-4">
                            <div className="bg-white/5 p-4 rounded-lg">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-xs text-gray-400">Times of India</span>
                                    <span className="text-yellow-400 font-bold text-xs">4.5/5</span>
                                </div>
                                <p className="text-xs text-gray-300 italic">"A cinematic masterpiece that redefines mass entertainment."</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded-lg">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-xs text-gray-400">Pinkvilla</span>
                                    <span className="text-yellow-400 font-bold text-xs">4/5</span>
                                </div>
                                <p className="text-xs text-gray-300 italic">"Allu Arjun is unstoppable."</p>
                            </div>
                        </div>
                        <Link href="/reviews" className="block text-center text-primary text-sm mt-4 hover:underline">Read all reviews</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
