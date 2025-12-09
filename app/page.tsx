import HeroMarquee from "@/components/home/HeroMarquee";
import TrendingCarousel from "@/components/home/TrendingCarousel";
import LatestReleases from "@/components/home/LatestReleases";
import PollWidget from "@/components/home/PollWidget";
import Sidebar from "@/components/layout/Sidebar";
import AdBanner from "@/components/shared/AdBanner";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroMarquee />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">

        <AdBanner format="leaderboard" className="hidden md:flex" />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-6">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            <TrendingCarousel />

            <AdBanner format="horizontal" className="md:hidden" />

            <LatestReleases />

            {/* News Snippet Section */}
            <section className="py-8">
              <div className="flex items-center justify-between mb-6 px-4">
                <h2 className="text-2xl font-bold text-white">Latest Buzz</h2>
                <Link href="/news" className="text-primary text-sm hover:underline flex items-center">
                  Read All <ChevronRight size={16} />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex gap-4 p-4 glass-card rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
                    <div className="w-24 h-24 bg-white/10 rounded-md flex-shrink-0 relative overflow-hidden">
                      {/* Placeholder for News Image */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-500/20 group-hover:scale-110 transition-transform duration-500"></div>
                    </div>
                    <div className="flex-1">
                      <span className="text-xs text-primary font-bold uppercase">Gossip</span>
                      <h3 className="text-sm font-bold text-white mt-1 leading-snug group-hover:text-primary transition-colors">
                        Exclusive: Super Star to sign huge 3-movie deal with top production house?
                      </h3>
                      <p className="text-xs text-gray-500 mt-2">2 hours ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <PollWidget />
            <AdBanner format="rectangle" />
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
