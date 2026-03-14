import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutGrid, Plus, Settings, Bell, Search, MoreVertical, CheckCircle2, AlertCircle,
  ChevronDown, Home, Users, BarChart3, ShoppingCart, Package, FileText, LogOut,
  Edit3, Trash2, Eye, X, Save, ExternalLink,
  Phone, MapPin, CreditCard, Truck, CheckCircle, RefreshCw,
  Percent, DollarSign, TrendingUp, Loader2, Mail, User, Menu, Shield
} from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu.tsx";
import { toast } from "sonner";
import { useCart } from "@/components/providers/cart.tsx";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const API_URL = "http://localhost:5000/api";

// Types
type Order = {
  id: string; customer: string; email: string; phone: string; address: string;
  items: { name: string; qty: number; price: number }[]; total: number;
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
  date: string; paymentMethod: string; paymentStatus?: string; paidAt?: string;
};

// Status configs
const ORDER_STATUS_CONFIG = {
  pending: { label: "Pending", color: "bg-yellow-500" },
  confirmed: { label: "Confirmed", color: "bg-blue-500" },
  processing: { label: "Processing", color: "bg-indigo-500" },
  shipped: { label: "Shipped", color: "bg-purple-500" },
  delivered: { label: "Delivered", color: "bg-green-500" },
  cancelled: { label: "Cancelled", color: "bg-red-500" },
};

const PRODUCT_STATUS_CONFIG = {
  active: { label: "Active", color: "bg-green-500" },
  inactive: { label: "Inactive", color: "bg-gray-500" },
  out_of_stock: { label: "Out of Stock", color: "bg-red-500" },
};

