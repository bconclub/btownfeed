export default function Sidebar() {
    return (
        <aside className="hidden lg:block w-80 pl-8 sticky top-24 h-fit">
            <div className="space-y-8">
                {/* Ad Placeholder */}
                <div className="w-full aspect-[300/250] bg-white/5 rounded-lg flex items-center justify-center border border-white/10">
                    <span className="text-gray-500 text-sm">Ad Space (300x250)</span>
                </div>

                {/* Trending Tags */}
                <div className="glass-card p-6 rounded-xl">
                    <h3 className="text-lg font-bold mb-4 text-primary">Trending Now</h3>
                    <div className="flex flex-wrap gap-2">
                        {['#Pushpa2', '#SRK', '#BoxOffice', '#Review', '#Viral', '#Pathaan2'].map(tag => (
                            <span key={tag} className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded-full text-xs cursor-pointer transition-colors border border-white/10">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Mini Poll */}
                <div className="glass-card p-6 rounded-xl">
                    <h3 className="text-lg font-bold mb-4">Quick Poll</h3>
                    <p className="text-sm text-gray-300 mb-4">Which movie are you most excited for?</p>
                    <div className="space-y-2">
                        <button className="w-full text-left p-2 rounded bg-white/5 hover:bg-primary/20 text-sm transition-colors">War 2</button>
                        <button className="w-full text-left p-2 rounded bg-white/5 hover:bg-primary/20 text-sm transition-colors">Pushpa 2</button>
                        <button className="w-full text-left p-2 rounded bg-white/5 hover:bg-primary/20 text-sm transition-colors">Kalki 2898 AD</button>
                    </div>
                </div>
            </div>
        </aside>
    );
}
