/**
 * VIMBA LABS — Creator Section ("Built by Vimba")
 * Signal Black: split layout, athlete image, TikTok placeholder
 * Dark background, green accents
 */
import { Play, TrendingUp, Users, Heart } from "lucide-react";

const ATHLETE_IMG = "https://www.dropbox.com/scl/fi/xn09nx248epks5e5qyv1o/582436038_17988462437909485_4057886954000856497_n.jpg?rlkey=3ainls12yjvk6m7ntofpys9n0&raw=1";

const tiktokPlaceholders = [
  { views: "2.4M", title: "5g creatine every day for 30 days" },
  { views: "1.8M", title: "Why most protein powders are lying to you" },
  { views: "3.1M", title: "The only supplements you actually need" },
];

export default function CreatorSection() {
  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="container">
        {/* Section header */}
        <div className="flex items-center gap-2 mb-14">
          <div className="w-6 h-px bg-[#1a4d2e]" />
          <span
            className="text-xs font-medium tracking-[0.2em] uppercase text-[#1a4d2e]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            The Creator
          </span>
        </div>

        {/* Main split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Left: text content */}
          <div>
            <h2
              className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Built by
              <br />
              <span className="text-[#1a4d2e]">Vimba.</span>
            </h2>

            <p
              className="text-white/60 text-lg leading-relaxed mb-8"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              A fitness creator focused on real strength, real discipline, and no-nonsense training. No hype. No shortcuts. Just the work.
            </p>

            <p
              className="text-white/40 text-sm leading-relaxed mb-10"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Vimba Labs was built because the supplement industry is full of overpriced products with underdosed formulas. This brand exists to fix that — one transparent label at a time.
            </p>

            {/* Creator stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Users, value: "+90K", label: "Followers" },
                { icon: Heart, value: "+3M", label: "Total Likes" },
                { icon: TrendingUp, value: "4.2%", label: "Avg. Engagement" },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="bg-[oklch(0.11_0.002_264)] hairline-border p-4 rounded-sm">
                    <Icon size={14} className="text-[#1a4d2e] mb-2" />
                    <div
                      className="text-xl font-bold text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="text-xs text-white/40 mt-0.5"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: athlete image */}
          <div className="relative">
            <div className="relative rounded-sm overflow-hidden hairline-border">
              <img
                src={ATHLETE_IMG}
                alt="Vimba — fitness creator"
                className="w-full h-[480px] object-cover"
              />
              {/* Green glow overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "linear-gradient(to top, oklch(0 0 0 / 60%) 0%, transparent 50%)",
                }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 p-6"
              >
                <p
                  className="text-white font-bold text-lg"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  @vimba
                </p>
                <p
                  className="text-white/50 text-sm"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Fitness Creator
                </p>
              </div>
            </div>

            {/* Green glow behind image */}
            <div
              className="absolute -bottom-8 -right-8 w-64 h-64 rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, oklch(0.4 0.15 142 / 12%) 0%, transparent 70%)",
              }}
            />
          </div>
        </div>

        {/* TikTok video placeholders */}
        <div>
          <h3
            className="text-sm font-semibold text-white/40 tracking-widest uppercase mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Latest Content
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tiktokPlaceholders.map((video, i) => (
              <div
                key={i}
                className="group relative bg-[oklch(0.11_0.002_264)] hairline-border rounded-sm overflow-hidden cursor-pointer hover:border-[#1a4d2e/40] transition-all duration-300"
              >
                {/* Video thumbnail placeholder */}
                <div className="relative h-48 bg-[oklch(0.08_0_0)] flex items-center justify-center">
                  {/* TikTok-style aspect ratio indicator */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-[#1a4d2e/20] group-hover:border-[#1a4d2e/40] transition-all duration-300"
                    >
                      <Play size={18} className="text-white/60 group-hover:text-[#1a4d2e] ml-0.5 transition-colors" />
                    </div>
                  </div>

                  {/* TikTok logo placeholder */}
                  <div className="absolute top-3 right-3">
                    <div className="w-6 h-6 rounded-sm bg-white/10 flex items-center justify-center">
                      <span className="text-white/40 text-[10px] font-bold">TT</span>
                    </div>
                  </div>

                  {/* Views badge */}
                  <div className="absolute bottom-3 left-3">
                    <span
                      className="text-xs font-semibold text-white/60"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {video.views} views
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <p
                    className="text-sm text-white/70 leading-snug"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {video.title}
                  </p>
                  <p
                    className="text-xs text-[#1a4d2e] mt-2"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    @vimba · TikTok
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p
            className="text-center text-xs text-white/25 mt-6"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            TikTok video embeds will appear here when connected
          </p>
        </div>
      </div>
    </section>
  );
}
