'use client';

import { useState } from 'react';
import AdBanner from "@/components/shared/AdBanner";
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

const boxOfficeData = [
    { rank: 1, title: 'Kalki 2898 AD', day: 45, daily: '₹1.2cr', total: '₹1041cr', budget: '₹600cr', roi: '173%', trend: 'stable' },
    { rank: 2, title: 'Pushpa 2: The Rule', day: 4, daily: '₹45.5cr', total: '₹850cr', budget: '₹500cr', roi: '170%', trend: 'up' },
    { rank: 3, title: 'Stree 2', day: 25, daily: '₹5.2cr', total: '₹750cr', budget: '₹50cr', roi: '1400%', trend: 'down' },
    { rank: 4, title: 'War 2', day: 10, daily: '₹12.5cr', total: '₹420cr', budget: '₹300cr', roi: '40%', trend: 'up' },
    { rank: 5, title: 'Singham Again', day: 18, daily: '₹3.5cr', total: '₹350cr', budget: '₹250cr', roi: '40%', trend: 'down' },
];

export default function BoxOfficePage() {
    const [activeTab, setActiveTab] = useState('Daily');

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            <h1 className="text-3xl font-bold text-white mb-2">Box Office Tracker</h1>
            <p className="text-gray-400 text-sm mb-8">Live collections tracking for Indian Cinema (Crores ₹)</p>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="glass-card p-6 rounded-xl border border-primary/20 bg-primary/5">
                    <p className="text-sm text-gray-400 uppercase tracking-wider">Top Grosser (2025)</p>
                    <h2 className="text-3xl font-bold text-white mt-1">Kalki 2898 AD</h2>
                    <p className="text-primary text-xl font-bold mt-1">₹1041cr</p>
                </div>
                <div className="glass-card p-6 rounded-xl">
                    <p className="text-sm text-gray-400 uppercase tracking-wider">Total Industry Gross (YTD)</p>
                    <h2 className="text-3xl font-bold text-white mt-1">₹8,450cr</h2>
                    <p className="text-green-400 text-sm mt-1 flex items-center gap-1"><ArrowUp size={14} /> +12% vs last year</p>
                </div>
                <div className="glass-card p-6 rounded-xl">
                    <p className="text-sm text-gray-400 uppercase tracking-wider">Highest Opening (2025)</p>
                    <h2 className="text-3xl font-bold text-white mt-1">Pushpa 2</h2>
                    <p className="text-primary text-xl font-bold mt-1">₹145cr <span className="text-xs text-gray-500 font-normal">(Day 1)</span></p>
                </div>
            </div>

            <div className="flex gap-4 mb-6 border-b border-white/10 pb-4 overflow-x-auto">
                {['Daily', 'Weekend', 'Weekly', 'All Time'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === tab ? 'bg-primary text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Table */}
            <div className="glass-card rounded-xl overflow-hidden overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider border-b border-white/10">
                            <th className="p-4">Rank</th>
                            <th className="p-4">Movie</th>
                            <th className="p-4">Day</th>
                            <th className="p-4">Daily Gross</th>
                            <th className="p-4">Total Gross</th>
                            <th className="p-4">Budget</th>
                            <th className="p-4">ROI</th>
                            <th className="p-4">Trend</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-gray-300 divide-y divide-white/5">
                        {boxOfficeData.map((item) => (
                            <tr key={item.title} className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-mono text-gray-500">#{item.rank}</td>
                                <td className="p-4 font-bold text-white">{item.title}</td>
                                <td className="p-4">Day {item.day}</td>
                                <td className="p-4 text-white">{item.daily}</td>
                                <td className="p-4 font-bold text-primary">{item.total}</td>
                                <td className="p-4">{item.budget}</td>
                                <td className={`p-4 font-bold ${parseInt(item.roi) > 100 ? 'text-green-400' : 'text-yellow-400'}`}>
                                    {item.roi}
                                </td>
                                <td className="p-4">
                                    {item.trend === 'up' && <ArrowUp size={16} className="text-green-500" />}
                                    {item.trend === 'down' && <ArrowDown size={16} className="text-red-500" />}
                                    {item.trend === 'stable' && <Minus size={16} className="text-gray-500" />}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <AdBanner format="leaderboard" className="mt-8" />
        </div>
    );
}
