import { Link } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { useCart } from "@/components/providers/cart.tsx";

interface Product {
  _id: string;
  name: string;
  slug: string;
  price: number;
  discountPrice?: number;
  imageUrl: string;
  categoryName: string;
  dosage?: string;
  rating: number;
  reviewCount?: number;
  stock: number;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  requiresPrescription?: boolean;
}

interface ProductCardProps {
  product: Product;
}

function StarRating({ rating, count }: { rating: number; count?: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i < Math.floor(rating)
              ? "text-yellow-400 fill-yellow-400"
              : i < rating
              ? "text-yellow-400 fill-yellow-200"
              : "text-gray-200 fill-gray-200"
          }`}
        />
      ))}
      <span className="text-xs text-gray-500 ml-1">({rating})</span>
    </div>
  );
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  
  const discountPct =
    product.discountPrice && product.price > product.discountPrice
      ? Math.round(
          ((product.price - product.discountPrice) / product.price) * 100
        )
      : null;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  // Format dosage info like "10mg | 30 Tablets"
  const formatDosage = () => {
    if (product.dosage) return product.dosage;
    // Generate mock dosage if not provided
    const strengths = ["10mg", "20mg", "50mg", "100mg", "200mg", "500mg", "1000mg"];
    const quantities = ["30 Tablets", "60 Capsules", "90 Softgels", "1 oz Tube", "100ml"];
    return `${strengths[product._id.length % strengths.length]} | ${quantities[product._id.length % quantities.length]}`;
  };

  return (
    <Link to={`/product/${product.slug}`} className="block">
      <div className="group bg-white rounded-xl border border-gray-200 hover:border-[#0d7377]/30 hover:shadow-lg transition-all duration-200 overflow-hidden flex flex-col h-full">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-gray-100 aspect-[4/3]">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Badges - Top Left */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {/* Discount Badge */}
            {discountPct && (
              <span className="bg-[#0d7377] text-white text-[10px] font-bold px-2 py-1 rounded">
                -{discountPct}%
              </span>
            )}
            {/* Rx Badge */}
            {product.requiresPrescription && (
              <span className="bg-[#0d7377] text-white text-[10px] font-bold px-2 py-1 rounded">
                Rx
              </span>
            )}
            {/* Best Seller Badge */}
            {product.isBestSeller && (
              <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded">
                Best Seller
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-4 gap-1.5">
          {/* Category Name - Green uppercase */}
          <p className="text-[11px] font-semibold text-[#0d7377] uppercase tracking-wide">
            {product.categoryName}
          </p>
          
          {/* Product Name */}
          <h3 className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-[#0d7377] transition-colors">
            {product.name}
          </h3>

          {/* Dosage Info */}
          <p className="text-xs text-gray-500">{formatDosage()}</p>

          {/* Star Rating */}
          <StarRating rating={product.rating} count={product.reviewCount} />

          {/* Price */}
          <div className="flex items-center gap-2 mt-1">
            <span className="text-base font-bold text-gray-900">
              ${(product.discountPrice ?? product.price).toFixed(2)}
            </span>
            {product.discountPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full mt-2 bg-[#0d7377] hover:bg-[#0a5a5e] text-white text-xs font-semibold h-9"
          >
            <ShoppingCart className="w-3.5 h-3.5 mr-1.5" />
            {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </Button>
        </div>
      </div>
    </Link>
  );
}
