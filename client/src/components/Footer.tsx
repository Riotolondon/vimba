/**
 * VIMBA LABS — Footer
 * Signal Black: true black, hairline borders, minimal layout
 * About, Products, Contact, Social links
 */
import { Link } from "wouter";
import { Instagram, Youtube, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/8">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="md:col-span-2">
            <div
              className="text-xl font-bold text-white mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              VIMBA{" "}
              <span className="text-[#1a4d2e]">LABS</span>
            </div>
            <p
              className="text-white/40 text-sm leading-relaxed max-w-xs"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Pure Performance. Zero B.S. Lab-tested supplements for athletes who demand transparency and results.
            </p>

            {/* Social links */}
            <div className="flex gap-4 mt-6">
              {[
                { icon: Instagram, label: "Instagram", href: "#" },
                { icon: Youtube, label: "YouTube", href: "#" },
                { icon: Twitter, label: "Twitter / X", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-sm border border-white/12 flex items-center justify-center text-white/40 hover:text-white hover:border-[#1a4d2e]/50 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
              {/* TikTok icon (custom SVG) */}
              <a
                href="#"
                aria-label="TikTok"
                className="w-9 h-9 rounded-sm border border-white/12 flex items-center justify-center text-white/40 hover:text-white hover:border-[#1a4d2e]/50 transition-all duration-200"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Products column */}
          <div>
            <h4
              className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-5"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Products
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Creatine Monohydrate", href: "/product/creatine" },
                { label: "Whey Protein", href: "/product/whey-protein" },
                { label: "All Products", href: "/#products" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h4
              className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-5"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { label: "About", href: "/#why-vimba" },
                { label: "Creator", href: "/#creator" },
                { label: "Contact", href: "mailto:hello@vimbalabs.com" },
                { label: "Privacy Policy", href: "#" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-xs text-white/25"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            © 2025 Vimba Labs. All rights reserved. This is a concept demo.
          </p>
          <p
            className="text-xs text-white/20"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Pure Performance. Zero B.S.
          </p>
        </div>
      </div>
    </footer>
  );
}
