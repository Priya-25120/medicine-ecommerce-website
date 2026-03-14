import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, Truck, Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { useCart } from "@/components/providers/cart.tsx";
import { motion } from "motion/react";
import { toast } from "sonner";

const API_URL = "http://localhost:5000/api";

export default function CheckoutPage() {
  const { items, clearCart, subtotal } = useCart();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState<"shipping" | "payment" | "review">("shipping");

  // Calculate shipping, tax, total
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const [shippingInfo, setShippingInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "USA",
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
    method: "credit-card", // credit-card, debit-card, upi, cod, netbanking
    upiId: "",
    bankName: "",
  });

  const formatUSAPhone = (value: string) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '');
    
    // If starts with 1 and has more digits, remove the leading 1 for formatting
    let phoneDigits = digits;
    if (digits.length > 10 && digits.startsWith('1')) {
      phoneDigits = digits.substring(1);
    }
    
    // Format as +1 (XXX) XXX-XXXX
    if (phoneDigits.length >= 10) {
      return `+1 (${phoneDigits.slice(0, 3)}) ${phoneDigits.slice(3, 6)}-${phoneDigits.slice(6, 10)}`;
    } else if (phoneDigits.length >= 6) {
      return `+1 (${phoneDigits.slice(0, 3)}) ${phoneDigits.slice(3, 6)}-${phoneDigits.slice(6)}`;
    } else if (phoneDigits.length >= 3) {
      return `+1 (${phoneDigits.slice(0, 3)}) ${phoneDigits.slice(3)}`;
    } else if (phoneDigits.length > 0) {
      return `+1 (${phoneDigits}`;
    }
    return '+1';
  };

  const formatCardNumber = (value: string) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '');
    // Limit to 16 digits
    const limited = digits.slice(0, 16);
    // Add space every 4 digits
    const formatted = limited.replace(/(\d{4})(?=\d)/g, '$1 ');
    return formatted;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setPaymentInfo({ ...paymentInfo, cardNumber: formatted });
  };

  const formatExpiryDate = (value: string) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '');
    // Limit to 4 digits (MMYY)
    const limited = digits.slice(0, 4);
    // Format as MM/YY
    if (limited.length >= 2) {
      return `${limited.slice(0, 2)}/${limited.slice(2)}`;
    }
    return limited;
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value);
    setPaymentInfo({ ...paymentInfo, expiryDate: formatted });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatUSAPhone(e.target.value);
    setShippingInfo({ ...shippingInfo, phone: formatted });
  };

  const isValidUSAPhone = (phone: string) => {
    const digits = phone.replace(/\D/g, '');
    return digits.length === 11 && digits.startsWith('1');
  };

  const handlePlaceOrder = async () => {
    // Basic validation
    if (!shippingInfo.firstName || !shippingInfo.lastName || !shippingInfo.email || !shippingInfo.address) {
      toast.error("Please fill in all shipping information");
      setStep("shipping");
      return;
    }

    // Phone validation
    if (!isValidUSAPhone(shippingInfo.phone)) {
      toast.error("Please enter a valid USA phone number (+1 XXX XXX XXXX)");
      setStep("shipping");
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Prepare order data for backend
      const orderData = {
        customer: `${shippingInfo.firstName} ${shippingInfo.lastName}`,
        email: shippingInfo.email,
        phone: shippingInfo.phone,
        shippingAddress: {
          firstName: shippingInfo.firstName,
          lastName: shippingInfo.lastName,
          email: shippingInfo.email,
          phone: shippingInfo.phone,
          address: shippingInfo.address,
          city: shippingInfo.city,
          state: shippingInfo.state,
          zipCode: shippingInfo.zipCode,
          country: shippingInfo.country,
        },
        items: items.map((item) => ({
          productId: item.product._id || item.product.id,
          productName: item.product.name,
          productImage: item.product.image || item.product.imageUrl,
          quantity: item.quantity,
          price: item.product.discountPrice ?? item.product.price,
        })),
        subtotal: subtotal,
        shipping: shipping,
        tax: tax,
        total: total,
        status: "confirmed",
        paymentMethod: paymentInfo.method,
        paymentStatus: "success",
        paidAt: new Date().toISOString(),
        paymentInfo: {
          cardNumber: paymentInfo.cardNumber,
          cardName: paymentInfo.cardName,
          expiryDate: paymentInfo.expiryDate,
          cvv: paymentInfo.cvv,
          upiId: paymentInfo.upiId,
          bankName: paymentInfo.bankName,
        },
      };
      
      console.log("Placing order with data:", orderData);
      
      // Send to backend
      const res = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      
      if (res.ok) {
        const data = await res.json();
        console.log("Order placed successfully:", data);
        clearCart();
        toast.success("Order placed successfully!");
        navigate("/account"); // Navigate to account page to see orders
      } else {
        const errorData = await res.json().catch(() => ({}));
        console.error("Failed to place order:", errorData);
        toast.error(`Failed to place order: ${errorData.message || 'Server error'}`);
      }
    } catch (error) {
      console.error("Network error placing order:", error);
      toast.error("Network error: Could not reach server");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-[#0d7377] text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-bold">Checkout</h1>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="bg-white rounded-xl p-8 max-w-md mx-auto">
            <CheckCircle className="w-16 h-16 text-[#0d7377] mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Add items to your cart to proceed with checkout.</p>
            <Link to="/shop">
              <Button className="bg-[#0d7377] hover:bg-[#0a5a5e]">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#0d7377] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/cart" className="text-white/80 hover:text-white text-sm flex items-center gap-2 mb-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Cart
          </Link>
          <h1 className="text-2xl font-bold">Checkout</h1>
          <p className="text-white/80 text-sm mt-1">Complete your purchase securely</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Steps */}
            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center justify-between">
                {[
                  { id: "shipping", label: "Shipping", icon: Truck },
                  { id: "payment", label: "Payment", icon: CreditCard },
                  { id: "review", label: "Review", icon: Shield },
                ].map((s, i) => {
                  const Icon = s.icon;
                  const isActive = step === s.id;
                  const isDone = ["payment", "review"].includes(step) && s.id === "shipping" || step === "review" && s.id === "payment";
                  return (
                    <div key={s.id} className="flex items-center">
                      <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${isActive ? "bg-[#0d7377] text-white" : isDone ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                        <Icon className="w-4 h-4" />
                        <span className="text-sm font-medium hidden sm:inline">{s.label}</span>
                      </div>
                      {i < 2 && <div className={`w-8 h-px mx-2 ${isDone ? "bg-green-400" : "bg-gray-200"}`} />}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Shipping Form */}
            {step === "shipping" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Shipping Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input type="text" value={shippingInfo.firstName} onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input type="text" value={shippingInfo.lastName} onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]" placeholder="Doe" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" value={shippingInfo.email} onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]" placeholder="john@example.com" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone <span className="text-xs text-gray-500">(USA only)</span></label>
                    <input type="tel" value={shippingInfo.phone} onChange={handlePhoneChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]" placeholder="+1 (555) 123-4567" />
                    {shippingInfo.phone && !isValidUSAPhone(shippingInfo.phone) && (
                      <p className="text-xs text-red-500 mt-1">Please enter a valid USA phone number</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <input type="text" value={shippingInfo.address} onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]" placeholder="123 Main St" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                    <input type="text" value={shippingInfo.city} onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]" placeholder="New York" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                    <input type="text" value={shippingInfo.state} onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]" placeholder="NY" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
                    <input type="text" value={shippingInfo.zipCode} onChange={(e) => setShippingInfo({ ...shippingInfo, zipCode: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]" placeholder="10001" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                    <select value={shippingInfo.country} onChange={(e) => setShippingInfo({ ...shippingInfo, country: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]">
                      <option value="USA">United States</option>
                    </select>
                  </div>
                </div>
                <div className="mt-6">
                  <Button onClick={() => setStep("payment")} className="w-full bg-[#0d7377] hover:bg-[#0a5a5e] text-white font-semibold h-11">
                    Continue to Payment
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Payment Form */}
            {step === "payment" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Payment Information</h2>
                
                {/* Payment Method Selection */}
                <div className="space-y-3 mb-6">
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="credit-card" 
                      checked={paymentInfo.method === "credit-card"}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, method: e.target.value })}
                      className="w-4 h-4 text-[#0d7377]"
                    />
                    <div className="flex-1">
                      <span className="font-medium text-gray-900">Credit Card</span>
                      <span className="text-xs text-gray-500 ml-2">Visa, Mastercard, Amex</span>
                    </div>
                    <CreditCard className="w-5 h-5 text-gray-400" />
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="debit-card" 
                      checked={paymentInfo.method === "debit-card"}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, method: e.target.value })}
                      className="w-4 h-4 text-[#0d7377]"
                    />
                    <div className="flex-1">
                      <span className="font-medium text-gray-900">Debit Card</span>
                      <span className="text-xs text-gray-500 ml-2">All banks supported</span>
                    </div>
                    <CreditCard className="w-5 h-5 text-gray-400" />
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="upi" 
                      checked={paymentInfo.method === "upi"}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, method: e.target.value })}
                      className="w-4 h-4 text-[#0d7377]"
                    />
                    <div className="flex-1">
                      <span className="font-medium text-gray-900">UPI</span>
                      <span className="text-xs text-gray-500 ml-2">Google Pay, PhonePe, Paytm</span>
                    </div>
                    <span className="text-xs font-bold text-[#0d7377]">UPI</span>
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="netbanking" 
                      checked={paymentInfo.method === "netbanking"}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, method: e.target.value })}
                      className="w-4 h-4 text-[#0d7377]"
                    />
                    <div className="flex-1">
                      <span className="font-medium text-gray-900">Net Banking</span>
                      <span className="text-xs text-gray-500 ml-2">All major banks</span>
                    </div>
                    <span className="text-xs font-bold text-[#0d7377]">NB</span>
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="cod" 
                      checked={paymentInfo.method === "cod"}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, method: e.target.value })}
                      className="w-4 h-4 text-[#0d7377]"
                    />
                    <div className="flex-1">
                      <span className="font-medium text-gray-900">Cash on Delivery</span>
                      <span className="text-xs text-gray-500 ml-2">Pay when you receive</span>
                    </div>
                    <span className="text-xs font-bold text-[#0d7377]">COD</span>
                  </label>
                </div>

                {/* Card Details (Credit/Debit) */}
                {(paymentInfo.method === "credit-card" || paymentInfo.method === "debit-card") && (
                  <div className="space-y-4 border-t border-gray-100 pt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input type="text" value={paymentInfo.cardNumber} onChange={handleCardNumberChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]" placeholder="1234 5678 9012 3456" maxLength={19} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name</label>
                      <input type="text" value={paymentInfo.cardName} onChange={(e) => setPaymentInfo({ ...paymentInfo, cardName: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]" placeholder="John Doe" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                        <input type="text" value={paymentInfo.expiryDate} onChange={handleExpiryChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]" placeholder="MM/YY" maxLength={5} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                        <input type="text" value={paymentInfo.cvv} onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]" placeholder="123" maxLength={4} />
                      </div>
                    </div>
                  </div>
                )}

                {/* UPI Details */}
                {paymentInfo.method === "upi" && (
                  <div className="space-y-4 border-t border-gray-100 pt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">UPI ID</label>
                      <input type="text" value={paymentInfo.upiId} onChange={(e) => setPaymentInfo({ ...paymentInfo, upiId: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]" placeholder="yourname@upi" />
                      <p className="text-xs text-gray-500 mt-1">Example: 9876543210@upi</p>
                    </div>
                  </div>
                )}

                {/* Net Banking */}
                {paymentInfo.method === "netbanking" && (
                  <div className="space-y-4 border-t border-gray-100 pt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Select Bank</label>
                      <select 
                        value={paymentInfo.bankName} 
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, bankName: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d7377]"
                      >
                        <option value="">Select your bank</option>
                        <option value="chase">Chase Bank</option>
                        <option value="boa">Bank of America</option>
                        <option value="wells">Wells Fargo</option>
                        <option value="citi">Citibank</option>
                        <option value="usbank">US Bank</option>
                        <option value="pnc">PNC Bank</option>
                        <option value="other">Other Bank</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Cash on Delivery */}
                {paymentInfo.method === "cod" && (
                  <div className="border-t border-gray-100 pt-4">
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="text-sm text-green-700">
                        <span className="font-semibold">Pay at your doorstep!</span><br />
                        Cash, UPI, or Card accepted on delivery.
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex gap-3">
                  <Button variant="outline" onClick={() => setStep("shipping")} className="flex-1 h-11">
                    Back
                  </Button>
                  <Button onClick={() => setStep("review")} className="flex-1 bg-[#0d7377] hover:bg-[#0a5a5e] text-white font-semibold h-11">
                    Review Order
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Review Order */}
            {step === "review" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Review Your Order</h2>

                {/* Shipping Summary */}
                <div className="border border-gray-100 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">Shipping Address</h3>
                    <button onClick={() => setStep("shipping")} className="text-sm text-[#0d7377] hover:underline">Edit</button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {shippingInfo.firstName} {shippingInfo.lastName}<br />
                    {shippingInfo.address}<br />
                    {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}<br />
                    {shippingInfo.country}
                  </p>
                </div>

                {/* Payment Summary */}
                <div className="border border-gray-100 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">Payment Method</h3>
                    <button onClick={() => setStep("payment")} className="text-sm text-[#0d7377] hover:underline">Edit</button>
                  </div>
                  <p className="text-sm text-gray-600">
                    Card ending in {paymentInfo.cardNumber.slice(-4) || "****"}<br />
                    {paymentInfo.cardName}
                  </p>
                </div>

                {/* Items Summary */}
                <div className="border border-gray-100 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Order Items</h3>
                  <div className="space-y-3">
                    {items.map((item) => {
                      const product = item.product;
                      const unitPrice = product.discountPrice ?? product.price;
                      return (
                        <div key={item._id} className="flex items-center gap-3">
                          <img src={product.imageUrl} alt={product.name} className="w-12 h-12 object-cover rounded-lg" />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">{product.name}</p>
                            <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                          </div>
                          <p className="text-sm font-semibold">${(unitPrice * item.quantity).toFixed(2)}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep("payment")} className="flex-1 h-11">
                    Back
                  </Button>
                  <Button onClick={handlePlaceOrder} disabled={isSubmitting} className="flex-1 bg-[#0d7377] hover:bg-[#0a5a5e] text-white font-semibold h-11">
                    {isSubmitting ? "Processing..." : "Place Order"}
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-100 rounded-xl p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-5">Order Summary</h2>

              {/* Mini Items List */}
              <div className="space-y-3 mb-5 max-h-48 overflow-y-auto">
                {items.map((item) => {
                  const product = item.product;
                  const unitPrice = product.discountPrice ?? product.price;
                  return (
                    <div key={item._id} className="flex items-center gap-3">
                      <img src={product.imageUrl} alt={product.name} className="w-10 h-10 object-cover rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-gray-900 truncate">{product.name}</p>
                        <p className="text-xs text-gray-500">x{item.quantity}</p>
                      </div>
                      <p className="text-xs font-semibold">${(unitPrice * item.quantity).toFixed(2)}</p>
                    </div>
                  );
                })}
              </div>

              <div className="h-px bg-gray-100 mb-5" />

              <div className="space-y-3 text-sm mb-5">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-medium">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (8%)</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="h-px bg-gray-100 my-3" />
                <div className="flex justify-between text-base font-bold text-gray-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Shield className="w-4 h-4 text-[#0d7377]" />
                <span>Secure checkout powered by SSL encryption</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
