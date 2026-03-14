import { useState, useEffect } from "react";
import { Search, Filter, ShoppingCart, Star, User, Mail, X, CheckCircle, Loader2, Heart } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { useCart } from "@/components/providers/cart.tsx";
import { toast } from "sonner";

const API_URL = "http://localhost:5000/api";

// Mock user data
const mockUser = {
  name: "Priya Gogdani",
  email: "priyagogdani88@gmail.com",
  avatar: null,
};

const categories = [
  { name: "All Products", slug: "all" },
  { name: "Pain Relief", slug: "pain-relief" },
  { name: "Vitamins & Supplements", slug: "vitamins-supplements" },
  { name: "Cold & Flu", slug: "cold-flu" },
  { name: "Diabetes Care", slug: "diabetes-care" },
  { name: "Heart Health", slug: "heart-health" },
  { name: "Skin Care", slug: "skin-care" },
  { name: "Baby Care", slug: "baby-care" },
  { name: "Personal Care", slug: "personal-care" },
  { name: "Eye Care", slug: "eye-care" },
  { name: "First Aid", slug: "first-aid" },
];

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filter, setFilter] = useState("all");
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  const [wishlist, setWishlist] = useState<string[]>(() => {
    return JSON.parse(localStorage.getItem("wishlist") || "[]");
  });

  // Save wishlist to localStorage
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        toast.success("Removed from wishlist");
        return prev.filter(id => id !== productId);
      } else {
        toast.success("Added to wishlist");
        return [...prev, productId];
      }
    });
  };

  // Fetch products from API
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/products`);
      if (res.ok) {
        const data = await res.json();
        console.log("Fetched products:", data); // Debug log
        // Convert backend format to frontend format
        const converted = data.map((p) => ({
          _id: p._id,
          name: p.name,
          slug: p.name.toLowerCase().replace(/\s+/g, "-"),
          price: p.price,
          discountPrice: p.discountPrice,
          discountPercent: p.discountPrice ? Math.round(((p.price - p.discountPrice) / p.price) * 100) : 0,
          imageUrl: p.image || "https://placehold.co/400x400/0d7377/ffffff?text=" + encodeURIComponent(p.name.substring(0, 10)),
          categoryName: p.category,
          dosage: p.description || "Standard dosage",
          rating: p.rating || 4.5,
          reviewCount: p.reviews || 0,
          stock: p.stock,
          status: p.status || "active", // Include status
          isBestSeller: p.status === "active" && p.rating >= 4.5,
          requiresPrescription: p.requiresPrescription || false,
        }));
        console.log("Converted products:", converted); // Debug log
        setProducts(converted);
      } else {
        const errorData = await res.json();
        console.error("Failed to load products:", errorData);
        toast.error("Failed to load products");
      }
    } catch (error) {
      console.error("Network error:", error);
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: typeof products[0]) => {
    setSelectedProduct(product);
    setShowProfileModal(true);
  };

  const confirmAddToCart = () => {
    if (selectedProduct) {
      addToCart(selectedProduct);
      setShowProfileModal(false);
      setSelectedProduct(null);
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.categoryName.toLowerCase().replace(/&/g, "").replace(/\s+/g, "-").replace(/--/g, "-") === selectedCategory;
    const matchesFilter = filter === "all" || 
      (filter === "otc" && !product.requiresPrescription) ||
      (filter === "rx" && product.requiresPrescription);
    return matchesSearch && matchesCategory && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#0d7377] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">Medicine Shop</h1>
          <p className="text-white/80">Browse 10,000+ genuine medicines & healthcare products</p>
          
          {/* Search Bar */}
          <div className="flex gap-3 mt-6 max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search medicines, vitamins..."
                className="pl-10 h-11 bg-white border-0 text-gray-900 placeholder:text-gray-400"
              />
            </div>
            <Button className="bg-[#14a085] hover:bg-[#128b72] text-white px-6 h-11">
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat.slug
                  ? "bg-[#0d7377] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Filter Options */}
        <div className="flex items-center gap-4 mb-4 text-sm">
          <div className="flex items-center gap-2 text-gray-500">
            <Filter className="w-4 h-4" />
            <span>Filters:</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter("otc")}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                filter === "otc"
                  ? "bg-[#0d7377] text-white border-[#0d7377]"
                  : "bg-white text-gray-600 border-gray-200 hover:border-[#0d7377]"
              }`}
            >
              OTC Only
            </button>
            <button
              onClick={() => setFilter("rx")}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                filter === "rx"
                  ? "bg-[#0d7377] text-white border-[#0d7377]"
                  : "bg-white text-gray-600 border-gray-200 hover:border-[#0d7377]"
              }`}
            >
              Prescription (Rx)
            </button>
          </div>
        </div>

        {/* Results Count */}
        <p className="text-gray-500 text-sm mb-6">Showing {filteredProducts.length} products</p>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No products found</h2>
            <p className="text-gray-500">Try adjusting your search or filter</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ShopProductCard 
                key={product._id} 
                product={product} 
                onAddToCart={() => handleAddToCart(product)} 
                isWishlisted={wishlist.includes(product._id)}
                onToggleWishlist={() => toggleWishlist(product._id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* User Profile Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Confirm Order</h2>
              <button 
                onClick={() => setShowProfileModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* User Profile */}
            <div className="bg-[#f0fdfa] rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#0d7377] rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{mockUser.name}</p>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Mail className="w-3.5 h-3.5" />
                    {mockUser.email}
                  </div>
                </div>
              </div>
            </div>

            {/* Product Info */}
            {selectedProduct && (
              <div className="flex items-center gap-3 mb-6 p-3 border border-gray-100 rounded-lg">
                <img 
                  src={selectedProduct.imageUrl} 
                  alt={selectedProduct.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{selectedProduct.name}</p>
                  <p className="text-xs text-gray-500">{selectedProduct.dosage}</p>
                  <p className="text-[#0d7377] font-semibold mt-1">
                    ${selectedProduct.discountPrice || selectedProduct.price}
                  </p>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3">
              <Button 
                variant="outline"
                onClick={() => setShowProfileModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button 
                onClick={confirmAddToCart}
                className="flex-1 bg-[#0d7377] hover:bg-[#0a5a5e] text-white gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Confirm
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Product Card Component for Shop Page
function ShopProductCard({ product, onAddToCart, isWishlisted, onToggleWishlist }: { 
  product: typeof mockProducts[0] | any; 
  onAddToCart: () => void;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
      {/* Image Container */}
      <div className="relative aspect-square bg-gray-50">
        {!imageError ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <span className="text-gray-400 text-sm">{product.name}</span>
          </div>
        )}
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {/* Status Badge - Always show if not active */}
          {product.status !== "active" && (
            <span className={`text-white text-xs font-bold px-2 py-1 rounded ${
              product.status === "out_of_stock" ? "bg-red-500" : "bg-gray-500"
            }`}>
              {product.status === "out_of_stock" ? "Out of Stock" : "Inactive"}
            </span>
          )}
          {/* Discount Badge */}
          {product.discountPercent > 0 && (
            <span className="bg-[#0d7377] text-white text-xs font-bold px-2 py-1 rounded">
              -{product.discountPercent}%
            </span>
          )}
          {/* Rx Badge */}
          {product.requiresPrescription && (
            <span className="bg-[#dc2626] text-white text-xs font-bold px-2 py-1 rounded">
              Rx
            </span>
          )}
          {/* Best Seller Badge */}
          {product.isBestSeller && (
            <span className="bg-[#f97316] text-white text-xs font-bold px-2 py-1 rounded">
              Best Seller
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <p className="text-xs font-semibold text-[#0d7377] uppercase tracking-wide mb-1">
          {product.categoryName}
        </p>
        
        {/* Name */}
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2 text-sm">
          {product.name}
        </h3>
        
        {/* Dosage */}
        <p className="text-xs text-gray-500 mb-2">{product.dosage}</p>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-3.5 h-3.5 ${
                  star <= Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : star <= product.rating
                    ? "fill-yellow-400/50 text-yellow-400"
                    : "text-gray-200"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.rating})</span>
        </div>

        {/* Price & Actions */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg font-bold text-gray-900">
            ${product.discountPrice || product.price}
          </span>
          {product.discountPrice && (
            <span className="text-sm text-gray-400 line-through">
              ${product.price}
            </span>
          )}
        </div>

        {/* Add to Cart & Wishlist Buttons */}
        <div className="flex gap-2">
          <Button 
            onClick={onAddToCart}
            className="flex-1 bg-[#0d7377] hover:bg-[#0a5a5e] text-white gap-2"
            size="sm"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleWishlist}
            className={`px-3 ${isWishlisted ? 'bg-red-50 border-red-200 text-red-500' : 'border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200'}`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </Button>
        </div>
      </div>
    </div>
  );
}

