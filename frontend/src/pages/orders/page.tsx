import { useSearchParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
  ChevronDown,
  ChevronUp,
  MapPin,
  Loader2,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { toast } from "sonner";

const API_URL = "http://localhost:5000/api";

type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";

interface Order {
  _id: string;
  _creationTime: number;
  status: OrderStatus;
  total: number;
  subtotal: number;
  shipping: number;
  tax: number;
  estimatedDelivery?: string;
  shippingAddress: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    phone: string;
  };
  items?: Array<{
    _id: string;
    productName: string;
    productImage: string;
    quantity: number;
    price: number;
  }>;
}

const STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; color: string; icon: React.ElementType }
> = {
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-700", icon: Clock },
  confirmed: { label: "Confirmed", color: "bg-blue-100 text-blue-700", icon: CheckCircle },
  processing: { label: "Processing", color: "bg-indigo-100 text-indigo-700", icon: Package },
  shipped: { label: "Shipped", color: "bg-purple-100 text-purple-700", icon: Truck },
  delivered: { label: "Delivered", color: "bg-green-100 text-green-700", icon: CheckCircle },
  cancelled: { label: "Cancelled", color: "bg-red-100 text-red-700", icon: XCircle },
};

const STEPS: OrderStatus[] = ["pending", "confirmed", "processing", "shipped", "delivered"];