// Sidebar Items - dynamic badges
const getSidebarItems = (productCount: number, orderCount: number, userCount: number, messageCount: number) => [
  { id: "dashboard", icon: LayoutGrid, label: "Dashboard" },
  { id: "products", icon: Package, label: "Products", badge: productCount },
  { id: "orders", icon: ShoppingCart, label: "Orders", badge: orderCount },
  { id: "users", icon: Users, label: "Users", badge: userCount },
  { id: "messages", icon: Mail, label: "Messages", badge: messageCount },
  { id: "analytics", icon: BarChart3, label: "Analytics" },
  { id: "content", icon: FileText, label: "Content" },
  { id: "settings", icon: Settings, label: "Settings" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showWebsitePreview, setShowWebsitePreview] = useState(false);
  const [contentPages, setContentPages] = useState([
    { id: '1', name: "Home Page", icon: Home, desc: "Main landing page with hero section", content: "" },
    { id: '2', name: "About Us", icon: FileText, desc: "Company information and story", content: "" },
    { id: '3', name: "Shop Page", icon: ShoppingCart, desc: "Product listing and filters", content: "" },
    { id: '4', name: "Contact Page", icon: Phone, desc: "Contact form and information", content: "" },
  ]);
  const [showContentModal, setShowContentModal] = useState(false);
  const [editingContent, setEditingContent] = useState(null);
  const [settings, setSettings] = useState([
    { id: '1', name: "Store Information", desc: "Name, address, contact details", icon: Home, value: "" },
    { id: '2', name: "Payment Methods", desc: "Configure payment gateways", icon: CreditCard, value: "" },
    { id: '3', name: "Shipping Options", desc: "Shipping rates and methods", icon: Truck, value: "" },
    { id: '4', name: "Tax Settings", desc: "Tax rates and calculations", icon: Percent, value: "" },
  ]);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [editingSetting, setEditingSetting] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const { items: cartItems, totalItems: cartTotalItems, subtotal: cartSubtotal } = useCart();
  
  // Admin Authentication
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [showLoginModal, setShowLoginModal] = useState(true);

  // Check authentication on mount
  useEffect(() => {
    const adminAuth = localStorage.getItem('adminAuth');
    if (adminAuth === 'true') {
      setIsAuthenticated(true);
      setShowLoginModal(false);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginForm.email === 'admin@healthmeds.com' && loginForm.password === 'admin123') {
      setIsAuthenticated(true);
      localStorage.setItem('adminAuth', 'true');
      localStorage.setItem('adminEmail', loginForm.email);
      setShowLoginModal(false);
      toast.success('Welcome back, Admin!');
    } else {
      toast.error('Invalid email or password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminAuth');
    localStorage.removeItem('adminEmail');
    setShowLoginModal(true);
    toast.success('Logged out successfully');
  };
  
  // Fetch data from API
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Fetch products
      const productsRes = await fetch(`${API_URL}/products`);
      const productsData = await productsRes.json();
      setProducts(productsData);

      // Fetch orders
      const ordersRes = await fetch(`${API_URL}/orders`);
      const ordersData = await ordersRes.json();
      
      // Process orders to ensure they have customer info
      const processedOrders = ordersData.map((o: any) => ({
        ...o,
        id: o._id || o.id,
        customer: o.customer || o.shippingAddress?.firstName || 'Guest Customer',
        email: o.email || o.shippingAddress?.email || 'no-email@example.com',
        paymentStatus: o.paymentStatus || 'success',
        paidAt: o.paidAt || o.createdAt,
      }));
      setOrders(processedOrders);

      // Fetch users with their order stats
      const usersRes = await fetch(`${API_URL}/users`);
      const usersData = await usersRes.json();
      
      let finalUsers = usersData.map((u: any) => ({
        ...u,
        id: u._id // Standardize ID
      }));

      // If no users found in DB, extract them from orders
      if (finalUsers.length === 0 && processedOrders.length > 0) {
        const userMap = new Map();
        processedOrders.forEach((order: any) => {
          const email = order.email || order.shippingAddress?.email;
          const name = order.customer || order.shippingAddress?.firstName || (email ? email.split('@')[0] : 'Guest');
          
          if (email && !userMap.has(email)) {
            userMap.set(email, {
              id: order.userId || `guest-${email}`,
              name: name,
              email: email,
              role: 'customer',
              status: 'active',
              createdAt: order.createdAt || order.date
            });
          }
        });
        finalUsers = Array.from(userMap.values());
      }
      
      setUsers(finalUsers);

      // Fetch messages
      try {
        const messagesRes = await fetch(`${API_URL}/messages`);
        if (messagesRes.ok) {
          const messagesData = await messagesRes.json();
          setMessages(messagesData.map((m: any) => ({ ...m, id: m._id })));
        }
      } catch (e) {
        console.error("Failed to fetch messages:", e);
      }
    } catch (error) {
      toast.error("Failed to fetch data from server");
    } finally {
      setLoading(false);
    }
  };
  
  // Convert cart items to an order
  const cartOrder: Order | null = cartItems.length > 0 ? {
    id: "CART-" + Date.now().toString().slice(-6),
    customer: "Current Shopping",
    email: "customer@example.com",
    phone: "N/A",
    address: "Cart - Not checked out yet",
    items: cartItems.map(item => ({
      name: item.product.name,
      qty: item.quantity,
      price: item.product.discountPrice ?? item.product.price
    })),
    total: cartSubtotal,
    status: "pending",
    date: new Date().toISOString().split('T')[0],
    paymentMethod: "Pending"
  } : null;

  const stats = {
    totalProducts: products.length, totalOrders: orders.length, totalUsers: users.length,
    totalRevenue: orders.reduce((sum, o) => sum + o.total, 0), pendingOrders: orders.filter(o => o.status === "pending").length,
    lowStockProducts: products.filter(p => p.stock < 50).length,
  };

  const filteredProducts = products.filter(p => (p.name || '').toLowerCase().includes((searchQuery || '').toLowerCase()) || (p.category || '').toLowerCase().includes((searchQuery || '').toLowerCase()));
  const filteredOrders = orders.filter(o => (o.customer || '').toLowerCase().includes((searchQuery || '').toLowerCase()) || ((o.id || o._id || '').toString().toLowerCase().includes((searchQuery || '').toLowerCase())));
  const filteredUsers = users.filter(u => (u.name || '').toLowerCase().includes((searchQuery || '').toLowerCase()) || (u.email || '').toLowerCase().includes((searchQuery || '').toLowerCase()));

  const handleDeleteProduct = async (id) => { 
    if (!confirm("Are you sure you want to delete this product?")) {
      return;
    }
    try {
      const res = await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts(products.filter(p => p._id !== id && p.id !== id));
        toast.success("Product deleted");
      } else {
        toast.error("Failed to delete product");
      }
    } catch (error) {
      toast.error("Network error");
    }
  };

  const handleDeleteUser = async (id) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await fetch(`${API_URL}/users/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setUsers(users.filter(u => u._id !== id && u.id !== id));
        toast.success("User deleted");
      } else {
        toast.error("Failed to delete user");
      }
    } catch (error) {
      toast.error("Network error");
    }
  };

  const handleSaveUser = async (userData) => {
    try {
      if (editingUser) {
        const res = await fetch(`${API_URL}/users/${editingUser._id || editingUser.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData)
        });
        if (res.ok) {
          const updated = await res.json();
          setUsers(users.map(u => (u._id === editingUser._id || u.id === editingUser.id) ? updated : u));
          toast.success("User updated");
        }
      } else {
        const res = await fetch(`${API_URL}/users`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData)
        });
        if (res.ok) {
          const newUser = await res.json();
          setUsers([...users, newUser]);
          toast.success("User created");
        }
      }
      setShowUserModal(false);
      setEditingUser(null);
    } catch (error) {
      toast.error("Failed to save user");
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`${API_URL}/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        setOrders(orders.map(o => (o._id === orderId || o.id === orderId) ? { ...o, status: newStatus } : o));
        toast.success(`Order ${orderId} updated`);
      } else {
        toast.error("Failed to update order");
      }
    } catch (error) {
      toast.error("Network error");
    }
  };

  const handleSaveProduct = async (product) => {
    try {
      if (editingProduct) {
        const res = await fetch(`${API_URL}/products/${editingProduct._id || editingProduct.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(product)
        });
        if (res.ok) {
          const updated = await res.json();
          setProducts(products.map(p => (p._id === editingProduct._id || p.id === editingProduct.id) ? updated : p));
          toast.success("Product updated");
        }
      } else {
        const res = await fetch(`${API_URL}/products`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(product)
        });
        if (res.ok) {
          const newProduct = await res.json();
          setProducts([...products, newProduct]);
          toast.success("Product added");
        }
      }
      setShowProductModal(false);
      setEditingProduct(null);
    } catch (error) {
      toast.error("Failed to save product");
    }
  };

  const handleSaveProductWithFile = async (formDataToSend: FormData) => { 
    try {
      const url = editingProduct 
        ? `${API_URL}/products/${editingProduct._id || editingProduct.id}`
        : `${API_URL}/products`;
      const method = editingProduct ? 'PUT' : 'POST';
      
      console.log("Saving product with status:", formDataToSend.get('status'));
      
      const res = await fetch(url, {
        method: method,
        body: formDataToSend
      });
      
      if (res.ok) {
        const data = await res.json();
        console.log("Product saved:", data);
        if (editingProduct) {
          setProducts(products.map(p => (p._id === editingProduct._id || p.id === editingProduct.id) ? data : p));
          toast.success("Product updated");
        } else {
          setProducts([...products, data]);
          toast.success("Product added");
        }
        setShowProductModal(false);
        setEditingProduct(null);
        // Refresh products to ensure latest data
        await fetchData();
      } else {
        const errorData = await res.json();
        console.error("Failed to save:", errorData);
        toast.error("Failed to save product");
      }
    } catch (error) {
      console.error("Network error:", error);
      toast.error("Network error");
    }
  };

  const UserModal = () => {
    const [formValues, setFormValues] = useState(editingUser || { name: '', email: '', role: 'customer', status: 'active' });

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white border border-gray-200 rounded-2xl w-full max-w-lg shadow-xl">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">{editingUser ? "Edit User" : "Add User"}</h3>
            <Button size="icon" variant="ghost" onClick={() => setShowUserModal(false)} className="text-gray-500 hover:text-gray-900"><X className="w-5 h-5" /></Button>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Full Name</label>
              <Input value={formValues.name} onChange={(e) => setFormValues({ ...formValues, name: e.target.value })} className="bg-gray-50 border-gray-200 text-gray-900" placeholder="Enter full name" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Email</label>
              <Input value={formValues.email} onChange={(e) => setFormValues({ ...formValues, email: e.target.value })} className="bg-gray-50 border-gray-200 text-gray-900" placeholder="Enter email" type="email" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Role</label>
                <select value={formValues.role} onChange={(e) => setFormValues({ ...formValues, role: e.target.value })} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900">
                  <option value="customer">Customer</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Status</label>
                <select value={formValues.status} onChange={(e) => setFormValues({ ...formValues, status: e.target.value })} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
            {!editingUser && (
              <div>
                <label className="block text-sm text-gray-600 mb-1">Password</label>
                <Input value={formValues.password || ''} onChange={(e) => setFormValues({ ...formValues, password: e.target.value })} className="bg-gray-50 border-gray-200 text-gray-900" placeholder="Enter password" type="password" />
              </div>
            )}
          </div>
          <div className="p-6 border-t border-gray-200 flex gap-3">
            <Button variant="outline" className="flex-1 border-gray-200 text-gray-700 hover:bg-gray-50" onClick={() => setShowUserModal(false)}>Cancel</Button>
            <Button className="flex-1 bg-[#0d7377] hover:bg-[#0a5a5e] text-white" onClick={() => handleSaveUser(formValues)}><Save className="w-4 h-4 mr-2" />Save</Button>
          </div>
        </motion.div>
      </div>
    );
  };

  const ProductModal = () => {
    const [formValues, setFormValues] = useState<Partial<Product>>(editingProduct || {});
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string>(editingProduct?.image || "");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async () => {
    const formDataToSend = new FormData();
    formDataToSend.append('name', formValues.name || '');
    formDataToSend.append('category', formValues.category || '');
    formDataToSend.append('stock', String(formValues.stock || 0));
    formDataToSend.append('price', String(formValues.price || 0));
    formDataToSend.append('discountPrice', String(formValues.discountPrice || ''));
    formDataToSend.append('description', formValues.description || '');
    // Ensure status is explicitly sent, defaulting to 'active' if not set
    const statusToSave = formValues.status || 'active';
    formDataToSend.append('status', statusToSave);
    
    console.log("Submitting form with status:", statusToSave);
    
    if (selectedFile) {
      formDataToSend.append('image', selectedFile);
    }
    await handleSaveProductWithFile(formDataToSend);
  };
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white border border-gray-200 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-auto shadow-xl">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">{editingProduct ? "Edit Product" : "Add Product"}</h3>
            <Button size="icon" variant="ghost" onClick={() => setShowProductModal(false)} className="text-gray-500 hover:text-gray-900"><X className="w-5 h-5" /></Button>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Product Name</label>
              <Input value={formValues.name || ""} onChange={(e) => setFormValues({ ...formValues, name: e.target.value })} className="bg-gray-50 border-gray-200 text-gray-900" placeholder="Enter product name" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Category</label>
                <select value={formValues.category || ""} onChange={(e) => setFormValues({ ...formValues, category: e.target.value })} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0d7377]">
                  <option value="">Select Category</option>
                  <option value="Pain Relief">Pain Relief</option>
                  <option value="Vitamins & Supplements">Vitamins & Supplements</option>
                  <option value="Cold & Flu">Cold & Flu</option>
                  <option value="Diabetes Care">Diabetes Care</option>
                  <option value="Heart Health">Heart Health</option>
                  <option value="Skin Care">Skin Care</option>
                  <option value="Baby Care">Baby Care</option>
                  <option value="Personal Care">Personal Care</option>
                  <option value="Eye Care">Eye Care</option>
                  <option value="First Aid">First Aid</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Stock</label>
                <Input type="number" value={formValues.stock || ""} onChange={(e) => setFormValues({ ...formValues, stock: parseInt(e.target.value) })} className="bg-gray-50 border-gray-200 text-gray-900" placeholder="Stock" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Price</label>
                <Input type="number" step="0.01" value={formValues.price || ""} onChange={(e) => setFormValues({ ...formValues, price: parseFloat(e.target.value) })} className="bg-gray-50 border-gray-200 text-gray-900" placeholder="$0.00" />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Discount Price</label>
                <Input type="number" step="0.01" value={formValues.discountPrice || ""} onChange={(e) => setFormValues({ ...formValues, discountPrice: e.target.value ? parseFloat(e.target.value) : undefined })} className="bg-gray-50 border-gray-200 text-gray-900" placeholder="$0.00" />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Product Image</label>
              <div className="flex items-center gap-4">
                {previewUrl && (
                  <img src={previewUrl} alt="Preview" className="w-20 h-20 rounded-lg object-cover border border-gray-200" />
                )}
                <div className="flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#0d7377] file:text-white hover:file:bg-[#0a5a5e]"
                  />
                  <p className="text-xs text-gray-500 mt-1">Or enter URL below</p>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Product Image URL (optional)</label>
              <Input value={formValues.image || ""} onChange={(e) => { setFormValues({ ...formValues, image: e.target.value }); setPreviewUrl(e.target.value); }} className="bg-gray-50 border-gray-200 text-gray-900" placeholder="https://example.com/image.jpg" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Description</label>
              <textarea value={formValues.description || ""} onChange={(e) => setFormValues({ ...formValues, description: e.target.value })} className="w-full h-24 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-[#0d7377]" placeholder="Description" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Status</label>
              <select value={formValues.status || "active"} onChange={(e) => setFormValues({ ...formValues, status: e.target.value as Product["status"] })} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0d7377]">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>
            </div>
          </div>
          <div className="p-6 border-t border-gray-200 flex gap-3">
            <Button variant="outline" className="flex-1 border-gray-200 text-gray-700 hover:bg-gray-50" onClick={() => setShowProductModal(false)}>Cancel</Button>
            <Button className="flex-1 bg-[#0d7377] hover:bg-[#0a5a5e] text-white" onClick={handleSubmit}><Save className="w-4 h-4 mr-2" />Save</Button>
          </div>
        </motion.div>
      </div>
    );
  };

  // Dashboard stats cards - responsive grid
  const renderDashboard = () => (
    <div className="space-y-4 lg:space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {[
          { label: "Products", value: stats.totalProducts, icon: Package, color: "bg-[#0d7377]/10 text-[#0d7377]" },
          { label: "Orders", value: stats.totalOrders, icon: ShoppingCart, color: "bg-blue-50 text-blue-600" },
          { label: "Users", value: stats.totalUsers, icon: Users, color: "bg-purple-50 text-purple-600" },
          { label: "Revenue", value: `$${stats.totalRevenue.toFixed(2)}`, icon: DollarSign, color: "bg-green-50 text-green-600" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white border border-gray-100 rounded-xl lg:rounded-2xl p-3 lg:p-5 cursor-pointer hover:shadow-md transition-all" onClick={() => setActiveTab(stat.label.toLowerCase())}>
            <div className={`w-8 h-8 lg:w-10 lg:h-10 ${stat.color} rounded-lg lg:rounded-xl flex items-center justify-center mb-2 lg:mb-4`}><stat.icon className="w-4 h-4 lg:w-5 lg:h-5" /></div>
            <p className="text-lg lg:text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs lg:text-sm text-gray-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4">
        <button onClick={() => { setEditingProduct(null); setShowProductModal(true); }} className="bg-[#0d7377] rounded-xl lg:rounded-2xl p-4 lg:p-6 text-left hover:bg-[#0a5a5e] transition-all text-white">
          <Plus className="w-6 h-6 lg:w-8 lg:h-8 mb-2 lg:mb-3" />
          <p className="font-semibold text-sm lg:text-base">Add Product</p>
          <p className="text-xs lg:text-sm text-white/70 hidden sm:block">Create new product</p>
        </button>
        <button onClick={() => setShowWebsitePreview(true)} className="bg-blue-500 rounded-xl lg:rounded-2xl p-4 lg:p-6 text-left hover:bg-blue-600 transition-all text-white">
          <Eye className="w-6 h-6 lg:w-8 lg:h-8 mb-2 lg:mb-3" />
          <p className="font-semibold text-sm lg:text-base">View Website</p>
          <p className="text-xs lg:text-sm text-white/70 hidden sm:block">Preview store</p>
        </button>
        <button onClick={() => setActiveTab("orders")} className="bg-purple-500 rounded-xl lg:rounded-2xl p-4 lg:p-6 text-left hover:bg-purple-600 transition-all text-white">
          <RefreshCw className="w-6 h-6 lg:w-8 lg:h-8 mb-2 lg:mb-3" />
          <p className="font-semibold text-sm lg:text-base">Pending Orders</p>
          <p className="text-xs lg:text-sm text-white/70">{stats.pendingOrders} pending</p>
        </button>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h2 className="text-xl lg:text-2xl font-bold text-gray-900">Products</h2><p className="text-sm text-gray-500">Manage your product catalog</p></div>
        <div className="flex items-center gap-2 lg:gap-3">
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search products..." className="pl-10 w-full sm:w-64 bg-white border-gray-200 text-gray-900" />
          </div>
          <Button onClick={() => { setEditingProduct(null); setShowProductModal(true); }} className="bg-[#0d7377] hover:bg-[#0a5a5e] text-white whitespace-nowrap"><Plus className="w-4 h-4 mr-1 lg:mr-2" /><span className="hidden sm:inline">Add Product</span><span className="sm:hidden">Add</span></Button>
        </div>
      </div>
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead className="bg-gray-50"><tr className="text-left text-sm text-gray-600"><th className="p-4">Product</th><th className="p-4">Category</th><th className="p-4">Price</th><th className="p-4">Stock</th><th className="p-4">Status</th><th className="p-4">Actions</th></tr></thead>
          <tbody className="divide-y divide-gray-100">
            {filteredProducts.map(p => (
              <tr key={p._id || p.id} className="hover:bg-gray-50/50">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={p.image || "/placeholder-medicine.jpg"} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <p className="font-medium text-gray-900">{p.name || 'Unnamed Product'}</p>
                      <p className="text-xs text-gray-500">{p.reviews || 0} reviews • {p.rating || 0}★</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-gray-600">{p.category || 'Uncategorized'}</td>
                <td className="p-4">
                  {p.discountPrice ? (
                    <div>
                      <span className="font-semibold text-gray-900">${p.discountPrice}</span>
                      <span className="text-sm text-gray-400 line-through ml-2">${p.price}</span>
                    </div>
                  ) : (
                    <span className="font-semibold text-gray-900">${p.price || 0}</span>
                  )}
                </td>
                <td className="p-4">
                  <span className={(p.stock || 0) < 50 ? "text-red-500" : "text-gray-600"}>{p.stock || 0} units</span>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs text-white ${PRODUCT_STATUS_CONFIG[p.status || 'active']?.color || 'bg-gray-500'}`}>
                    {PRODUCT_STATUS_CONFIG[p.status || 'active']?.label || (p.status || 'active')}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <Button size="icon" variant="ghost" className="text-blue-600 hover:bg-blue-50" onClick={() => { setEditingProduct(p); setShowProductModal(true); }}>
                      <Edit3 className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="text-red-600 hover:bg-red-50" onClick={() => handleDeleteProduct(p._id || p.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h2 className="text-xl lg:text-2xl font-bold text-gray-900">Orders</h2><p className="text-sm text-gray-500">Manage customer orders</p></div>
        <div className="relative w-full sm:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search orders..." className="pl-10 w-full sm:w-64 bg-white border-gray-200 text-gray-900" />
        </div>
      </div>
      
      {/* Cart Order - Shopping in Progress */}
      {cartOrder && (
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{cartOrder.id}</p>
                <p className="text-sm text-yellow-600 font-medium">🛒 Current Shopping Cart</p>
                <p className="text-xs text-gray-500">{cartOrder.items.length} items • Not checked out yet</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-sm text-white bg-yellow-500">In Cart</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="bg-white rounded-xl p-3 border border-yellow-200">
              <p className="text-xs text-gray-500 mb-1">Items</p>
              <p className="font-medium text-gray-900">{cartOrder.items.length} products</p>
            </div>
            <div className="bg-white rounded-xl p-3 border border-yellow-200">
              <p className="text-xs text-gray-500 mb-1">Total</p>
              <p className="font-medium text-gray-900">${cartOrder.total.toFixed(2)}</p>
            </div>
            <div className="bg-white rounded-xl p-3 border border-yellow-200">
              <p className="text-xs text-gray-500 mb-1">Quantity</p>
              <p className="font-medium text-gray-900">{cartTotalItems} units</p>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700">Cart Items:</p>
            {cartOrder.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-white rounded-lg p-2 border border-yellow-100">
                <div className="w-8 h-8 bg-yellow-100 rounded flex items-center justify-center">
                  <Package className="w-4 h-4 text-yellow-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{item.name}</p>
                </div>
                <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                <p className="text-sm font-semibold text-gray-900">${(item.qty * item.price).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      
      <div className="grid gap-4">
        {filteredOrders.map(o => (
          <div key={o.id} className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#0d7377]/10 rounded-xl flex items-center justify-center">
                  <Package className="w-6 h-6 text-[#0d7377]" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{o.id}</p>
                  <p className="text-sm text-gray-500">{o.customer} • {o.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-sm text-white ${ORDER_STATUS_CONFIG[o.status].color}`}>{ORDER_STATUS_CONFIG[o.status].label}</span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="text-gray-500 hover:text-gray-900"><MoreVertical className="w-5 h-5" /></Button></DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-white border-gray-200">
                    {Object.keys(ORDER_STATUS_CONFIG).map(s => <DropdownMenuItem key={s} onClick={() => handleUpdateOrderStatus(o.id || o._id, s as Order["status"])} className="text-gray-700 hover:bg-gray-50">Set {ORDER_STATUS_CONFIG[s as keyof typeof ORDER_STATUS_CONFIG].label}</DropdownMenuItem>)}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="bg-gray-50 rounded-xl p-3"><p className="text-xs text-gray-500 mb-1">Items</p><p className="font-medium text-gray-900">{o.items.length} products</p></div>
              <div className="bg-gray-50 rounded-xl p-3"><p className="text-xs text-gray-500 mb-1">Total</p><p className="font-medium text-gray-900">${o.total.toFixed(2)}</p></div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Payment</p>
                <div className="flex items-center gap-2">
                  <p className="font-medium text-gray-900">{o.paymentMethod}</p>
                  {/* Payment Status Badge */}
                  {(o.paymentStatus === 'success' || !o.paymentStatus) && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      ✓ Paid
                    </span>
                  )}
                  {o.paymentStatus === 'pending' && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
                      ⏳ Pending
                    </span>
                  )}
                  {o.paymentStatus === 'failed' && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">
                      ✗ Failed
                    </span>
                  )}
                </div>
                {o.paidAt && (
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(o.paidAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
            
            {/* Display Product Names */}
            <div className="space-y-2 mb-4">
              {o.items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm bg-gray-50/50 p-2 rounded-lg border border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white rounded border border-gray-100 flex items-center justify-center overflow-hidden">
                      {item.productImage ? (
                        <img src={item.productImage} alt={item.productName || item.name} className="w-full h-full object-cover" />
                      ) : (
                        <Package className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                    <span className="font-medium text-gray-900">{item.productName || item.name}</span>
                  </div>
                  <div className="text-gray-500 text-xs">
                    Qty: {item.quantity || item.qty} • ${((item.price || 0)).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MapPin className="w-4 h-4" />
              <span>{o.address}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderUsers = () => {
    // Separate registered users from guest customers
    const registeredUsers = filteredUsers.filter(u => u.isRegistered !== false);
    const guestCustomers = filteredUsers.filter(u => u.isRegistered === false);
    
    // Calculate stats for registered users
    const activeUsers = registeredUsers.filter(u => u.status === 'active').length;
    const adminUsers = registeredUsers.filter(u => u.role === 'admin').length;
    const totalUserSpent = orders
      .filter(o => o.userId && registeredUsers.some(u => u._id === o.userId || u.id === o.userId))
      .reduce((sum, o) => sum + (o.total || 0), 0);
    
    return (
    <div className="space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Users</h2>
          <p className="text-sm text-gray-500">
            {registeredUsers.length > 0 
              ? `${registeredUsers.length} registered users${guestCustomers.length > 0 ? ` + ${guestCustomers.length} guest customers` : ''}`
              : guestCustomers.length > 0 
                ? `${guestCustomers.length} guest customers (no registered users yet)`
                : 'Manage user accounts'
            }
          </p>
        </div>
        <div className="flex items-center gap-2 lg:gap-3">
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search users..." className="pl-10 w-full sm:w-64 bg-white border-gray-200 text-gray-900" />
          </div>
          <Button onClick={() => { setEditingUser(null); setShowUserModal(true); }} className="bg-[#0d7377] hover:bg-[#0a5a5e] text-white whitespace-nowrap"><Plus className="w-4 h-4 mr-1 lg:mr-2" /><span className="hidden sm:inline">Add User</span><span className="sm:hidden">Add</span></Button>
        </div>
      </div>
      
      {/* User Stats Cards */}
      {registeredUsers.length > 0 && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          <div className="bg-white border border-gray-100 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{registeredUsers.length}</p>
                <p className="text-xs text-gray-500">Total Users</p>
              </div>
            </div>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{activeUsers}</p>
                <p className="text-xs text-gray-500">Active Users</p>
              </div>
            </div>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{adminUsers}</p>
                <p className="text-xs text-gray-500">Admin Users</p>
              </div>
            </div>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">${totalUserSpent.toFixed(2)}</p>
                <p className="text-xs text-gray-500">Total Spent</p>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Registered Users Section */}
      {registeredUsers.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs lg:text-sm font-semibold text-gray-700 uppercase tracking-wide">Registered Users</h3>
          <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead className="bg-gray-50"><tr className="text-left text-sm text-gray-600"><th className="p-4">User</th><th className="p-4">Role</th><th className="p-4">Orders</th><th className="p-4">Total Spent</th><th className="p-4">Status</th><th className="p-4">Actions</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                {registeredUsers.map(u => {
                  const userOrders = orders.filter(o => o.userId === (u._id || u.id) || o.customer?.includes(u.name));
                  const userSpent = userOrders.reduce((sum, o) => sum + (o.total || 0), 0);
                  
                  return (
                    <tr key={u._id || u.id} className="hover:bg-gray-50/50">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#0d7377]/10 rounded-full flex items-center justify-center">
                            <span className="font-semibold text-[#0d7377]">{(u.name || 'U').charAt(0).toUpperCase()}</span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{u.name || 'Unknown User'}</p>
                            <p className="text-xs text-gray-500">{u.email || 'No email'}</p>
                            {u.phone && <p className="text-xs text-gray-400">{u.phone}</p>}
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${u.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}>
                          {u.role || 'customer'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-600 font-medium">{userOrders.length}</span>
                          {userOrders.length > 0 && (
                            <span className="text-xs text-gray-400">orders</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-600 font-medium">${userSpent.toFixed(2)}</span>
                          {userSpent > 0 && (
                            <span className="text-xs text-green-600">spent</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium text-white ${u.status === "active" ? "bg-green-500" : "bg-gray-500"}`}>
                          {u.status || 'active'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <Button size="icon" variant="ghost" className="text-blue-600 hover:bg-blue-50" onClick={() => { setEditingUser(u); setShowUserModal(true); }}>
                            <Edit3 className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="text-red-600 hover:bg-red-50" onClick={() => handleDeleteUser(u._id || u.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {/* Guest Customers Section */}
      {guestCustomers.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs lg:text-sm font-semibold text-gray-500 uppercase tracking-wide">Guest Customers (Checkout without account)</h3>
          <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead className="bg-gray-50"><tr className="text-left text-sm text-gray-600"><th className="p-4">Customer</th><th className="p-4">Type</th><th className="p-4">Orders</th><th className="p-4">Total Spent</th><th className="p-4">Status</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                {guestCustomers.map(u => (
                  <tr key={u._id || u.id} className="hover:bg-gray-50/50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                          <span className="font-semibold text-gray-500">{(u.name || 'G').charAt(0)}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-700">{u.name || 'Guest'}</p>
                          <p className="text-xs text-gray-400">{u.email || 'No email'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-700">
                        Guest
                      </span>
                    </td>
                    <td className="p-4 text-gray-600">
                      {orders.filter(o => o.userId === (u._id || u.id) || o.customer?.includes(u.name) || o.email === u.email).length}
                    </td>
                    <td className="p-4 text-gray-600">
                      ${orders
                        .filter(o => o.userId === (u._id || u.id) || o.customer?.includes(u.name) || o.email === u.email)
                        .reduce((sum, o) => sum + (o.total || 0), 0)
                        .toFixed(2)}
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-1 rounded-full text-xs bg-gray-200 text-gray-600">
                        Guest Checkout
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {/* No Users Message */}
      {registeredUsers.length === 0 && guestCustomers.length === 0 && (
        <div className="bg-white border border-gray-100 rounded-2xl p-8 lg:p-12 text-center">
          <Users className="w-10 h-10 lg:w-12 lg:h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-sm lg:text-base">No users found</p>
          <p className="text-xs lg:text-sm text-gray-400 mt-2">Registered users will appear here</p>
        </div>
      )}
    </div>
  );
  };

  const handleUpdateMessageStatus = async (id, status) => {
    try {
      const res = await fetch(`${API_URL}/messages/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        toast.success(`Message marked as ${status}`);
        await fetchData();
      }
    } catch (error) {
      toast.error("Failed to update message");
    }
  };

  const handleSaveContent = async (contentData) => {
    try {
      if (editingContent) {
        setContentPages(contentPages.map(p => p.id === editingContent.id ? { ...contentData, id: editingContent.id } : p));
        toast.success("Content updated");
      } else {
        const newId = (Math.max(...contentPages.map(p => parseInt(p.id))) + 1).toString();
        setContentPages([...contentPages, { ...contentData, id: newId }]);
        toast.success("Content added");
      }
      setShowContentModal(false);
      setEditingContent(null);
    } catch (error) {
      toast.error("Failed to save content");
    }
  };

  const handleDeleteContent = async (id) => {
    if (!confirm("Are you sure you want to delete this page?")) return;
    try {
      setContentPages(contentPages.filter(p => p.id !== id));
      toast.success("Content deleted");
    } catch (error) {
      toast.error("Failed to delete content");
    }
  };

  const handleSaveSetting = async (settingData) => {
    try {
      if (editingSetting) {
        setSettings(settings.map(s => s.id === editingSetting.id ? { ...settingData, id: editingSetting.id } : s));
        toast.success("Setting updated");
      } else {
        const newId = (Math.max(...settings.map(s => parseInt(s.id))) + 1).toString();
        setSettings([...settings, { ...settingData, id: newId }]);
        toast.success("Setting added");
      }
      setShowSettingsModal(false);
      setEditingSetting(null);
    } catch (error) {
      toast.error("Failed to save setting");
    }
  };

  const handleDeleteSetting = async (id) => {
    if (!confirm("Are you sure you want to delete this setting?")) return;
    try {
      setSettings(settings.filter(s => s.id !== id));
      toast.success("Setting deleted");
    } catch (error) {
      toast.error("Failed to delete setting");
    }
  };

  const renderMessages = () => (
    <div className="space-y-4 lg:space-y-6">
      <div>
        <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Customer Messages</h2>
        <p className="text-sm text-gray-500">View and respond to customer inquiries from the contact form</p>
      </div>
      <div className="grid gap-3 lg:gap-4">
        {messages.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-2xl p-8 lg:p-12 text-center">
            <Mail className="w-10 h-10 lg:w-12 lg:h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-sm lg:text-base">No messages yet</p>
          </div>
        ) : (
          messages.map((m) => (
            <div key={m.id} className={cn("bg-white border rounded-xl lg:rounded-2xl p-4 lg:p-6 transition-all hover:shadow-md", m.status === 'unread' ? "border-[#0d7377] bg-[#0d7377]/5" : "border-gray-100")}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", m.status === 'unread' ? "bg-[#0d7377] text-white" : "bg-gray-100 text-gray-500")}>
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-900">{m.fullName}</p>
                      {m.status === 'unread' && <span className="bg-[#0d7377] text-white text-[10px] px-2 py-0.5 rounded-full uppercase font-bold">New</span>}
                    </div>
                    <p className="text-sm text-gray-500">{m.email} • {new Date(m.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <select 
                    value={m.status} 
                    onChange={(e) => handleUpdateMessageStatus(m.id, e.target.value)}
                    className="text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#0d7377]"
                  >
                    <option value="unread">Unread</option>
                    <option value="read">Read</option>
                    <option value="replied">Replied</option>
                  </select>
                  <Button size="icon" variant="ghost" className="text-red-500 hover:bg-red-50" onClick={async () => {
                    if (confirm("Delete this message?")) {
                      await fetch(`${API_URL}/messages/${m.id}`, { method: 'DELETE' });
                      await fetchData();
                    }
                  }}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="bg-white/50 rounded-xl p-4 border border-gray-100">
                <p className="text-xs font-bold text-[#0d7377] uppercase mb-1">{m.subject}</p>
                <p className="text-sm text-gray-700 whitespace-pre-wrap">{m.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  const ContentModal = () => {
    const [formValues, setFormValues] = useState(editingContent || { name: '', desc: '', content: '', icon: FileText });

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white border border-gray-200 rounded-2xl w-full max-w-lg shadow-xl">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">{editingContent ? "Edit Page" : "Add Page"}</h3>
            <Button size="icon" variant="ghost" onClick={() => setShowContentModal(false)} className="text-gray-500 hover:text-gray-900"><X className="w-5 h-5" /></Button>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Page Name</label>
              <Input value={formValues.name} onChange={(e) => setFormValues({ ...formValues, name: e.target.value })} className="bg-gray-50 border-gray-200 text-gray-900" placeholder="Enter page name" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Description</label>
              <Input value={formValues.desc} onChange={(e) => setFormValues({ ...formValues, desc: e.target.value })} className="bg-gray-50 border-gray-200 text-gray-900" placeholder="Enter description" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Page Content (HTML)</label>
              <textarea value={formValues.content} onChange={(e) => setFormValues({ ...formValues, content: e.target.value })} className="w-full h-32 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 resize-none" placeholder="<h1>Welcome</h1><p>Page content here...</p>" />
            </div>
          </div>
          <div className="p-6 border-t border-gray-200 flex gap-3">
            <Button variant="outline" className="flex-1 border-gray-200 text-gray-700 hover:bg-gray-50" onClick={() => setShowContentModal(false)}>Cancel</Button>
            <Button className="flex-1 bg-[#0d7377] hover:bg-[#0a5a5e] text-white" onClick={() => handleSaveContent(formValues)}><Save className="w-4 h-4 mr-2" />Save</Button>
          </div>
        </motion.div>
      </div>
    );
  };

  const renderContent = () => (
    <div className="space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h2 className="text-xl lg:text-2xl font-bold text-gray-900">Website Content</h2><p className="text-sm text-gray-500">Manage pages and content</p></div>
        <Button onClick={() => { setEditingContent(null); setShowContentModal(true); }} className="bg-[#0d7377] hover:bg-[#0a5a5e] text-white whitespace-nowrap"><Plus className="w-4 h-4 mr-1 lg:mr-2" /><span className="hidden sm:inline">Add Page</span><span className="sm:hidden">Add</span></Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
        {contentPages.map(page => (
          <div key={page.id} className="bg-white border border-gray-100 rounded-xl lg:rounded-2xl p-4 lg:p-5 hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-3 lg:mb-4">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-[#0d7377]/10 rounded-xl flex items-center justify-center">
                <page.icon className="w-5 h-5 lg:w-6 lg:h-6 text-[#0d7377]" />
              </div>
              <div className="flex gap-1 lg:gap-2">
                <Button size="icon" variant="ghost" className="text-blue-600 hover:bg-blue-50 w-8 h-8 lg:w-10 lg:h-10" onClick={() => { setEditingContent(page); setShowContentModal(true); }}>
                  <Edit3 className="w-4 h-4" />
                </Button>
                <Button size="icon" variant="ghost" className="text-red-600 hover:bg-red-50 w-8 h-8 lg:w-10 lg:h-10" onClick={() => handleDeleteContent(page.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 text-sm lg:text-base mb-1">{page.name}</h3>
            <p className="text-xs lg:text-sm text-gray-500">{page.desc}</p>
            {page.content && <p className="text-xs text-green-600 mt-2">✓ Content added</p>}
          </div>
        ))}
      </div>
    </div>
  );

  const SettingsModal = () => {
    const [formValues, setFormValues] = useState(editingSetting || { name: '', desc: '', value: '', icon: Home });

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white border border-gray-200 rounded-2xl w-full max-w-lg shadow-xl">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">{editingSetting ? "Edit Setting" : "Add Setting"}</h3>
            <Button size="icon" variant="ghost" onClick={() => setShowSettingsModal(false)} className="text-gray-500 hover:text-gray-900"><X className="w-5 h-5" /></Button>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Setting Name</label>
              <Input value={formValues.name} onChange={(e) => setFormValues({ ...formValues, name: e.target.value })} className="bg-gray-50 border-gray-200 text-gray-900" placeholder="Enter setting name" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Description</label>
              <Input value={formValues.desc} onChange={(e) => setFormValues({ ...formValues, desc: e.target.value })} className="bg-gray-50 border-gray-200 text-gray-900" placeholder="Enter description" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Setting Value</label>
              <textarea value={formValues.value} onChange={(e) => setFormValues({ ...formValues, value: e.target.value })} className="w-full h-24 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 resize-none" placeholder="Enter configuration value..." />
            </div>
          </div>
          <div className="p-6 border-t border-gray-200 flex gap-3">
            <Button variant="outline" className="flex-1 border-gray-200 text-gray-700 hover:bg-gray-50" onClick={() => setShowSettingsModal(false)}>Cancel</Button>
            <Button className="flex-1 bg-[#0d7377] hover:bg-[#0a5a5e] text-white" onClick={() => handleSaveSetting(formValues)}><Save className="w-4 h-4 mr-2" />Save</Button>
          </div>
        </motion.div>
      </div>
    );
  };

  const renderSettings = () => (
    <div className="space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h2 className="text-xl lg:text-2xl font-bold text-gray-900">Settings</h2><p className="text-sm text-gray-500">Configure your store settings</p></div>
        <Button onClick={() => { setEditingSetting(null); setShowSettingsModal(true); }} className="bg-[#0d7377] hover:bg-[#0a5a5e] text-white whitespace-nowrap"><Plus className="w-4 h-4 mr-1 lg:mr-2" /><span className="hidden sm:inline">Add Setting</span><span className="sm:hidden">Add</span></Button>
      </div>
      <div className="grid gap-3 lg:gap-4">
        {settings.map(setting => (
          <div key={setting.id} className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center justify-between hover:shadow-md transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#0d7377]/10 rounded-xl flex items-center justify-center">
                <setting.icon className="w-6 h-6 text-[#0d7377]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{setting.name}</h3>
                <p className="text-sm text-gray-500">{setting.desc}</p>
                {setting.value && <p className="text-xs text-green-600 mt-1">✓ Configured</p>}
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" className="text-blue-600 hover:bg-blue-50" onClick={() => { setEditingSetting(setting); setShowSettingsModal(true); }}>
                <Edit3 className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" className="text-red-600 hover:bg-red-50" onClick={() => handleDeleteSetting(setting.id)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAnalytics = () => {
    // Calculate dynamic stats
    const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
    const totalOrders = orders.length;
    const totalCustomers = users.length;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    
    // Get current month stats for comparison
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    const currentMonthOrders = orders.filter(o => {
      const orderDate = new Date(o.date || o.createdAt);
      return orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear;
    });
    
    const lastMonthOrders = orders.filter(o => {
      const orderDate = new Date(o.date || o.createdAt);
      const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
      const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
      return orderDate.getMonth() === lastMonth && orderDate.getFullYear() === lastMonthYear;
    });
    
    const currentMonthRevenue = currentMonthOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    const lastMonthRevenue = lastMonthOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    
    const revenueChange = lastMonthRevenue > 0 
      ? ((currentMonthRevenue - lastMonthRevenue) / lastMonthRevenue * 100).toFixed(0)
      : currentMonthRevenue > 0 ? 100 : 0;
    
    const orderChange = lastMonthOrders.length > 0
      ? ((currentMonthOrders.length - lastMonthOrders.length) / lastMonthOrders.length * 100).toFixed(0)
      : currentMonthOrders.length > 0 ? 100 : 0;

    const analyticsStats = [
      { label: "Total Revenue", value: `$${totalRevenue.toFixed(2)}`, change: `${revenueChange > 0 ? '+' : ''}${revenueChange}%`, icon: DollarSign },
      { label: "Total Orders", value: totalOrders.toString(), change: `${orderChange > 0 ? '+' : ''}${orderChange}%`, icon: ShoppingCart },
      { label: "Customers", value: totalCustomers.toString(), change: "+8%", icon: Users },
      { label: "Avg Order Value", value: `$${avgOrderValue.toFixed(2)}`, change: totalOrders > 0 ? "+5%" : "0%", icon: TrendingUp },
    ];

    return (
      <div className="space-y-4 lg:space-y-6">
        <div><h2 className="text-xl lg:text-2xl font-bold text-gray-900">Analytics</h2><p className="text-sm text-gray-500">View your store performance based on real data</p></div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          {analyticsStats.map(stat => (
            <div key={stat.label} className="bg-white border border-gray-100 rounded-xl lg:rounded-2xl p-3 lg:p-5 hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-2 lg:mb-4">
                <div className="w-8 h-8 lg:w-10 lg:h-10 bg-[#0d7377]/10 rounded-lg lg:rounded-xl flex items-center justify-center">
                  <stat.icon className="w-4 h-4 lg:w-5 lg:h-5 text-[#0d7377]" />
                </div>
                <span className={`text-xs lg:text-sm ${stat.change.startsWith("+") ? "text-green-600" : stat.change.startsWith("-") ? "text-red-600" : "text-gray-500"}`}>{stat.change}</span>
              </div>
              <p className="text-lg lg:text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs lg:text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
        
        {/* Additional Analytics Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-4 mt-4 lg:mt-6">
          <div className="bg-white border border-gray-100 rounded-2xl p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Order Status Breakdown</h3>
            <div className="space-y-3">
              {Object.entries(ORDER_STATUS_CONFIG).map(([status, config]) => {
                const count = orders.filter(o => o.status === status).length;
                const percentage = totalOrders > 0 ? (count / totalOrders * 100).toFixed(0) : 0;
                return (
                  <div key={status} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${config.color}`}></span>
                      <span className="text-sm text-gray-600">{config.label}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full ${config.color}`} style={{ width: `${percentage}%` }}></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900 w-8">{count}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="bg-white border border-gray-100 rounded-2xl p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Product Overview</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Products</span>
                <span className="text-sm font-medium text-gray-900">{products.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Active Products</span>
                <span className="text-sm font-medium text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Out of Stock</span>
                <span className="text-sm font-medium text-red-600">
                  {products.filter(p => p.status === 'out_of_stock' || p.stock === 0).length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Low Stock (&lt; 50)</span>
                <span className="text-sm font-medium text-yellow-600">
                  {products.filter(p => p.stock > 0 && p.stock < 50).length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Login Modal Component
  const LoginModal = () => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }} 
        className="bg-white border border-gray-200 rounded-2xl w-full max-w-md shadow-2xl"
      >
        <div className="p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#0d7377] rounded-xl flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-white" strokeWidth={3} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Admin Login</h2>
            <p className="text-gray-500 mt-2">Sign in to access the admin dashboard</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Email</label>
              <Input 
                type="email" 
                value={loginForm.email} 
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} 
                className="bg-gray-50 border-gray-200 text-gray-900 w-full" 
                placeholder="admin@healthmeds.com" 
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Password</label>
              <Input 
                type="password" 
                value={loginForm.password} 
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} 
                className="bg-gray-50 border-gray-200 text-gray-900 w-full" 
                placeholder="••••••••" 
                required
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-[#0d7377] hover:bg-[#0a5a5e] text-white py-3 text-lg"
            >
              Sign In
            </Button>
          </form>
          
          <p className="text-xs text-gray-400 text-center mt-6">
            Default: admin@healthmeds.com / admin123
          </p>
        </div>
      </motion.div>
    </div>
  );

  // If not authenticated, show only login modal
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-[#0d7377] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="bg-white rounded-2xl w-full max-w-md shadow-2xl"
        >
          <div className="p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-[#0d7377] rounded-xl flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-white" strokeWidth={3} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Admin Login</h2>
              <p className="text-gray-500 mt-2">Sign in to access the admin dashboard</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <Input 
                  type="email" 
                  value={loginForm.email} 
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} 
                  className="bg-gray-50 border-gray-300 text-gray-900 w-full focus:ring-[#0d7377] focus:border-[#0d7377]" 
                  placeholder="admin@healthmeds.com" 
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <Input 
                  type="password" 
                  value={loginForm.password} 
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} 
                  className="bg-gray-50 border-gray-300 text-gray-900 w-full focus:ring-[#0d7377] focus:border-[#0d7377]" 
                  placeholder="••••••••" 
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-[#0d7377] hover:bg-[#0a5a5e] text-white py-3 text-lg font-semibold"
              >
                Sign In
              </Button>
            </form>
            
            <p className="text-xs text-gray-400 text-center mt-6">
              Default: admin@healthmeds.com / admin123
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex">
      {/* Mobile Menu Toggle Button - Hidden for now */}
      <button 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="hidden"
      >
        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>
      
      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <aside className={`w-64 bg-white border-r border-gray-200 flex flex-col fixed left-0 top-0 h-screen z-50 transition-transform duration-300 lg:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-gray-200 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#0d7377] rounded-xl flex items-center justify-center shrink-0">
              <Plus className="w-6 h-6 text-white" strokeWidth={3} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-lg font-bold text-[#0d7377] tracking-tight">HealthMeds</span>
              <span className="text-xs font-semibold text-gray-500 tracking-widest uppercase">Admin</span>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-hidden">
          {getSidebarItems(products.length, orders.length, users.length, (messages || []).filter(m => m.status === 'unread').length).map(item => (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-all ${activeTab === item.id ? "bg-[#0d7377]/10 text-[#0d7377]" : "text-gray-600 hover:text-[#0d7377] hover:bg-gray-50"}`}>
              <div className="flex items-center gap-3"><item.icon className="w-5 h-5" /><span>{item.label}</span></div>
              {item.badge !== undefined && <span className="bg-[#0d7377] text-white text-xs px-2 py-0.5 rounded-full">{item.badge}</span>}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-200 space-y-1 bg-white shrink-0">
          <button onClick={() => setShowWebsitePreview(true)} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-600 hover:text-[#0d7377] hover:bg-gray-50 transition-all">
            <ExternalLink className="w-5 h-5" /><span>View Website</span>
          </button>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-600 hover:bg-red-50 transition-all">
            <LogOut className="w-5 h-5" /><span>Sign Out</span>
          </button>
        </div>
      </aside>
      <main className="flex-1 flex flex-col min-h-screen bg-gray-50 lg:ml-64">
        <header className="h-16 border-b border-gray-200 flex items-center justify-between px-4 lg:px-6 bg-white sticky top-0 z-40">
          <div className="flex items-center gap-3 lg:hidden">
            <div className="w-8 h-8 bg-[#0d7377] rounded-lg flex items-center justify-center">
              <Plus className="w-4 h-4 text-white" strokeWidth={3} />
            </div>
            <span className="font-bold text-[#0d7377] text-sm">HealthMeds</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 capitalize hidden lg:block">{activeTab}</h2>
          <div className="flex items-center gap-2 lg:gap-4">
            <Button variant="ghost" size="icon" className="relative text-gray-600 hover:text-gray-900 w-8 h-8 lg:w-10 lg:h-10">
              <Bell className="w-4 h-4 lg:w-5 lg:h-5" /><span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full" />
            </Button>
            <div className="flex items-center gap-2 lg:gap-3 pl-2 lg:pl-4 border-l border-gray-200">
              <div className="w-7 h-7 lg:w-9 lg:h-9 bg-gradient-to-br from-[#0d7377] to-blue-500 rounded-full flex items-center justify-center text-xs lg:text-sm font-semibold text-white">A</div>
              <ChevronDown className="w-4 h-4 text-gray-500 hidden lg:block" />
            </div>
          </div>
        </header>
        <div className="flex-1 p-4 lg:p-8 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              {activeTab === "dashboard" && renderDashboard()}
              {activeTab === "products" && renderProducts()}
              {activeTab === "orders" && renderOrders()}
              {activeTab === "users" && renderUsers()}
              {activeTab === "messages" && renderMessages()}
              {activeTab === "analytics" && renderAnalytics()}
              {activeTab === "content" && renderContent()}
              {activeTab === "settings" && renderSettings()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      {showProductModal && <ProductModal />}
      {showUserModal && <UserModal />}
      {showContentModal && <ContentModal />}
      {showSettingsModal && <SettingsModal />}
      {showWebsitePreview && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white border border-gray-200 rounded-2xl w-full max-w-6xl h-[90vh] flex flex-col shadow-xl">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button size="icon" variant="ghost" onClick={() => setShowWebsitePreview(false)} className="text-gray-500 hover:text-gray-900"><X className="w-5 h-5" /></Button>
                <span className="font-medium text-gray-900">Website Preview</span>
              </div>
              <Button onClick={() => window.open("http://localhost:5173", "_blank")} className="bg-[#0d7377] hover:bg-[#0a5a5e] text-white"><ExternalLink className="w-4 h-4 mr-2" />Open in New Tab</Button>
            </div>
            <div className="flex-1 p-4 bg-gray-100"><iframe src="http://localhost:5173" className="w-full h-full rounded-lg bg-white" title="Website Preview" /></div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
