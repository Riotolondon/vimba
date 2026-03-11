/**
 * VIMBA LABS — Announcement Bar
 * Signal Black: thin bar at top, green accent
 */
import { useState } from "react";
import { X } from "lucide-react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative z-50 bg-[#1a4d2e] text-white text-xs py-2 px-4 text-center"
      style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <span className="font-medium tracking-wide">
        Free shipping on orders over R1 000 · Use code{" "}
        <span className="font-bold">VIMBA10</span> for 10% off your first order
      </span>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
        aria-label="Close announcement"
      >
        <X size={14} />
      </button>
    </div>
  );
}
