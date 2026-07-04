import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import {
  ChevronRight,
  Star,
  ShoppingBag,
  Minus,
  Plus,
  Check,
  Truck,
  ShieldCheck,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import { getProductById, getRelatedProducts } from "../data/products";
import { useCart } from "../context/CartContext";
import { ProductCard } from "../components/ProductCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const product = getProductById(productId ?? "");
  const { addToCart } = useCart();
  const [selectedImg, setSelectedImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 bg-background px-4">
        <div className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center">
          <ShoppingBag className="w-6 h-6 text-muted-foreground" />
        </div>
        <h2 style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}>Product not found</h2>
        <button
          onClick={() => navigate("/shop")}
          className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const related = getRelatedProducts(product, 4);

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const BADGE_STYLES: Record<string, string> = {
    "Best Seller": "bg-primary text-primary-foreground",
    New: "bg-accent text-accent-foreground",
    Sale: "bg-red-500 text-white",
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground overflow-x-auto scrollbar-none">
            <Link to="/" className="hover:text-primary transition-colors whitespace-nowrap">Home</Link>
            <ChevronRight className="w-3 h-3 shrink-0" />
            <Link to="/shop" className="hover:text-primary transition-colors whitespace-nowrap">Shop</Link>
            <ChevronRight className="w-3 h-3 shrink-0" />
            <Link to={`/shop?category=${product.category}`} className="hover:text-primary transition-colors whitespace-nowrap">
              {product.categoryLabel}
            </Link>
            <ChevronRight className="w-3 h-3 shrink-0" />
            <span className="text-foreground font-medium truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary mb-8 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>

        {/* Main product section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-14">
          {/* Gallery */}
          <div className="space-y-3">
            <div className="aspect-square rounded-3xl overflow-hidden bg-muted border border-border">
              <ImageWithFallback
                src={product.images[selectedImg] ?? product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2.5">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImg(i)}
                    className={`w-[72px] h-[72px] rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImg === i ? "border-primary shadow-sm shadow-primary/20" : "border-transparent hover:border-border"
                    }`}
                  >
                    <ImageWithFallback src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">{product.categoryLabel}</span>
                {product.badge && (
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${BADGE_STYLES[product.badge] ?? ""}`}>
                    {product.badge}
                  </span>
                )}
                {discount && (
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-red-50 text-red-600">
                    {discount}% off
                  </span>
                )}
              </div>

              <h1
                className="text-foreground mb-3"
                style={{
                  fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                  fontSize: "clamp(1.4rem, 2.5vw, 1.875rem)",
                  fontWeight: 700,
                  lineHeight: 1.2,
                }}
              >
                {product.name}
              </h1>

              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map((i) => (
                    <Star key={i} className={`w-4 h-4 ${i <= Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "fill-gray-100 text-gray-200"}`} />
                  ))}
                </div>
                <span className="text-sm font-semibold text-foreground">{product.rating}</span>
                <span className="text-sm text-muted-foreground">({product.reviewCount.toLocaleString()} reviews)</span>
              </div>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed">{product.shortDescription}</p>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span
                className="text-[2rem] font-bold text-primary"
                style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}
              >
                £{product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-muted-foreground line-through">£{product.originalPrice.toFixed(2)}</span>
              )}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2">
              {product.inStock ? (
                <>
                  <Check className="w-4 h-4 text-[#22C55E]" strokeWidth={2.5} />
                  <span className="text-[#22C55E] text-sm font-semibold">In Stock</span>
                  <span className="text-muted-foreground text-xs">— {product.stockCount} units available</span>
                </>
              ) : (
                <span className="text-red-500 text-sm font-semibold">Out of Stock</span>
              )}
            </div>

            {/* Dosage */}
            {product.dosage !== "N/A" && (
              <div className="flex items-center gap-2 bg-secondary rounded-xl px-4 py-2.5">
                <AlertCircle className="w-4 h-4 text-primary shrink-0" />
                <span className="text-xs font-medium text-primary">
                  Recommended dosage: <span className="font-semibold">{product.dosage}</span>
                </span>
              </div>
            )}

            {/* Qty + Add */}
            {product.inStock && (
              <div className="flex items-center gap-3 pt-1">
                <div className="flex items-center border border-border rounded-xl overflow-hidden h-11 bg-card">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-11 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-foreground">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="w-11 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={handleAdd}
                  className={`flex-1 h-11 flex items-center justify-center gap-2 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    added
                      ? "bg-[#22C55E] text-white"
                      : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm hover:shadow-md"
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" strokeWidth={3} /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      Add to Cart — £{(product.price * qty).toFixed(2)}
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Trust row */}
            <div className="flex flex-wrap gap-4 pt-2">
              {[
                { icon: Truck, text: "Free delivery over £25" },
                { icon: ShieldCheck, text: "Genuine medicines" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Icon className="w-3.5 h-3.5 text-accent" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-card rounded-3xl border border-border p-6 mb-14">
          <Tabs defaultValue="description">
            <TabsList className="bg-muted p-1 rounded-xl mb-6">
              {["description", "usage", "ingredients"].map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="rounded-lg capitalize text-sm data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-sm"
                >
                  {tab === "description" ? "Description" : tab === "usage" ? "Usage & Dosage" : "Ingredients"}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value="description">
              <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
            </TabsContent>
            <TabsContent value="usage">
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-4 flex gap-3">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-amber-800 text-xs leading-relaxed">Always read the label carefully and follow the instructions. Consult a pharmacist if in doubt.</p>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{product.usage}</p>
            </TabsContent>
            <TabsContent value="ingredients">
              <p className="text-sm text-muted-foreground leading-relaxed">{product.ingredients}</p>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <div className="flex items-end justify-between mb-8">
              <h2 style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}>
                Related Products
              </h2>
              <Link
                to={`/shop?category=${product.category}`}
                className="text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1 transition-colors"
              >
                View all <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-5">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
