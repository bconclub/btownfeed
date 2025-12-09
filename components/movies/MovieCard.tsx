import Link from 'next/link';
import { Star } from 'lucide-react';

export default function MovieCard({ movie }: { movie: any }) {
    return (
        <Link href={`/movies/${movie.id}`} className="group relative block">
            <div className="aspect-[2/3] rounded-xl overflow-hidden bg-white/5 relative border border-white/5">
                {/* Poster Placeholder */}
                <div className={`absolute inset-0 ${movie.posterColor || 'bg-gray-800'} transition-transform duration-700 group-hover:scale-110`}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>

                {/* Badge */}
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md border border-white/10 px-2 py-1 rounded text-xs font-bold text-primary flex items-center gap-1">
                    <Star size={10} fill="currentColor" /> {movie.rating}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-lg font-bold text-white leading-tight mb-1 group-hover:text-primary transition-colors">{movie.title}</h3>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                        <span>{movie.year}</span>
                        <span>{movie.language}</span>
                    </div>

                    <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-xs font-bold text-green-400">BO: {movie.boxOffice}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
