'use client';

import { TrendingUp, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import Link from 'next/link';

// Mock Data
const topMovies = [
    { id: '1', title: 'Pushpa 2: The Rule', gross: '₹850cr', trend: 'up' },
    { id: '2', title: 'War 2', gross: '₹420cr', trend: 'up' },
    { id: '3', title: 'Kalki 2898 AD', gross: '₹980cr', trend: 'stable' },
    { id: '4', title: 'Singham Again', gross: '₹350cr', trend: 'down' },
    { id: '5', title: 'Metro In Dino', gross: '₹85cr', trend: 'up' },
];

export default function HeroMarquee() {
    return (
        <div className="w-full bg-black/40 border-b border-white/10 overflow-hidden relative z-40 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center">
                <div className="flex items-center gap-2 mr-6 text-primary whitespace-nowrap">
                    <TrendingUp size={16} />
                    <span className="font-bold text-sm tracking-wide">BOX OFFICE LIVE</span>
                </div>

                <div className="flex-1 overflow-hidden relative group cursor-default">
                    {/* Marquee Effect using CSS animation or simpler implementation for now */}
                    <div className="flex space-x-8 animate-marquee whitespace-nowrap">
                        {[...topMovies, ...topMovies].map((movie, index) => (
                            <Link href={`/movies/${movie.id}`} key={`${movie.id}-${index}`} className="flex items-center gap-2 hover:bg-white/5 px-2 py-1 rounded transition-colors">
                                <span className="text-gray-300 font-medium text-sm">#{index % 5 + 1} {movie.title}</span>
                                <span className="text-white font-bold text-sm">{movie.gross}</span>
                                {movie.trend === 'up' && <ArrowUp size={12} className="text-green-500" />}
                                {movie.trend === 'down' && <ArrowDown size={12} className="text-red-500" />}
                                {movie.trend === 'stable' && <Minus size={12} className="text-gray-500" />}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
