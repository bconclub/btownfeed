'use client';

import { Star } from 'lucide-react';

export default function ReviewCard({ review }: { review: any }) {
    return (
        <div className="glass-card p-6 rounded-xl relative hover:bg-white/5 transition-colors">
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-lg">
                        {review.user[0]}
                    </div>
                    <div>
                        <h4 className="font-bold text-white text-sm">{review.user}</h4>
                        <p className="text-xs text-gray-500">{review.date}</p>
                    </div>
                </div>
                <div className="flex bg-white/10 px-2 py-1 rounded text-primary font-bold text-sm items-center gap-1">
                    <Star size={12} fill="currentColor" /> {review.rating}/10
                </div>
            </div>

            <h3 className="font-bold text-white mb-2">"{review.title}"</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {review.content}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <span className="text-xs text-gray-500 block">Movie: <span className="text-primary">{review.movie}</span></span>
                <button className="text-xs text-white hover:text-primary transition-colors">Read Full Review</button>
            </div>
        </div>
    );
}
