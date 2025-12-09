'use client';

import ReviewCard from "@/components/reviews/ReviewCard";
import AdBanner from "@/components/shared/AdBanner";
import { Star, ThumbsUp } from 'lucide-react';

// Mock Data
const reviews = [
    { id: 1, movie: 'Pushpa 2: The Rule', user: 'Anjali S.', rating: 9, title: 'Absolute Fire!', content: 'Allu Arjun has outdone himself. The swag, the attitude, everything is top notch. A must watch for every masala movie lover.', date: '2 days ago' },
    { id: 2, movie: 'Stree 2', user: 'Rahul K.', rating: 8, title: 'Hilarious and Scary', content: 'The perfect blend of horror and comedy continues. Shraddha is mysterious as ever and Rajkummar Rao\'s comic timing is spot on.', date: '5 days ago' },
    { id: 3, movie: 'Kalki 2898 AD', user: 'Vikram R.', rating: 10, title: 'Visual Spectacle', content: 'Indian cinema has truly arrived on the global stage. The VFX are comparable to Hollywood blockbusters. Prabhas and Amitabh Bachchan are legendary.', date: '1 week ago' },
    { id: 4, movie: 'Devara', user: 'Sneha P.', rating: 7, title: 'Good action, weak story', content: 'NTR Jr acts well but the story feels repetitive. The underwater sequences are the highlight though.', date: '3 days ago' },
    { id: 5, movie: 'War 2', user: 'Kabir', rating: 9, title: 'Hrithik vs NTR is explosive', content: 'Just saw the early screening. This is going to break all records. The face-off scenes are mind blowing.', date: 'Just now' },
];

export default function ReviewsPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            <div className="flex flex-col md:flex-row justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Movie Reviews</h1>
                    <p className="text-gray-400 text-sm">See what critics and fans are saying</p>
                </div>

                <button className="mt-4 md:mt-0 px-6 py-2 bg-primary text-black font-bold rounded-lg hover:bg-yellow-400 transition-colors flex items-center gap-2">
                    <Star size={18} /> Write a Review
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {reviews.map((review) => (
                            <ReviewCard key={review.id} review={review} />
                        ))}
                    </div>

                    <div className="flex justify-center mt-12">
                        <button className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-full font-bold transition-colors border border-white/10">
                            Load More Reviews
                        </button>
                    </div>

                    <AdBanner format="leaderboard" className="mt-12" />
                </div>

                <div className="space-y-8">
                    <div className="glass-card p-6 rounded-xl">
                        <h3 className="font-bold text-white mb-4">Top Rated (This Month)</h3>
                        <div className="space-y-4">
                            {[
                                { title: 'Kalki 2898 AD', score: '98%', type: 'critic' },
                                { title: 'Stree 2', score: '92%', type: 'audience' },
                                { title: 'Pushpa 2', score: '90%', type: 'audience' },
                            ].map((movie, i) => (
                                <div key={i} className="flex justify-between items-center border-b border-white/5 pb-2 last:border-0 last:pb-0">
                                    <span className="font-medium text-gray-300">{movie.title}</span>
                                    <div className="flex items-center gap-1 text-green-400 font-bold">
                                        <ThumbsUp size={14} /> {movie.score}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <AdBanner format="rectangle" />
                </div>
            </div>
        </div>
    );
}