function OrderCard({ order, onDelete }: { order: Order; onDelete: (id: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const orderItems = order.items || [];
  const cfg = STATUS_CONFIG[order.status];
  const Icon = cfg.icon;
  const stepIdx = STEPS.indexOf(order.status);

  // Calculate progress percentage
  const progressWidth = stepIdx >= 0 ? (stepIdx / (STEPS.length - 1)) * 100 : 0;

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this order?")) return;
    
    setDeleting(true);
    try {
      const res = await fetch(`${API_URL}/orders/${order._id}`, {
        method: 'DELETE'
      });
      
      if (res.ok) {
        toast.success("Order deleted successfully");
        onDelete(order._id);
      } else {
        toast.error("Failed to delete order");
      }
    } catch (error) {
      toast.error("Network error");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl overflow-hidden"
    >
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left p-5 hover:bg-secondary/50 transition-colors"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Order ID</p>
            <p className="text-sm font-mono font-bold text-foreground">{order._id.slice(-10).toUpperCase()}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {new Date(order._creationTime).toLocaleDateString("en-US", {
                year: "numeric", month: "long", day: "numeric",
              })}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Total</p>
              <p className="text-lg font-bold text-foreground">${order.total.toFixed(2)}</p>
            </div>

            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${cfg.color}`}>
              <Icon className="w-3.5 h-3.5" />
              {cfg.label}
            </div>

            {/* Delete Button */}
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={(e) => {
                e.stopPropagation();
                handleDelete();
              }}
              disabled={deleting}
              className="text-red-500 hover:text-red-600 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" />
            </Button>

            {expanded ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
          </div>
        </div>

        {/* Products Preview - Always Visible */}
        <div className="mt-4 flex items-center gap-3">
          <div className="flex -space-x-2">
            {orderItems.slice(0, 3).map((item) => (
              <img 
                key={item._id} 
                src={item.productImage} 
                alt={item.productName} 
                className="w-10 h-10 rounded-lg object-cover border-2 border-background"
              />
            ))}
            {orderItems.length > 3 && (
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-xs font-medium border-2 border-background">
                +{orderItems.length - 3}
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-muted-foreground">
              {orderItems.length} {orderItems.length === 1 ? "item" : "items"}: {orderItems.map(i => i.productName).join(", ").slice(0, 60)}
              {orderItems.map(i => i.productName).join(", ").length > 60 ? "..." : ""}
            </p>
          </div>
        </div>
      </button>

      {/* Expanded */}
      {expanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="border-t border-border"
        >
          {/* Progress bar */}
          {order.status !== "cancelled" && (
            <div className="px-5 pt-5 pb-4">
              <div className="flex items-center justify-between relative">
                {/* Background grey line */}
                <div className="absolute left-0 right-0 top-3 h-1 bg-gray-200 rounded-full" />
                
                {/* Filled progress line - shows completed steps */}
                <div
                  className="absolute left-0 top-3 h-1 bg-[#0d7377] rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${progressWidth}%` }}
                />
                {STEPS.map((step, i) => {
                  const StepIcon = STATUS_CONFIG[step].icon;
                  const done = i <= stepIdx;
                  return (
                    <div key={step} className="flex flex-col items-center gap-1 z-10">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${done ? "bg-primary" : "bg-border"}`}>
                        <StepIcon className={`w-3 h-3 ${done ? "text-white" : "text-muted-foreground"}`} />
                      </div>
                      <span className={`text-[10px] font-medium capitalize ${done ? "text-primary" : "text-muted-foreground"}`}>
                        {STATUS_CONFIG[step].label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="px-5 py-5 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Items */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3">Items Ordered</h3>
              <div className="space-y-3">
                {orderItems.map((item) => (
                  <div key={item._id} className="flex gap-3 items-center">
                    <img src={item.productImage} alt={item.productName} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-foreground line-clamp-1">{item.productName}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                    </div>
                    <p className="text-xs font-bold">${(item.quantity * item.price).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping info */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-1">
                <MapPin className="w-4 h-4" /> Delivery Address
              </h3>
              <div className="text-sm text-muted-foreground space-y-0.5">
                <p className="font-medium text-foreground">
                  {order.shippingAddress.firstName} {order.shippingAddress.lastName}
                </p>
                <p>{order.shippingAddress.address}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                <p>{order.shippingAddress.country}</p>
                <p className="mt-1">{order.shippingAddress.phone}</p>
              </div>

              {order.estimatedDelivery && (
                <div className="mt-4 p-3 bg-secondary rounded-lg">
                  <p className="text-xs text-muted-foreground">Estimated Delivery</p>
                  <p className="text-sm font-semibold text-foreground">
                    {new Date(order.estimatedDelivery).toLocaleDateString("en-US", {
                      weekday: "long", month: "long", day: "numeric",
                    })}
                  </p>
                </div>
              )}

              {/* Price breakdown */}
              <div className="mt-4 text-xs space-y-1 text-muted-foreground">
                <div className="flex justify-between"><span>Subtotal</span><span>${order.subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{order.shipping === 0 ? "FREE" : `$${order.shipping.toFixed(2)}`}</span></div>
                <div className="flex justify-between"><span>Tax</span><span>${order.tax.toFixed(2)}</span></div>
                <div className="flex justify-between font-bold text-foreground text-sm pt-1 border-t border-border"><span>Total</span><span>${order.total.toFixed(2)}</span></div>
              </div>

              {/* Payment Method */}
              {order.paymentMethod && (
                <div className="mt-4 p-3 bg-secondary rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs text-muted-foreground">Payment Method</p>
                    {/* Payment Status Badge */}
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      order.paymentStatus === 'success' 
                        ? 'bg-green-100 text-green-700' 
                        : order.paymentStatus === 'failed'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {order.paymentStatus === 'success' ? '✓ Payment Successful' 
                        : order.paymentStatus === 'failed' ? '✗ Payment Failed'
                        : '⏳ Payment Pending'}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-foreground">
                    {order.paymentMethod === "credit-card" && "Credit Card"}
                    {order.paymentMethod === "debit-card" && "Debit Card"}
                    {order.paymentMethod === "upi" && "UPI"}
                    {order.paymentMethod === "netbanking" && "Net Banking"}
                    {order.paymentMethod === "cod" && "Cash on Delivery"}
                  </p>
                  {order.paymentInfo && (
                    <>
                      {order.paymentInfo.cardNumber && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Card ending in **** {order.paymentInfo.cardNumber.slice(-4)}
                        </p>
                      )}
                      {order.paymentInfo.upiId && (
                        <p className="text-xs text-muted-foreground mt-1">UPI ID: {order.paymentInfo.upiId}</p>
                      )}
                      {order.paymentInfo.bankName && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Bank: {order.paymentInfo.bankName === "chase" && "Chase"}
                          {order.paymentInfo.bankName === "boa" && "Bank of America"}
                          {order.paymentInfo.bankName === "wells" && "Wells Fargo"}
                          {order.paymentInfo.bankName === "citi" && "Citibank"}
                          {order.paymentInfo.bankName === "usbank" && "US Bank"}
                          {order.paymentInfo.bankName === "pnc" && "PNC Bank"}
                          {order.paymentInfo.bankName === "other" && "Other Bank"}
                        </p>
                      )}
                    </>
                  )}
                  {/* Payment Time */}
                  {order.paidAt && (
                    <p className="text-xs text-muted-foreground mt-2 pt-2 border-t border-border">
                      Paid on: {new Date(order.paidAt).toLocaleDateString("en-US", {
                        year: "numeric", month: "long", day: "numeric",
                        hour: "2-digit", minute: "2-digit"
                      })}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

function OrdersInner() {
  const [searchParams] = useSearchParams();
  const newOrderId = searchParams.get("new");
  
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/orders`);
      if (res.ok) {
        const data = await res.json();
        // Convert backend orders to frontend format
        const formattedOrders = data.map((o) => ({
          _id: o._id,
          _creationTime: new Date(o.createdAt).getTime(),
          status: o.status,
          subtotal: o.subtotal || 0,
          shipping: o.shipping || 0,
          tax: o.tax || 0,
          total: o.total,
          estimatedDelivery: o.estimatedDelivery,
          paymentMethod: o.paymentMethod,
          paymentInfo: o.paymentInfo,
          paymentStatus: o.paymentStatus || 'success',
          paidAt: o.paidAt || o.createdAt,
          shippingAddress: o.shippingAddress || {
            firstName: "",
            lastName: "",
            address: "",
            city: "",
            state: "",
            zipCode: "",
            country: "",
            phone: "",
          },
          items: o.items || [],
        }));
        setOrders(formattedOrders);
      } else {
        toast.error("Failed to load orders");
      }
    } catch (error) {
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20">
        <Loader2 className="w-10 h-10 animate-spin mx-auto mb-4 text-primary" />
        <p className="text-muted-foreground">Loading orders...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-20">
        <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-foreground mb-2">No orders yet</h2>
        <p className="text-muted-foreground mb-6">Your order history will appear here once you place an order.</p>
        <Link to="/shop">
          <Badge className="px-4 py-2 text-sm cursor-pointer bg-primary text-white hover:bg-primary/90">Browse Products</Badge>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {newOrderId && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-green-50 border border-green-200 rounded-xl p-5 text-center"
        >
          <CheckCircle className="w-10 h-10 text-green-600 mx-auto mb-2" />
          <h3 className="text-lg font-bold text-green-800">Order Placed Successfully!</h3>
          <p className="text-green-700 text-sm">Thank you for your purchase. Your order is being processed.</p>
        </motion.div>
      )}
      {orders.map((order) => (
        <OrderCard key={order._id} order={order} onDelete={(id) => setOrders(orders.filter(o => o._id !== id))} />
      ))}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-r from-primary to-[oklch(0.3_0.12_195)] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold">My Orders</h1>
          <p className="text-white/70 mt-1">Track and manage your orders</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <OrdersInner />
      </div>
    </div>
  );
}
