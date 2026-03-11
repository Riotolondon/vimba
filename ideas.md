# Vimba Labs — Design Brainstorm

## Brand Brief
Fitness supplement brand. Products: Creatine Monohydrate, Whey Protein.
Personality: Clean, Powerful, Minimal, Science-driven, Premium but accessible.
Aesthetic reference: Apple minimalism, Modern fitness brand, Tech startup UI.

---

<response>
<text>
## Idea A — "Dark Lab" (Probability: 0.07)

**Design Movement:** Post-Industrial Brutalism meets Clinical Precision
**Core Principles:**
1. Stark contrast — near-black backgrounds with surgical white text
2. Asymmetric tension — content blocks offset from grid, creating visual momentum
3. Data-forward — supplement facts and lab numbers treated as design elements
4. Controlled aggression — bold type clashing with fine-line details

**Color Philosophy:** Matte black (#0A0A0A) primary. Pure white (#FFFFFF) for type. Electric blue (#00D4FF) accent — evoking lab equipment, UV light, scientific precision. The blue never dominates; it punctuates.

**Layout Paradigm:** Full-bleed dark sections with a single horizontal rule dividing content. Product images float on transparent backgrounds. Text is left-aligned and oversized. No centered hero copy.

**Signature Elements:**
- Thin horizontal rule lines between sections (1px, 20% white opacity)
- Monospaced numerals for stats (e.g., "5g per serving")
- Blue glow halos behind product imagery

**Interaction Philosophy:** Hover reveals data. Cards lift with a blue underline sweep. CTAs pulse once on load.

**Animation:** Entrance animations are vertical slides (translateY 20px → 0). Product images rotate 2° on hover. Glow intensifies on focus.

**Typography System:**
- Headings: Space Grotesk Bold — geometric, technical
- Body: Inter Regular — clean, readable
- Stats/Labels: JetBrains Mono — monospaced precision
</text>
<probability>0.07</probability>
</response>

<response>
<text>
## Idea B — "Obsidian Performance" (Probability: 0.06)

**Design Movement:** Luxury Sportswear Editorial
**Core Principles:**
1. Magazine-quality photography integration
2. Oversized typographic hierarchy — headlines at 120px+
3. Negative space as a power move — sections breathe
4. Muted neon — electric green used sparingly as a signal color

**Color Philosophy:** Deep charcoal (#111111) base. Off-white (#F5F5F0) for body text — warmer than pure white, less clinical. Neon green (#39FF14) accent — one per section maximum. Creates a "performance indicator" language.

**Layout Paradigm:** Horizontal scroll sections for product showcase. Vertical stacking for content. Product detail pages use a split 60/40 layout (image left, info right).

**Signature Elements:**
- Oversized single-letter section markers (e.g., giant "C" for Creatine)
- Thin green progress bars as decorative dividers
- Product names in all-caps tracking-widest

**Interaction Philosophy:** Scroll-triggered reveals. Product cards tilt on mouse move (perspective transform). Add to Cart button morphs into a checkmark.

**Animation:** Staggered fade-in for feature cards. Hero text splits word by word. Cart drawer slides from right with spring physics.

**Typography System:**
- Headings: Bebas Neue — tall, condensed, athletic
- Subheadings: Space Grotesk Medium
- Body: DM Sans Regular
</text>
<probability>0.06</probability>
</response>

<response>
<text>
## Idea C — "Signal Black" (Probability: 0.08)

**Design Movement:** Swiss Modernism filtered through Silicon Valley product design
**Core Principles:**
1. Grid discipline — 12-column system, never broken without intent
2. Information hierarchy through scale, not color
3. One accent color, used as a signal — never decoration
4. Photography as the hero — UI recedes, product advances

**Color Philosophy:** True black (#000000) for hero sections. Dark zinc (#18181B) for card surfaces. White (#FFFFFF) for all text. Electric blue (#0EA5E9) as the single accent — used only for CTAs, active states, and key data points. The restraint makes every blue element feel important.

**Layout Paradigm:** Asymmetric two-column layouts. Left column anchors navigation and labels; right column carries the visual weight. Mobile collapses gracefully to single column.

**Signature Elements:**
- Hairline borders (0.5px) on cards — barely visible, adds structure
- Blue dot indicators before feature list items
- Product images with subtle radial glow (blue, 15% opacity)

**Interaction Philosophy:** Everything responds to intent. Hover states are immediate (0ms delay). Active states are definitive. No ambiguous UI states.

**Animation:** CSS transitions only — 200ms ease-out for most interactions. Hero section uses a single entrance: opacity 0→1 + translateY 16px→0 over 600ms. Scroll animations trigger at 20% viewport entry.

**Typography System:**
- Headings: Space Grotesk Bold 700 — modern, geometric, not Inter
- Subheadings: Space Grotesk Medium 500
- Body: DM Sans 400 — warm, readable, distinct from Inter
- Mono accents: JetBrains Mono — for stats, labels, supplement facts
</text>
<probability>0.08</probability>
</response>

---

## Selected Approach: **Idea C — "Signal Black"**

Swiss Modernism + Silicon Valley product design. True black hero sections, zinc card surfaces, electric blue as the single signal accent. Space Grotesk for headings, DM Sans for body. Asymmetric layouts, hairline borders, radial product glows. Every design decision reinforces scientific precision and premium restraint.
