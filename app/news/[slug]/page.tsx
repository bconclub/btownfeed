import AdBanner from "@/components/shared/AdBanner";
import { Clock, Share2, Facebook, Twitter, Link as LinkIcon } from 'lucide-react';
import Image from "next/image";

export default function NewsDetailPage({ params }: { params: { slug: string } }) {
    const article = {
        title: 'Review: "Pushpa 2" storm takes over North America, pre-sales cross $1M',
        category: 'Box Office',
        date: '10 Dec 2024',
        author: 'Pinkvilla Desk',
        image: 'bg-red-800',
        content: `
      <p class="mb-4">The storm has officially arrived! Allu Arjun's highly anticipated sequel, <strong>Pushpa 2: The Rule</strong>, is wreaking havoc at the North American box office even before its release.</p>
      
      <p class="mb-4">According to the latest trade reports, the film has already crossed the massive milestone of $1 Million in pre-sales for the premiere day alone. This is unprecedented for a Telugu film, putting it in the league of global blockbusters like RRR and Kalki 2898 AD.</p>
      
      <h3 class="text-xl font-bold text-white mt-6 mb-3">Breaking Records Left and Right</h3>
      <p class="mb-4">Trade analyst Taran Adarsh tweeted, "The hype is REAL. #Pushpa2 is not just a movie, it's an event. North America numbers are shocking."</p>
      
      <p class="mb-4">With 3 weeks still to go for the release, experts predict the premiere number could touch $3-4 Million, potentially setting a new all-time record for an Indian film in the US market.</p>
    `
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full min-h-screen">

            {/* Breadcrumb / Category */}
            <div className="flex items-center gap-2 mb-4 text-sm">
                <span className="text-primary font-bold uppercase tracking-wider">{article.category}</span>
                <span className="text-gray-500">•</span>
                <span className="text-gray-400">{article.date}</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">{article.title}</h1>

            <div className="flex items-center justify-between border-y border-white/10 py-4 mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10"></div>
                    <div>
                        <p className="text-sm font-bold text-white">By {article.author}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1"><Clock size={12} /> 2 min read</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors"><Share2 size={18} /></button>
                    <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-blue-400 transition-colors"><Twitter size={18} /></button>
                    <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-blue-600 transition-colors"><Facebook size={18} /></button>
                </div>
            </div>

            <div className="w-full aspect-video bg-white/5 rounded-xl mb-8 overflow-hidden relative">
                <div className={`absolute inset-0 ${article.image} opacity-80`}></div>
                <div className="absolute bottom-4 left-4 text-xs text-white/50">Image Credit: Mythri Movie Makers</div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12">
                <article className="prose prose-invert prose-lg max-w-none text-gray-300">
                    <div dangerouslySetInnerHTML={{ __html: article.content }} />

                    <div className="mt-8 p-6 bg-white/5 rounded-xl border-l-4 border-primary">
                        <h4 className="text-white font-bold mb-2">Key Takeaways</h4>
                        <ul className="list-disc list-inside text-sm">
                            <li>Pushpa 2 crosses $1M in NA pre-sales</li>
                            <li>Beats previous records set by RRR in same timeframe</li>
                            <li>Premiere prediction: $3-4 Million</li>
                        </ul>
                    </div>
                </article>

                <aside className="space-y-8">
                    <AdBanner format="rectangle" />
                    <div className="glass-card p-6 rounded-xl">
                        <h3 className="font-bold text-white mb-4">Related News</h3>
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="group cursor-pointer">
                                    <span className="text-xs text-primary block mb-1">Gossip</span>
                                    <h4 className="text-sm font-bold text-white leading-snug group-hover:text-primary transition-colors">
                                        Rashmika Mandanna raises fee for Pushpa 3?
                                    </h4>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>

            <AdBanner format="leaderboard" className="mt-12" />
        </div>
    );
}
