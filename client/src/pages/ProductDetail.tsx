/**
 * VIMBA LABS — Product Detail Page
 * Signal Black: split layout, supplement facts table, reviews, add to cart
 * Large product image left, info right
 */
import { useState } from "react";
import { useParams, Link } from "wouter";
import { ShoppingCart, ArrowLeft, Star, Check, ChevronDown, ChevronUp } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { PRODUCTS } from "@/components/FeaturedProducts";
import Footer from "@/components/Footer";
import { toast } from "sonner";

const reviews = [
  {
    name: "Marcus T.",
    rating: 5,
    date: "Feb 2025",
    text: "Mixes perfectly, no gritty texture. Been using it for 3 months and strength gains are real.",
  },
  {
    name: "Jordan K.",
    rating: 5,
    date: "Jan 2025",
    text: "Finally a supplement brand that doesn't try to sell me 12 different things. Just pure creatine. Love it.",
  },
  {
    name: "Alex R.",
    rating: 4,
    date: "Dec 2024",
    text: "Quality is top notch. Packaging is clean and minimal. Exactly what I was looking for.",
  },
];

const creatineDetails = {
  benefits: [
    "Increases muscle strength and power output",
    "Supports muscle cell hydration",
    "Clinically studied — 5g daily dose",
    "Enhances high-intensity exercise performance",
    "Supports lean muscle mass over time",
  ],
  directions: "Mix 1 scoop (5g) with 8–12 oz of water or your preferred beverage. Take once daily. Loading phase optional: 20g/day for 5 days.",
  ingredients: "Creatine Monohydrate (Micronized). Contains no artificial colors, flavors, or sweeteners.",
};

