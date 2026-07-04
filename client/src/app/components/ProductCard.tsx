import { Link } from "react-router";
import { Star, ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import type { Product } from "../data/products";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const BADGE_CONFIG: Record<string, { label: string; className: string }> = {
  "Best Seller": { label: "Best Seller", className: "bg-primary text-primary-foreground" },
  New: { label: "New", className: "bg-accent text-accent-foreground" },
  Sale: { label: "Sale", className: "bg-red-500 text-white" },
};

export function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "xs" }) {
  const cls = size === "xs" ? "w-3 h-3" : "w-3.5 h-3.5";
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${cls} ${
            i <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "fill-gray-100 text-gray-200"
          }`}
        />
      ))}
    </div>
  );
}

export function ProductCard({ product, layout = "grid" }: { product: Product; layout?: "grid" | "list" }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const badge = product.badge ? BADGE_CONFIG[product.badge] : null;

  return (
    <Link
      to={`/shop/${product.id}`}
      className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200 flex flex-col"
    >
      {/* Image */}
      <div className="relative bg-muted overflow-hidden aspect-square">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
        />
        {badge && (
          <span className={`absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full ${badge.className}`}>
            {badge.label}
          </span>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-white text-muted-foreground text-xs font-medium px-3 py-1.5 rounded-full border border-border shadow-sm">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-2.5">
        <span className="text-[11px] font-semibold text-accent uppercase tracking-wider">
          {product.categoryLabel}
        </span>

        <h3
          className="text-sm font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors flex-1"
          style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}
        >
          {product.name}
        </h3>

        <div className="flex items-center gap-2">
          <StarRating rating={product.rating} size="xs" />
          <span className="text-xs text-muted-foreground">({product.reviewCount.toLocaleString()})</span>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-baseline gap-1.5">
            <span
              className="text-[17px] font-bold text-primary"
              style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}
            >
              £{product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                £{product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            disabled={!product.inStock}
            aria-label={`Add ${product.name} to cart`}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
              added
                ? "bg-[#22C55E] text-white scale-110"
                : product.inStock
                ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 shadow-sm"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            {added ? <Check className="w-3.5 h-3.5" strokeWidth={3} /> : <ShoppingBag className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </Link>
  );
}
