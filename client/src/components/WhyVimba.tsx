/**
 * VIMBA LABS — Why Vimba Labs Section
 * Signal Black: dark zinc background, feature cards with green dot indicators
 * Asymmetric layout with large decorative text
 */
import { FlaskConical, ShieldCheck, Zap, Award } from "lucide-react";

const LAB_TEXTURE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663414106055/Qp6k5A5cY8P4Eshau98PuM/vimba-lab-texture-At3NfXX8Y8MNhcNwPfKvaH.webp";

const features = [
  {
    icon: FlaskConical,
    title: "100% Pure Creatine Monohydrate",
    description:
      "No blends, no proprietary formulas. Just pharmaceutical-grade creatine monohydrate — the most researched performance supplement in existence.",
  },
  {
    icon: ShieldCheck,
    title: "Lab Tested Quality",
    description:
      "Every batch is third-party tested for purity and potency. What's on the label is exactly what's in the tub. No exceptions.",
  },
  {
    icon: Zap,
    title: "No Fillers",
    description:
      "We don't pad our formulas with cheap fillers, artificial dyes, or unnecessary additives. Clean inputs. Clean outputs.",
  },
  {
    icon: Award,
    title: "Athlete Approved",
    description:
      "Built by athletes, for athletes. Every product is tested in real training environments before it ever reaches a customer.",
  },
];

export default function WhyVimba() {
  return (
    <section id="why-vimba" className="relative py-24 bg-[oklch(0.09_0.001_264)] overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-20">
        <img src={LAB_TEXTURE} alt="" className="w-full h-full object-cover" />
      </div>

      {/* Large decorative text */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 text-[12rem] md:text-[18rem] font-black text-white/[0.02] select-none pointer-events-none leading-none"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        PURE
      </div>

      <div className="relative z-10 container">
        {/* Section header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-px bg-[#1a4d2e]" />
            <span
              className="text-xs font-medium tracking-[0.2em] uppercase text-[#1a4d2e]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              The Standard
            </span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-white tracking-tight max-w-md"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Why Vimba Labs
          </h2>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={i}
                className="group bg-[oklch(0.09_0.001_264)] p-8 hover:bg-[oklch(0.11_0.002_264)] transition-colors duration-300"
              >
                <div className="flex items-start gap-5">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-sm bg-[#1a4d2e]/10 border border-[#1a4d2e]/20 flex items-center justify-center group-hover:bg-[#1a4d2e]/20 transition-colors duration-300">
                    <Icon size={18} className="text-[#1a4d2e]" />
                  </div>

                  <div>
                    <h3
                      className="text-base font-semibold text-white mb-2"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="text-sm text-white/50 leading-relaxed"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom stat bar */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/6">
          {[
            { value: "5g", label: "Creatine per serving" },
            { value: "25g", label: "Protein per serving" },
            { value: "3rd", label: "Party tested" },
            { value: "0", label: "Artificial additives" },
          ].map((stat) => (
            <div key={stat.label} className="bg-[oklch(0.09_0.001_264)] p-6 text-center">
              <div
                className="text-3xl font-bold text-[#1a4d2e] mb-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {stat.value}
              </div>
              <div
                className="text-xs text-white/40 tracking-wide"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
