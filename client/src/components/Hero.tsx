/**
 * VIMBA LABS — Hero Section
 * Signal Black: full-bleed black, product image with green glow, asymmetric layout
 * Text: white on dark background
 */
import { Link } from "wouter";
import { ArrowRight, ChevronDown } from "lucide-react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663414106055/Qp6k5A5cY8P4Eshau98PuM/vimba-hero-bg-DsiC2fWMBuGQQptXniivRL.webp";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex items-center">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt="Vimba Labs hero"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      {/* Green accent glow */}
      <div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, oklch(0.5 0.18 142 / 15%) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container">
        <div className="max-w-2xl pt-32 pb-16">
          {/* Label */}
          <div className="flex items-center gap-2 mb-6 animate-fade-up">
            <div className="w-6 h-px bg-[#1a4d2e]" />
            <span
              className="text-xs font-medium tracking-[0.2em] uppercase text-[#1a4d2e]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Premium Supplements
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-5xl md:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6 animate-fade-up delay-100"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Fuel Your
            <br />
            <span className="text-[#1a4d2e]">Strength.</span>
          </h1>

          {/* Subheadline */}
          <p
            className="text-lg md:text-xl text-white/60 leading-relaxed mb-10 max-w-lg animate-fade-up delay-200"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Pure Performance. Zero B.S. Lab-tested supplements built for athletes who demand more from every rep.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up delay-300">
            <Link href="/product/creatine">
              <span className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1a4d2e] text-white font-semibold text-sm tracking-wide rounded-sm hover:bg-[#2d6a42] transition-all duration-200 group"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Shop Creatine
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link href="/product/whey-protein">
              <span className="inline-flex items-center gap-2 px-7 py-3.5 bg-transparent border border-white/25 text-white font-semibold text-sm tracking-wide rounded-sm hover:border-white/60 hover:bg-white/5 transition-all duration-200"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Shop Protein
              </span>
            </Link>
          </div>

          {/* Stats row */}
          <div className="flex gap-8 mt-14 pt-8 border-t border-white/8 animate-fade-up delay-400">
            {[
              { value: "100%", label: "Pure Creatine" },
              { value: "25g", label: "Protein / Serving" },
              { value: "0", label: "Fillers" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-xs text-white/40 tracking-wide mt-0.5"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30 animate-bounce">
        <ChevronDown size={20} />
      </div>
    </section>
  );
}
