import { Product, CATEGORY_GRADIENT, CATEGORY_LABELS } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  ctaLabel: string;
}

const BADGE_STYLES: Record<string, string> = {
  sale: "bg-red-600 text-white",
  new: "bg-[#c9a84c] text-black",
  bestseller: "bg-white text-black",
};

const BADGE_LABELS: Record<string, string> = {
  sale: "SALE",
  new: "NEW",
  bestseller: "BEST SELLER",
};

const CATEGORY_ICON: Record<string, string> = {
  protein: "🥩",
  preworkout: "⚡",
  fatburner: "🔥",
  recovery: "💪",
  equipment: "🏋️",
  accessories: "🎽",
  support: "💊",
};

export default function ProductCard({ product, ctaLabel }: ProductCardProps) {
  const waUrl = `https://wa.me/15512215644?text=${encodeURIComponent(product.whatsappText)}`;
  const gradient = CATEGORY_GRADIENT[product.category] ?? "from-[#111] to-[#1a1a1a]";

  return (
    <div className="group flex flex-col bg-[#111] border border-white/10 hover:border-[#c9a84c]/40 transition-all duration-300 rounded-sm overflow-hidden">
      {/* Product Image / Visual */}
      <div className={`relative aspect-square bg-gradient-to-br ${gradient} flex flex-col items-center justify-center p-6`}>
        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 text-[10px] font-black tracking-[0.15em] uppercase px-2 py-1 ${BADGE_STYLES[product.badge]}`}
          >
            {BADGE_LABELS[product.badge]}
          </span>
        )}

        {/* Category Icon */}
        <span className="text-4xl mb-3 opacity-60 group-hover:opacity-90 transition-opacity">
          {CATEGORY_ICON[product.category] ?? "💊"}
        </span>

        {/* Category label */}
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#c9a84c]/80">
          {CATEGORY_LABELS[product.category]}
        </span>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div>
          <h3 className="text-white font-bold text-sm leading-tight uppercase tracking-wide">
            {product.name}
          </h3>
          <p className="text-gray-500 text-xs mt-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          {product.price && (
            <span className="text-white font-bold text-sm">{product.price}</span>
          )}
          {product.salePrice && (
            <span className="text-gray-600 text-xs line-through">{product.salePrice}</span>
          )}
        </div>

        {/* CTA */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto block text-center bg-transparent border border-white/30 hover:bg-white hover:text-black text-white text-xs font-bold tracking-[0.15em] uppercase py-3 transition-all duration-200"
        >
          {ctaLabel}
        </a>
      </div>
    </div>
  );
}
