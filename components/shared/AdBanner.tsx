export default function AdBanner({
    format = 'leaderboard',
    className = ''
}: {
    format?: 'leaderboard' | 'rectangle' | 'horizontal';
    className?: string;
}) {
    const sizes = {
        leaderboard: 'w-[728px] h-[90px]',
        rectangle: 'w-[300px] h-[250px]',
        horizontal: 'w-full h-[100px]'
    };

    const sizeClass = sizes[format];

    return (
        <div className={`flex justify-center my-8 ${className}`}>
            <div className={`${sizeClass} bg-white/5 border border-white/10 rounded flex items-center justify-center relative overflow-hidden`}>
                <span className="text-gray-600 text-xs font-mono uppercase tracking-widest z-10">Advertisement</span>
                {/* Placeholder Pattern */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>
            </div>
        </div>
    );
}
