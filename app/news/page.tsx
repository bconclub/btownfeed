'use client';

import { useState } from 'react';
import AdBanner from "@/components/shared/AdBanner";
import Link from 'next/link';

// Mock Data
const newsItems = [
    { id: 1, title: '"Pushpa 2" storm takes over North America, pre-sales cross $1M', category: 'Box Office', time: '1 hour ago', image: 'bg-red-800' },
    { id: 2, title: 'Exclusive: SRK to announce his next with Rajkumar Hirani on birthday?', category: 'Gossip', time: '3 hours ago', image: 'bg-blue-800' },
    { id: 3, title: 'Kareena Kapoor Khan on "The Buckingham Murders": "It was my toughest role yet"', category: 'Interviews', time: '5 hours ago', image: 'bg-green-800' },
    { id: 4, title: 'Ranbir Kapoor transforms into Lord Ram: Leaked set photos go viral', category: 'Viral', time: '7 hours ago', image: 'bg-yellow-800' },
    { id: 5, title: 'Salman Khan to kickstart "Sikandar" shoot next month', category: 'Production', time: '8 hours ago', image: 'bg-purple-800' },
    { id: 6, title: 'Box Office: Stree 2 beats Jawan (Hindi) lifetime collection', category: 'Box Office', time: '12 hours ago', image: 'bg-teal-800' },
];

export default function NewsPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Latest News</h1>
                    <p className="text-gray-400 text-sm">Gossip, interviews, and exclusive scoops from B-Town</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Main Feed */}
                <div className="lg:col-span-3 space-y-6">
                    {newsItems.map((item) => (
                        <Link href={`/news/${item.id}`} key={item.id} className="block group">
                            <div className="glass-card p-4 rounded-xl flex flex-col md:flex-row gap-6 hover:bg-white/5 transition-colors">
                                <div className={`w-full md:w-64 h-40 ${item.image} rounded-lg flex-shrink-0 relative overflow-hidden`}>
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                                </div>
                                <div className="flex-1 py-2">
                                    <span className="inline-block px-2 py-1 bg-white/10 rounded text-xs text-primary font-bold uppercase mb-3">{item.category}</span>
                                    <h2 className="text-xl font-bold text-white mb-3 leading-snug group-hover:text-primary transition-colors">
                                        {item.title}
                                    </h2>
                                    <p className="text-gray-400 text-sm line-clamp-2 mb-3">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                                    <div className="flex items-center text-xs text-gray-500">
                                        <span>Pinkvilla</span>
                                        <span className="mx-2">•</span>
                                        <span>{item.time}</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}

                    <div className="flex justify-center mt-8">
                        <button className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-full font-bold transition-colors border border-white/10">
                            Load More News
                        </button>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-8">
                    <AdBanner format="rectangle" />

                    <div className="glass-card p-6 rounded-xl sticky top-24">
                        <h3 className="font-bold text-white mb-4">Trending Topics</h3>
                        <div className="flex flex-wrap gap-2">
                            {['Pushpa2', 'SRK', 'BoxOffice', 'Viral', 'Weddings', 'AirportLook'].map(tag => (
                                <span key={tag} className="px-3 py-1 bg-white/5 hover:bg-primary hover:text-black rounded-full text-xs cursor-pointer transition-colors border border-white/10">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
