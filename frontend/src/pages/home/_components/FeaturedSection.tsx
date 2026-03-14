import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProductCard from "@/components/ui/ProductCard.tsx";
import { Button } from "@/components/ui/button.tsx";
import { ArrowRight, Loader2 } from "lucide-react";

const API_URL = "http://localhost:5000/api";

export default function FeaturedSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/products`);
      if (res.ok) {
        const data = await res.json();
        // Get all products as featured (removed status filter and slice limit)
        const featured = data.map((p) => ({
            _id: p._id,
            name: p.name,
            slug: p.name.toLowerCase().replace(/\s+/g, "-"),
            price: p.price,
            discountPrice: p.discountPrice,
            imageUrl: p.image || `https://placehold.co/400x400/0d7377/ffffff?text=${encodeURIComponent(p.name.substring(0, 10))}`,
            categoryName: p.category,
            dosage: p.description || "Standard dosage",
            rating: p.rating || 4.5,
            stock: p.stock,
            isFeatured: true,
          }));
        setProducts(featured);
      }
    } catch (error) {
      console.error("Failed to fetch featured products:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-16 bg-background">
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
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Featured Products</h2>
            <p className="text-muted-foreground mt-1">Handpicked essentials for your health</p>
          </div>
          <Link to="/shop">
            <Button variant="outline" className="gap-2">
              View All
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
