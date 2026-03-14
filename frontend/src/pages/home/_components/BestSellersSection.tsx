import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { TrendingUp, ArrowRight, Loader2 } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard.tsx";

const API_URL = "http://localhost:5000/api";

export default function BestSellersSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBestSellers();
  }, []);

  const fetchBestSellers = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/products`);
      if (res.ok) {
        const data = await res.json();
        // Get top 4 best selling products (highest rating)
        const bestSellers = data
          .sort((a, b) => (b.rating || 0) - (a.rating || 0))
          .slice(0, 4)
          .map((p) => ({
            _id: p._id,
            name: p.name,
            slug: p.name.toLowerCase().replace(/\s+/g, "-"),
            price: p.price,
            discountPrice: p.discountPrice,
            imageUrl: p.image || `https://placehold.co/400x400/0d7377/ffffff?text=${encodeURIComponent(p.name.substring(0, 10))}`,
            categoryName: p.category,
            rating: p.rating || 4.5,
            stock: p.stock,
            isBestSeller: true,
            requiresPrescription: p.requiresPrescription || false,
          }));
        setProducts(bestSellers);
      }
    } catch (error) {
      console.error("Failed to fetch best sellers:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-16 bg-[#f0fdfa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-[#0d7377]" />
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-[#f0fdfa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            {/* Top Label */}
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-[#0d7377]" />
              <span className="text-sm font-semibold text-[#0d7377] uppercase tracking-wider">
                Top Selling
              </span>
            </div>
            {/* Heading */}
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Best Selling Medicines
            </h2>
            {/* Subtitle */}
            <p className="text-gray-500 mt-2">
              Most popular medicines trusted by thousands of customers
            </p>
          </div>
          
          {/* View All Link */}
          <Link 
            to="/shop?sort=best-sellers" 
            className="hidden sm:flex items-center gap-2 text-[#0d7377] font-semibold hover:gap-3 transition-all"
          >
            View all
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        {/* Mobile View All */}
        <div className="sm:hidden mt-6 text-center">
          <Link 
            to="/shop?sort=best-sellers" 
            className="inline-flex items-center gap-2 text-[#0d7377] font-semibold"
          >
            View all
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
