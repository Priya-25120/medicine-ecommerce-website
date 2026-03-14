import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { User, Mail, ShoppingBag, Heart, LogOut, ChevronRight, CheckCircle, Loader2, Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { toast } from "sonner";

const API_URL = "http://localhost:5000/api";

// Types
type Order = {
  id: string;
  date: string;
  status: string;
  total: number;
  items: number;
  products: { name: string; qty: number; price: number; image: string }[];
};

// Mock user data
const mockUser = {
  name: "Priya Gogdani",
  email: "priyagogdani88@gmail.com",
  avatar: null,
};

export default function AccountPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });
  const [userEmail, setUserEmail] = useState(() => {
    return localStorage.getItem("userEmail") || "";
  });
  const [activeTab, setActiveTab] = useState("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [wishlistProducts, setWishlistProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSignInForm, setShowSignInForm] = useState(false);
  const [signInData, setSignInData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);

  // Load wishlist from localStorage and fetch products
  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    // Remove duplicates from wishlist
    const uniqueWishlist = [...new Set(savedWishlist)];
    if (uniqueWishlist.length !== savedWishlist.length) {
      localStorage.setItem("wishlist", JSON.stringify(uniqueWishlist));
    }
    setWishlist(uniqueWishlist);
    
    // Fetch all products to get wishlist item details
    const fetchWishlistProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/products`);
        if (res.ok) {
          const allProducts = await res.json();
          // Filter unique products that are in wishlist
          const wishlistItems = allProducts.filter((p: any) => 
            uniqueWishlist.includes(p._id || p.id)
          );
          setWishlistProducts(wishlistItems);
          
          // Update the main wishlist state and localStorage to remove deleted products
          const existingProductIds = wishlistItems.map((p: any) => p._id || p.id);
          if (existingProductIds.length !== uniqueWishlist.length) {
            setWishlist(existingProductIds);
            localStorage.setItem("wishlist", JSON.stringify(existingProductIds));
          }
        }
      } catch (error) {
        console.error("Failed to fetch wishlist products:", error);
      }
    };
    
    if (uniqueWishlist.length > 0) {
      fetchWishlistProducts();
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("isLoggedIn", isLoggedIn.toString());
  }, [isLoggedIn]);

  // Fetch orders from API
  useEffect(() => {
    if (isLoggedIn) {
      fetchOrders();
    }
  }, [isLoggedIn]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      console.log("Fetching orders from:", `${API_URL}/orders`);
      const res = await fetch(`${API_URL}/orders`);
      console.log("Response status:", res.status);
      if (res.ok) {
        const data = await res.json();
        console.log("Orders data:", data);
        // Convert backend orders to account page format
        const formattedOrders = data.map((o: any) => ({
          id: o._id,
          date: new Date(o.createdAt).toLocaleDateString("en-US"),
          status: o.status.charAt(0).toUpperCase() + o.status.slice(1),
          total: o.total,
          items: o.items?.reduce((sum: number, item: any) => sum + item.quantity, 0) || 0,
          products: o.items?.map((item: any) => ({
            name: item.productName,
            qty: item.quantity,
            price: item.price,
            image: item.productImage || "https://placehold.co/60",
          })) || [],
        }));
        console.log("Formatted orders:", formattedOrders);
        setOrders(formattedOrders);
      } else {
        const errorData = await res.json();
        console.error("Failed to load orders:", errorData);
        toast.error("Failed to load orders");
      }
    } catch (error) {
      console.error("Network error:", error);
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSigningIn(true);
    
    // Simulate API call for sign in
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (signInData.email && signInData.password) {
      setIsLoggedIn(true);
      setUserEmail(signInData.email);
      localStorage.setItem("userEmail", signInData.email);
      setShowSignInForm(false);
      setSignInData({ email: "", password: "" });
      toast.success("Welcome back, " + (signInData.email.split('@')[0]) + "!");
    } else {
      toast.error("Please enter email and password");
    }
    setIsSigningIn(false);
  };

  const handleShowSignIn = () => {
    setShowSignInForm(true);
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    setUserEmail("");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    toast.success("You have been signed out.");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#0d7377] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold">My Account</h1>
          <p className="text-white/80 text-sm mt-1">
            Manage your profile, orders, and preferences
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!isLoggedIn ? (
          /* Not Logged In State */
          showSignInForm ? (
            /* Sign In Form */
            <div className="flex flex-col items-center justify-center py-12">
              <div className="bg-white rounded-xl border border-gray-100 p-8 w-full max-w-md shadow-sm">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-[#f0fdfa] rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-8 h-8 text-[#0d7377]" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Sign In</h2>
                  <p className="text-gray-500 text-sm mt-1">
                    Enter your credentials to access your account
                  </p>
                </div>
                
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        type="email"
                        value={signInData.email}
                        onChange={(e) => setSignInData({ ...signInData, email: e.target.value })}
                        placeholder="Email Address"
                        className="pl-10 w-full"
                        required
                        autoComplete="off"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        type={showPassword ? "text" : "password"}
                        value={signInData.password}
                        onChange={(e) => setSignInData({ ...signInData, password: e.target.value })}
                        placeholder="Password"
                        className="pl-10 pr-10 w-full"
                        required
                        autoComplete="off"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  
                  <Button
                    type="submit"
                    disabled={isSigningIn}
                    className="w-full bg-[#0d7377] hover:bg-[#0a5a5e] text-white"
                  >
                    {isSigningIn ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : (
                      <LogOut className="w-4 h-4 mr-2" />
                    )}
                    {isSigningIn ? "Signing In..." : "Sign In"}
                  </Button>
                  
                  <button
                    type="button"
                    onClick={() => setShowSignInForm(false)}
                    className="w-full text-sm text-gray-500 hover:text-gray-700"
                  >
                    Cancel
                  </button>
                </form>
                
                <div className="mt-6 text-center">
                  <p className="text-sm text-gray-500">
                    Don't have an account?{" "}
                    <Link to="/shop" className="text-[#0d7377] hover:underline">
                      Continue as Guest
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* Initial Not Logged In View */
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <User className="w-8 h-8 text-gray-400" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Sign in to your account
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                Access your orders, wishlist, and profile.
              </p>
              <Button
                onClick={handleShowSignIn}
                className="bg-[#0d7377] hover:bg-[#0a5a5e] text-white gap-2"
              >
                <LogOut className="w-4 h-4 rotate-180" />
                Sign In
              </Button>
            </div>
          )
        ) : (
          /* Logged In State */
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                {/* Profile */}
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-[#f0fdfa] rounded-full flex items-center justify-center mx-auto mb-3">
                    <User className="w-10 h-10 text-[#0d7377]" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{userEmail.split('@')[0] || mockUser.name}</h3>
                  <div className="flex items-center justify-center gap-1 text-sm text-gray-500 mt-1">
                    <Mail className="w-3.5 h-3.5" />
                    {userEmail || mockUser.email}
                  </div>
                </div>

                {/* Navigation */}
                <nav className="space-y-1">
                  <button
                    onClick={() => setActiveTab("orders")}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === "orders"
                        ? "bg-[#f0fdfa] text-[#0d7377]"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <ShoppingBag className="w-4 h-4" />
                      My Orders
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="bg-[#0d7377] text-white text-xs px-2 py-0.5 rounded-full">
                        {orders.length}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </button>

                  <button
                    onClick={() => setActiveTab("wishlist")}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === "wishlist"
                        ? "bg-[#f0fdfa] text-[#0d7377]"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Heart className="w-4 h-4" />
                      Wishlist
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="bg-gray-200 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                        {wishlist.length}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </button>
                </nav>

                {/* Sign Out */}
                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 mt-6 text-sm font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Recent Orders */}
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
                  <Link
                    to="/orders"
                    className="text-sm text-[#0d7377] hover:underline"
                  >
                    View All
                  </Link>
                </div>

                {loading ? (
                  <div className="text-center py-8">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-[#0d7377]" />
                    <p className="text-sm text-gray-500">Loading orders...</p>
                  </div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-8">
                    <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">No orders yet</p>
                    <Link to="/shop" className="text-sm text-[#0d7377] hover:underline mt-2 inline-block">
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.slice(0, 3).map((order) => (
                      <div
                        key={order.id}
                        className="p-4 bg-[#d4ede4] rounded-lg"
                      >
                      {/* Order Header */}
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="text-sm font-semibold text-gray-900">
                            {order.id}
                          </p>
                          <p className="text-xs text-gray-500">{order.date}</p>
                        </div>
                        <div className="text-right">
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 bg-blue-100 px-3 py-1 rounded-full mb-1">
                            <CheckCircle className="w-3 h-3" />
                            {order.status}
                          </span>
                        </div>
                      </div>

                      {/* Products List */}
                      <div className="space-y-2 mb-3">
                        {order.products.map((product, idx) => (
                          <div key={idx} className="flex items-center gap-3 bg-white/60 rounded-lg p-2">
                            <img src={product.image} alt={product.name} className="w-10 h-10 rounded object-cover" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                              <p className="text-xs text-gray-500">Qty: {product.qty}</p>
                            </div>
                            <p className="text-sm font-semibold text-gray-900">${product.price.toFixed(2)}</p>
                          </div>
                        ))}
                      </div>

                      {/* Order Total */}
                      <div className="flex items-center justify-between pt-2 border-t border-[#0d7377]/20">
                        <p className="text-xs text-gray-500">{order.items} items</p>
                        <p className="text-sm font-bold text-gray-900">
                          Total: ${order.total.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              </div>

              {/* Wishlist */}
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-gray-900">Wishlist</h2>
                  <Link
                    to="/shop"
                    className="text-sm text-[#0d7377] hover:underline"
                  >
                    Browse More
                  </Link>
                </div>

                {wishlistProducts.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <Heart className="w-12 h-12 text-gray-300 mb-3" />
                    <p className="text-gray-500 text-sm">No items in wishlist</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {wishlistProducts.map((product) => (
                      <div key={product._id || product.id} className="bg-gray-50 rounded-lg p-4">
                        <img 
                          src={product.image || product.imageUrl || "https://placehold.co/100"} 
                          alt={product.name} 
                          className="w-full h-32 object-cover rounded-lg mb-3"
                        />
                        <p className="font-medium text-gray-900 truncate">{product.name}</p>
                        <p className="text-sm text-gray-500">{product.category}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-semibold text-[#0d7377]">${product.discountPrice || product.price}</span>
                          <Link 
                            to={`/shop`}
                            className="text-xs text-[#0d7377] hover:underline"
                          >
                            View
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
