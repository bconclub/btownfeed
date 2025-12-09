export default function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <h2 className="text-2xl font-bold mb-4">
                            <span className="text-primary">Btown</span><span className="text-white">Feed</span>
                        </h2>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            The ultimate destination for Bollywood box office numbers, reviews, news, and viral content. No login required, just pure entertainment.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Content</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="/movies" className="hover:text-primary transition-colors">Movies</a></li>
                            <li><a href="/box-office" className="hover:text-primary transition-colors">Box Office</a></li>
                            <li><a href="/news" className="hover:text-primary transition-colors">News</a></li>
                            <li><a href="/reviews" className="hover:text-primary transition-colors">Reviews</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Legal</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Social</h3>
                        <div className="flex space-x-4">
                            {/* Social icons placeholders */}
                            <div className="w-8 h-8 rounded-full bg-white/10 hover:bg-primary hover:text-black flex items-center justify-center transition-colors cursor-pointer">X</div>
                            <div className="w-8 h-8 rounded-full bg-white/10 hover:bg-primary hover:text-black flex items-center justify-center transition-colors cursor-pointer">In</div>
                            <div className="w-8 h-8 rounded-full bg-white/10 hover:bg-primary hover:text-black flex items-center justify-center transition-colors cursor-pointer">Fb</div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-xs">
                        © {new Date().getFullYear()} Btown Feed. All rights reserved. Data aggregated from public sources.
                    </p>
                    <div className="text-gray-600 text-xs text-center md:text-right">
                        Built for Bollywood Lovers.
                    </div>
                </div>
            </div>
        </footer>
    );
}
