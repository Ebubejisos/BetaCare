import { Link, useNavigate } from "react-router";
import { ShoppingBag, Minus, Plus, Trash2, ArrowLeft, ArrowRight, ShieldCheck, Truck, Tag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const DELIVERY_THRESHOLD = 25;

export function CartPage() {
  const { items, cartTotal, cartCount, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  const deliveryFee = cartTotal >= DELIVERY_THRESHOLD ? 0 : 3.99;
  const total = cartTotal + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 px-4 bg-background">
        <div className="w-20 h-20 bg-muted rounded-3xl flex items-center justify-center">
          <ShoppingBag className="w-9 h-9 text-muted-foreground" />
        </div>
        <div className="text-center">
          <h2
            className="mb-2"
            style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}
          >
            Your cart is empty
          </h2>
          <p className="text-muted-foreground text-sm">You haven't added anything yet.</p>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3 rounded-full font-semibold text-sm hover:bg-primary/90 transition-all shadow-sm"
        >
          Start Shopping <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary py-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1
            className="text-primary-foreground"
            style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}
          >
            Your Cart
          </h1>
          <p className="text-blue-200 text-sm mt-1">
            {cartCount} item{cartCount !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Continue Shopping
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items list */}
          <div className="lg:col-span-2 space-y-3">
            {items.map((item) => (
              <div key={item.product.id} className="bg-card rounded-2xl border border-border p-4 sm:p-5 flex gap-4">
                <Link
                  to={`/shop/${item.product.id}`}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-muted shrink-0 border border-border hover:border-primary/30 transition-colors"
                >
                  <ImageWithFallback
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-300"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold text-accent uppercase tracking-wider">
                      {item.product.categoryLabel}
                    </span>
                    <Link
                      to={`/shop/${item.product.id}`}
                      className="block font-semibold text-foreground hover:text-primary transition-colors text-sm sm:text-[15px] leading-snug mt-0.5 line-clamp-2"
                      style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}
                    >
                      {item.product.name}
                    </Link>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="font-bold text-primary">£{(item.product.price * item.quantity).toFixed(2)}</span>
                      <span className="text-xs text-muted-foreground">£{item.product.price.toFixed(2)} each</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-border rounded-xl overflow-hidden h-9 bg-background">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-9 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-9 text-center text-sm font-bold text-foreground">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-9 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-2 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-red-50 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-2xl border border-border p-5 sticky top-24">
              <h2
                className="font-bold text-foreground text-lg mb-5"
                style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}
              >
                Order Summary
              </h2>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal ({cartCount} item{cartCount !== 1 ? "s" : ""})</span>
                  <span className="font-medium text-foreground">£{cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className={`font-medium ${deliveryFee === 0 ? "text-[#22C55E]" : "text-foreground"}`}>
                    {deliveryFee === 0 ? "Free" : `£${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                {deliveryFee > 0 && (
                  <div className="bg-secondary rounded-xl p-3 text-xs text-primary">
                    <Tag className="w-3 h-3 inline mr-1" />
                    Add <strong>£{(DELIVERY_THRESHOLD - cartTotal).toFixed(2)}</strong> more for free delivery
                  </div>
                )}
              </div>

              <div className="border-t border-border pt-4 mb-5">
                <div className="flex justify-between items-baseline">
                  <span className="font-semibold text-foreground">Total</span>
                  <span
                    className="font-bold text-primary"
                    style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif", fontSize: "1.5rem" }}
                  >
                    £{total.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Inclusive of VAT where applicable</p>
              </div>

              <div className="space-y-2.5">
                <Link
                  to="/checkout"
                  className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-semibold text-sm hover:bg-primary/90 transition-all shadow-sm"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/shop"
                  className="flex items-center justify-center w-full border border-border text-muted-foreground hover:text-foreground hover:bg-muted py-2.5 rounded-xl text-sm font-medium transition-all"
                >
                  Continue Shopping
                </Link>
              </div>

              <div className="mt-5 pt-4 border-t border-border space-y-2">
                {[
                  { icon: ShieldCheck, text: "Secure SSL checkout" },
                  { icon: Truck, text: "Free delivery over £25" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon className="w-3.5 h-3.5 text-accent shrink-0" /> {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
