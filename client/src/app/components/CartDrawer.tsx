import { Link } from "react-router";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, Package } from "lucide-react";
import { useCart } from "../context/CartContext";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();

  const DELIVERY_THRESHOLD = 25;
  const deliveryFee = cartTotal >= DELIVERY_THRESHOLD ? 0 : 3.99;
  const remaining = Math.max(0, DELIVERY_THRESHOLD - cartTotal);
  const progress = Math.min((cartTotal / DELIVERY_THRESHOLD) * 100, 100);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm transition-all duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[420px] bg-white flex flex-col shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-primary" />
              <h2
                className="text-lg font-bold text-foreground"
                style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}
              >
                Your Cart
              </h2>
              {cartCount > 0 && (
                <span className="bg-primary text-primary-foreground text-xs font-semibold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
              aria-label="Close cart"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Delivery progress */}
          {cartTotal > 0 && (
            <div className="bg-secondary rounded-xl p-3">
              {remaining > 0 ? (
                <>
                  <p className="text-xs text-primary mb-2">
                    Spend <span className="font-bold">£{remaining.toFixed(2)}</span> more for free delivery
                  </p>
                  <div className="h-1.5 bg-primary/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-700"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </>
              ) : (
                <p className="text-xs text-[#22C55E] font-semibold">🎉 You've unlocked free delivery!</p>
              )}
            </div>
          )}
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center gap-5 py-12">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
                <Package className="w-7 h-7 text-muted-foreground" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-foreground mb-1">Nothing here yet</p>
                <p className="text-sm text-muted-foreground">Add products to get started</p>
              </div>
              <Link
                to="/shop"
                onClick={() => setIsOpen(false)}
                className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Browse Shop
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3.5 group">
                  <Link
                    to={`/shop/${item.product.id}`}
                    onClick={() => setIsOpen(false)}
                    className="w-[72px] h-[72px] rounded-xl overflow-hidden bg-muted shrink-0 border border-border hover:border-primary/30 transition-colors"
                  >
                    <ImageWithFallback
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <Link
                        to={`/shop/${item.product.id}`}
                        onClick={() => setIsOpen(false)}
                        className="text-sm font-semibold text-foreground hover:text-primary line-clamp-2 leading-snug transition-colors"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-sm font-bold text-primary mt-0.5">
                        £{(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-border rounded-lg overflow-hidden h-7">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-7 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-7 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border px-6 py-5 space-y-4 bg-muted/30">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium text-foreground">£{cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery</span>
                <span className={`font-medium ${deliveryFee === 0 ? "text-[#22C55E]" : "text-foreground"}`}>
                  {deliveryFee === 0 ? "Free" : `£${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-border">
                <span className="font-semibold text-foreground">Total</span>
                <span
                  className="font-bold text-primary text-lg"
                  style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}
                >
                  £{(cartTotal + deliveryFee).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <Link
                to="/checkout"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-sm"
              >
                Checkout
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/cart"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center w-full text-sm font-medium text-primary border border-primary/20 hover:bg-secondary py-2.5 rounded-xl transition-all"
              >
                View Full Cart
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
