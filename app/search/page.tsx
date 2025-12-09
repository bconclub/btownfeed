'use client';

import { Search } from 'lucide-react';
import { useState } from 'react';
import MovieCard from "@/components/movies/MovieCard";

export default function SearchPage() {
    const [query, setQuery] = useState('');

    // Mock Results
    const movies = [
        { id: '1', title: 'Pushpa 2: The Rule', year: 2024, language: 'Telugu', rating: 9.2, boxOffice: '₹850cr', posterColor: 'bg-red-900' },
        { id: '2', title: 'War 2', year: 2025, language: 'Hindi', rating: 8.5, boxOffice: '₹420cr', posterColor: 'bg-blue-900' },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full min-h-screen">
            <div className="max-w-3xl mx-auto mb-12">
                <h1 className="text-3xl font-bold text-center text-white mb-8">Search Btown Feed</h1>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search for movies, actors, news..."
                        className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 pl-14 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400" size={24} />
                </div>

                <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <span className="text-sm text-gray-500">Popular:</span>
                    {['Pushpa 2', 'SRK', 'Kalki', 'Box Office'].map(term => (
                        <button key={term} className="text-sm text-primary hover:underline" onClick={() => setQuery(term)}>{term}</button>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-primary pl-4">Results for "{query || '...'}"</h2>

                {/* Type Tabs */}
                <div className="flex gap-4 mb-6 border-b border-white/10 pb-2">
                    <button className="text-white font-bold border-b-2 border-primary pb-2 px-2">All</button>
                    <button className="text-gray-400 hover:text-white pb-2 px-2">Movies</button>
                    <button className="text-gray-400 hover:text-white pb-2 px-2">News</button>
                    <button className="text-gray-400 hover:text-white pb-2 px-2">People</button>
                </div>

                {query ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {movies.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 text-gray-500">
                        Start typing to search...
                    </div>
                )}
            </div>
        </div>
    );
}