const wheyDetails = {
  benefits: [
    "25g of fast-digesting whey protein per serving",
    "Low sugar — under 3g per serving",
    "Supports muscle recovery post-workout",
    "Complete amino acid profile",
    "No artificial colors or dyes",
  ],
  directions: "Mix 1 scoop (35g) with 8–10 oz of cold water or milk. Best consumed within 30 minutes post-workout.",
  ingredients: "Whey Protein Concentrate, Whey Protein Isolate, Natural Flavors, Sunflower Lecithin, Stevia Extract.",
};

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const { addItem } = useCart();
  const [factsOpen, setFactsOpen] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/40 mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>Product not found.</p>
          <Link href="/">
            <span className="text-[#1a4d2e] hover:underline text-sm">← Back to home</span>
          </Link>
        </div>
      </div>
    );
  }

  const details = product.slug === "creatine" ? creatineDetails : wheyDetails;

  const handleAddToCart = () => {
    const priceValue = typeof product.price === 'string' ? 0 : product.price;
    addItem({
      id: product.id,
      name: `Vimba Labs ${product.name}`,
      price: priceValue,
      image: product.image,
    });
    toast.success(`${product.name} added to cart`, {
      description: "Your cart has been updated.",
      duration: 2500,
    });
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Breadcrumb */}
      <div className="pt-32 pb-4 border-b border-white/6">
        <div className="container">
          <Link href="/">
            <span className="inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white transition-colors"
              style={{ fontFamily: "'DM Sans', sans-serif" }}>
              <ArrowLeft size={14} />
              Back to Store
            </span>
          </Link>
        </div>
      </div>

      {/* Main product section */}
      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Product image */}
          <div className="relative">
            <div className="sticky top-24">
              <div className="relative rounded-sm overflow-hidden bg-[oklch(0.06_0_0)] hairline-border aspect-square flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover product-glow"
                />
                {/* Green glow */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "radial-gradient(circle at 50% 50%, oklch(0.4 0.15 142 / 8%) 0%, transparent 70%)",
                  }}
                />
              </div>

              {/* Badge */}
              <div className="absolute top-4 left-4">
                <span
                  className="px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase bg-[#1a4d2e] text-white rounded-sm"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {product.badge}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Product info */}
          <div className="flex flex-col">
            {/* Brand + name */}
            <div className="mb-6">
              <p
                className="text-xs text-white/40 tracking-widest uppercase mb-2"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Vimba Labs
              </p>
              <h1
                className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-3"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {product.name}
              </h1>
              <p
                className="text-white/50 text-base leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {product.tagline}
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={14} className="fill-[#1a4d2e] text-[#1a4d2e]" />
                ))}
              </div>
              <span className="text-sm text-white/40" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                4.9 · 127 reviews
              </span>
            </div>

            {/* Price */}
            <div className="mb-8">
              <span
                className="text-4xl font-bold text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {typeof product.price === 'string' ? product.price : `R${product.price}`}
              </span>
              <span
                className="text-sm text-white/30 ml-2"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                / {product.facts.servings} servings
              </span>
            </div>

            {/* Description */}
            <p
              className="text-white/60 text-sm leading-relaxed mb-8 pb-8 border-b border-white/8"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {product.description}
            </p>

            {/* Benefits */}
            <div className="mb-8">
              <h3
                className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Key Benefits
              </h3>
              <ul className="space-y-2.5">
                {details.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-4 h-4 rounded-sm bg-[#1a4d2e/15] border border-[#1a4d2e/30] flex items-center justify-center mt-0.5">
                      <Check size={10} className="text-[#1a4d2e]" />
                    </div>
                    <span
                      className="text-sm text-white/70"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Add to cart */}
            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-2 w-full py-4 bg-[#1a4d2e] text-white font-semibold text-sm tracking-wide rounded-sm hover:bg-[#2d6a42] transition-all duration-200 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <ShoppingCart size={16} />
              Add to Cart — {typeof product.price === 'string' ? product.price : `R${product.price}`}
            </button>

            <p
              className="text-center text-xs text-white/25 mb-8"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Free shipping on orders over R1 000 · 30-day returns
            </p>

            {/* Supplement Facts accordion */}
            <div className="border border-white/8 rounded-sm overflow-hidden mb-6">
              <button
                onClick={() => setFactsOpen(!factsOpen)}
                className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-white/[0.02] transition-colors"
              >
                <span
                  className="text-sm font-semibold text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Supplement Facts
                </span>
                {factsOpen ? (
                  <ChevronUp size={16} className="text-white/40" />
                ) : (
                  <ChevronDown size={16} className="text-white/40" />
                )}
              </button>

              {factsOpen && (
                <div className="px-5 pb-5 border-t border-white/8">
                  <table className="w-full text-sm mt-4">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-2 text-xs text-white/40 font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                          Serving Size: {product.facts.servingSize}
                        </th>
                        <th className="text-right py-2 text-xs text-white/40 font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                          Per Serving
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/6">
                      <tr>
                        <td className="py-2.5 text-white/60" style={{ fontFamily: "'DM Sans', sans-serif" }}>Calories</td>
                        <td className="py-2.5 text-right text-white font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{product.facts.calories}</td>
                      </tr>
                      {product.slug === "creatine" && (
                        <tr>
                          <td className="py-2.5 text-white/60" style={{ fontFamily: "'DM Sans', sans-serif" }}>Creatine Monohydrate</td>
                          <td className="py-2.5 text-right text-[#1a4d2e] font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>5000mg</td>
                        </tr>
                      )}
                      {product.slug === "whey-protein" && (
                        <>
                          <tr>
                            <td className="py-2.5 text-white/60" style={{ fontFamily: "'DM Sans', sans-serif" }}>Total Fat</td>
                            <td className="py-2.5 text-right text-white font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>2g</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 text-white/60" style={{ fontFamily: "'DM Sans', sans-serif" }}>Total Carbohydrate</td>
                            <td className="py-2.5 text-right text-white font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>4g</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 text-white/60" style={{ fontFamily: "'DM Sans', sans-serif" }}>Protein</td>
                            <td className="py-2.5 text-right text-[#1a4d2e] font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>25g</td>
                          </tr>
                        </>
                      )}
                    </tbody>
                  </table>
                  <p className="text-xs text-white/25 mt-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {details.ingredients}
                  </p>
                </div>
              )}
            </div>

            {/* Directions */}
            <div className="bg-[oklch(0.11_0.002_264)] hairline-border rounded-sm p-5">
              <h3
                className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-3"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Directions for Use
              </h3>
              <p
                className="text-sm text-white/60 leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {details.directions}
              </p>
            </div>
          </div>
        </div>

        {/* Reviews section */}
        <div className="mt-20 pt-12 border-t border-white/8">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-px bg-[#1a4d2e]" />
            <span
              className="text-xs font-medium tracking-[0.2em] uppercase text-[#1a4d2e]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Reviews
            </span>
          </div>
          <h2
            className="text-3xl font-bold text-white mb-8"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            What Athletes Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {reviews.map((review, i) => (
              <div key={i} className="bg-[oklch(0.11_0.002_264)] hairline-border rounded-sm p-6">
                <div className="flex gap-0.5 mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={12}
                      className={s <= review.rating ? "fill-[#1a4d2e] text-[#1a4d2e]" : "text-white/20"}
                    />
                  ))}
                </div>
                <p
                  className="text-sm text-white/70 leading-relaxed mb-4"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  "{review.text}"
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-semibold text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {review.name}
                  </span>
                  <span
                    className="text-xs text-white/30"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {review.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
