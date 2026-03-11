/**
 * VIMBA LABS — Navbar
 * Signal Black: transparent → black on scroll, green accent
 * Space Grotesk brand wordmark, DM Sans nav links
 */
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openCart, totalItems } = useCart();
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/product/creatine", label: "Creatine" },
    { href: "/product/whey-protein", label: "Whey Protein" },
    { href: "/#why-vimba", label: "About" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-black/95 backdrop-blur-md border-b border-white/8 shadow-lg shadow-black/40"
            : "bg-transparent"
        }`}
      >
        {/* Announcement bar */}
        <div className="bg-[#1a4d2e] text-white text-xs py-2 px-4 text-center"
          style={{ fontFamily: "'DM Sans', sans-serif" }}>
          <span className="font-medium tracking-wide">
            Free shipping on orders over R1 000 · Use code{" "}
            <span className="font-bold">VIMBA10</span> for 10% off your first order
          </span>
        </div>

        <div className="container">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Brand wordmark */}
            <Link href="/">
              <span
                className="font-bold text-xl tracking-tight text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                VIMBA{" "}
                <span className="text-[#1a4d2e]">LABS</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 tracking-wide"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={openCart}
                className="relative p-2 text-white/70 hover:text-white transition-colors duration-200"
                aria-label="Open cart"
              >
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#1a4d2e] text-white text-[10px] font-bold flex items-center justify-center">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-30 transition-all duration-300 md:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-[oklch(0.08_0_0)] border-l border-white/8 transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col pt-24 px-6 gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className="block py-3 text-base font-medium text-white/70 hover:text-white border-b border-white/6 transition-colors"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
