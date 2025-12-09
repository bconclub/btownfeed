'use client';

import { useState } from 'react';
import { Filter, Star, Calendar, ChevronDown } from 'lucide-react';

export default function FilterBar() {
    const [activeGenre, setActiveGenre] = useState('All');

    const genres = ['All', 'Action', 'Romance', 'Drama', 'Comedy', 'Thriller', 'Horror'];
    const languages = ['Hindi', 'Telugu', 'Tamil', 'Malayalam', 'Kannada'];

    return (
        <div className="w-full space-y-4 mb-8">
            {/* Top Row: Search & Major Filters */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">

                <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto hide-scrollbar">
                    {genres.map(genre => (
                        <button
                            key={genre}
                            onClick={() => setActiveGenre(genre)}
                            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeGenre === genre
                                    ? 'bg-primary text-black'
                                    : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10'
                                }`}
                        >
                            {genre}
                        </button>
                    ))}
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors">
                        <Filter size={16} /> Filters
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors">
                        Year: 2024 <ChevronDown size={14} />
                    </button>
                </div>
            </div>
        </div>
    );
}
