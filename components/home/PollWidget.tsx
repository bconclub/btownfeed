'use client';

import { useState } from 'react';

export default function PollWidget() {
    const [voted, setVoted] = useState<number | null>(null);

    const options = [
        { id: 1, text: 'Pushpa 2: The Rule', votes: 45 },
        { id: 2, text: 'War 2', votes: 25 },
        { id: 3, text: 'Kalki 2898 AD', votes: 30 },
    ];

    const handleVote = (id: number) => {
        setVoted(id);
        // Here you would typically send the vote to Firebase
    };

    return (
        <div className="w-full h-full glass-card p-6 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor" className="text-primary">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
            </div>

            <h3 className="text-xl font-bold text-white mb-2">Fan Poll</h3>
            <p className="text-sm text-gray-400 mb-6">Which upcoming biggie will cross ₹1000cr first?</p>

            <div className="space-y-3">
                {options.map((option) => (
                    <div key={option.id} className="relative">
                        {voted !== null && (
                            <div
                                className="absolute inset-0 bg-primary/20 rounded-lg transition-all duration-1000 ease-out"
                                style={{ width: `${option.votes}%` }}
                            ></div>
                        )}
                        <button
                            disabled={voted !== null}
                            onClick={() => handleVote(option.id)}
                            className={`relative w-full text-left px-4 py-3 rounded-lg border transition-all ${voted === option.id
                                    ? 'border-primary text-primary font-bold'
                                    : 'border-white/10 hover:bg-white/5 text-gray-200'
                                }`}
                        >
                            <div className="flex justify-between items-center z-10 relative">
                                <span>{option.text}</span>
                                {voted !== null && <span className="text-sm">{option.votes}%</span>}
                            </div>
                        </button>
                    </div>
                ))}
            </div>

            <p className="text-xs text-gray-500 mt-4 text-center">15,482 votes so far • Live updates</p>
        </div>
    );
}
