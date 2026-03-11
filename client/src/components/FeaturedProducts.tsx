/**
 * VIMBA LABS — Featured Products Section
 * Signal Black: zinc card surfaces, hairline borders, green hover accents
 * Product cards with image, description, price, add to cart
 */
import { Link } from "wouter";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

const CREATINE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663414106055/Qp6k5A5cY8P4Eshau98PuM/vimba-creatine-green-Qj4CS9MsJg8jRREw7PnZzd.webp";
const WHEY_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663414106055/Qp6k5A5cY8P4Eshau98PuM/vimba-whey-green-G6KGwevFKtCU4t66CN9XDM.webp";

export const PRODUCTS = [
  {
    id: "creatine",
    slug: "creatine",
    name: "Creatine Monohydrate",
    tagline: "The gold standard for strength and power.",
    description:
      "Micronized creatine monohydrate for maximum absorption. 5g per serving, 60 servings per tub. Unflavored — mixes clean in any liquid.",
    price: 159,
    image: CREATINE_IMG,
    badge: "Best Seller",
    facts: {
      servingSize: "5g (1 scoop)",
      servings: 60,
      creatine: "5000mg",
      calories: 0,
    },
  },
  {
    id: "whey-protein",
    slug: "whey-protein",
    name: "Whey Protein",
    tagline: "Coming soon.",
    description:
      "Vimba Whey Protein is coming soon. 25g of fast-digesting whey protein per serving. Low sugar, no artificial colors. Available in Vanilla and Chocolate.",
    price: "__.__",
    image: WHEY_IMG,
    badge: "Coming Soon",
    facts: {
      servingSize: "35g (1 scoop)",
      servings: 30,
      protein: "25g",
      calories: 130,
    },
    comingSoon: true,
  },
];

export default function FeaturedProducts() {
  const { addItem } = useCart();

  const handleAddToCart = (product: (typeof PRODUCTS)[0]) => {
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
    <section id="products" className="py-24 bg-[oklch(0.06_0_0)]">
      <div className="container">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-px bg-[#1a4d2e]" />
              <span
                className="text-xs font-medium tracking-[0.2em] uppercase text-[#1a4d2e]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                The Lineup
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-white tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Featured Products
            </h2>
          </div>
          <p
            className="text-white/50 max-w-xs text-sm leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Two products. Both exceptional. No filler, no compromise.
          </p>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRODUCTS.map((product, i) => (
            <div
              key={product.id}
              className="group relative bg-[oklch(0.11_0.002_264)] hairline-border rounded-sm overflow-hidden hover:border-[#1a4d2e/30] transition-all duration-300"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              {/* Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span
                  className="px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase bg-[#1a4d2e] text-white rounded-sm"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {product.badge}
                </span>
              </div>

              {/* Product image */}
              <Link href={`/product/${product.slug}`}>
                <div className="relative h-72 md:h-80 overflow-hidden bg-black flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 product-glow"
                  />
                  {/* Green glow overlay on hover */}
                  <div className="absolute inset-0 bg-[#1a4d2e/0] group-hover:bg-[#1a4d2e/5] transition-all duration-300" />
                </div>
              </Link>

              {/* Product info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p
                      className="text-xs text-white/40 tracking-widest uppercase mb-1"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Vimba Labs
                    </p>
                    <h3
                      className="text-xl font-bold text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {product.name}
                    </h3>
                  </div>
                  <div
                    className="text-2xl font-bold text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {typeof product.price === 'string' ? product.price : `R${product.price}`}
                  </div>
                </div>

                <p
                  className="text-sm text-white/50 leading-relaxed mb-6"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {product.description}
                </p>

                <div className="flex gap-3">
                  <button
                    onClick={() => !product.comingSoon && handleAddToCart(product)}
                    disabled={product.comingSoon}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 text-white text-sm font-semibold tracking-wide rounded-sm transition-all duration-200 ${
                      product.comingSoon
                        ? "bg-white/10 text-white/50 cursor-not-allowed"
                        : "bg-[#1a4d2e] hover:bg-[#2d6a42]"
                    }`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    <ShoppingCart size={15} />
                    {product.comingSoon ? "Coming Soon" : "Add to Cart"}
                  </button>
                  <Link href={`/product/${product.slug}`}>
                    <span className="flex items-center justify-center w-12 h-12 border border-white/15 text-white/60 hover:text-white hover:border-white/40 rounded-sm transition-all duration-200">
                      <ArrowRight size={16} />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
