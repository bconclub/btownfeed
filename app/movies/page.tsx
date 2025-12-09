import MovieCard from "@/components/movies/MovieCard";
import FilterBar from "@/components/movies/FilterBar";
import AdBanner from "@/components/shared/AdBanner";

// Mock Data
const movies = [
    { id: '1', title: 'Pushpa 2: The Rule', year: 2024, language: 'Telugu', rating: 9.2, boxOffice: '₹850cr', posterColor: 'bg-red-900' },
    { id: '2', title: 'War 2', year: 2025, language: 'Hindi', rating: 8.5, boxOffice: '₹420cr', posterColor: 'bg-blue-900' },
    { id: '3', title: 'Kalki 2898 AD', year: 2024, language: 'Telugu', rating: 8.8, boxOffice: '₹980cr', posterColor: 'bg-yellow-900' },
    { id: '4', title: 'Singham Again', year: 2024, language: 'Hindi', rating: 7.2, boxOffice: '₹350cr', posterColor: 'bg-green-900' },
    { id: '5', title: 'Stree 2', year: 2024, language: 'Hindi', rating: 8.9, boxOffice: '₹600cr', posterColor: 'bg-purple-900' },
    { id: '6', title: 'Devara', year: 2024, language: 'Telugu', rating: 7.5, boxOffice: '₹280cr', posterColor: 'bg-orange-900' },
    { id: '7', title: 'Kantara 2', year: 2025, language: 'Kannada', rating: 9.0, boxOffice: 'TBA', posterColor: 'bg-indigo-900' },
    { id: '8', title: 'Toxic', year: 2025, language: 'Kannada', rating: 8.1, boxOffice: 'TBA', posterColor: 'bg-zinc-800' },
];

export default function MoviesPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            <div className="flex flex-col md:flex-row justify-between items-end mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Movies</h1>
                    <p className="text-gray-400 text-sm">Browse the latest blockbusters and upcoming releases</p>
                </div>
                <div className="mt-4 md:mt-0 text-sm text-gray-400">
                    Showing {movies.length} results
                </div>
            </div>

            <FilterBar />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>

            <div className="mt-12 flex justify-center">
                <button className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-full font-bold transition-colors border border-white/10">
                    Load More
                </button>
            </div>

            <AdBanner format="leaderboard" className="mt-16" />
        </div>
    );
}
