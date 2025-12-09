'use client';

import Link from 'next/link';

// Mock Data
const releases = [
    { id: '1', title: 'Bad Newz', date: 'July 19, 2024', poster: 'bg-pink-800' },
    { id: '2', title: 'Stree 2', date: 'Aug 15, 2024', poster: 'bg-red-950' },
    { id: '3', title: 'Vedaa', date: 'Aug 15, 2024', poster: 'bg-zinc-800' },
    { id: '4', title: 'Khel Khel Mein', date: 'Aug 15, 2024', poster: 'bg-orange-800' },
    { id: '5', title: 'Emergency', date: 'Sept 6, 2024', poster: 'bg-gray-800' },
    { id: '6', title: 'Jigra', date: 'Sept 27, 2024', poster: 'bg-blue-800' },
];

export default function LatestReleases() {
    return (
        <section className="py-8">
            <div className="flex items-center justify-between mb-6 px-4">
                <h2 className="text-2xl font-bold text-white">Latest Releases</h2>
                <Link href="/movies" className="text-primary text-sm hover:underline">View Calendar</Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 px-4">
                {releases.map((movie) => (
                    <Link href={`/movies/${movie.id}`} key={movie.id} className="group">
                        <div className={`aspect-[2/3] rounded-lg overflow-hidden relative mb-3 ${movie.poster}`}>
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                        </div>
                        <h3 className="text-sm font-bold text-white group-hover:text-primary truncate">{movie.title}</h3>
                        <p className="text-xs text-gray-400">{movie.date}</p>
                    </Link>
                ))}
            </div>
        </section>
    );
}
