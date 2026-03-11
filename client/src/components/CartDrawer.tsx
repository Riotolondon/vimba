/**
 * VIMBA LABS — Cart Drawer
 * Signal Black: slides from right, zinc background, green CTA
 * Quantity controls, remove items, checkout button
 */
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice, clearCart } = useCart();

  const handleCheckout = () => {
    toast.success("Checkout coming soon!", {
      description: "This is a demo — no real transactions.",
      duration: 3000,
    });
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full z-50 w-full max-w-md bg-[oklch(0.08_0_0)] border-l border-white/8 transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/8">
          <div className="flex items-center gap-3">
            <ShoppingBag size={18} className="text-[#1a4d2e]" />
            <h2
              className="text-base font-semibold text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Your Cart
            </h2>
            {items.length > 0 && (
              <span className="px-2 py-0.5 text-[10px] font-bold bg-[#1a4d2e]/15 text-[#1a4d2e] rounded-sm">
                {items.length} {items.length === 1 ? "item" : "items"}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="p-1.5 text-white/40 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 px-6 text-center">
              <div className="w-16 h-16 rounded-sm bg-[oklch(0.11_0.002_264)] border border-white/8 flex items-center justify-center">
                <ShoppingBag size={24} className="text-white/20" />
              </div>
              <p
                className="text-white/40 text-sm"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Your cart is empty.
              </p>
              <button
                onClick={closeCart}
                className="text-sm text-[#1a4d2e] hover:underline"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <div className="space-y-px">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 px-6 py-4 hover:bg-white/[0.02] transition-colors"
                >
                  {/* Product image */}
                  <div className="w-16 h-16 rounded-sm overflow-hidden bg-[oklch(0.11_0.002_264)] border border-white/8 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product info */}
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm font-semibold text-white truncate"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {item.name}
                    </p>
                    <p
                      className="text-sm text-[#1a4d2e] font-medium mt-0.5"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      R{item.price.toFixed(2)}
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center border border-white/12 rounded-sm">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span
                          className="w-8 text-center text-sm text-white"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1.5 text-white/25 hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Line total */}
                  <div
                    className="text-sm font-semibold text-white/70 flex-shrink-0"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    R{(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-white/8 px-6 py-5 space-y-4">
            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span
                className="text-sm text-white/50"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Subtotal
              </span>
              <span
                className="text-lg font-bold text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                R{totalPrice.toFixed(2)}
              </span>
            </div>

            <p
              className="text-xs text-white/25 text-center"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Shipping & taxes calculated at checkout
            </p>

            {/* Checkout button */}
            <button
              onClick={handleCheckout}
              className="w-full py-3.5 bg-[#1a4d2e] text-white font-semibold text-sm tracking-wide rounded-sm hover:bg-[#2d6a42] transition-all duration-200"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Checkout — R{totalPrice.toFixed(2)}
            </button>

            {/* Clear cart */}
            <button
              onClick={clearCart}
              className="w-full text-xs text-white/25 hover:text-white/50 transition-colors py-1"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
