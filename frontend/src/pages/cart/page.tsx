import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { useCart } from "@/components/providers/cart.tsx";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, subtotal } = useCart();

  const shipping = subtotal >= 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;
  const freeShippingRemaining = Math.max(0, 50 - subtotal);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#0d7377] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold">Shopping Cart</h1>
          <p className="text-white/80 text-sm mt-1">Review your items before checkout</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">
              Add medicines and healthcare products to get started.
            </p>
            <Link to="/shop">
              <Button className="bg-[#0d7377] hover:bg-[#0a5a5e]">
                Start Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => {
                const product = item.product;
                const unitPrice = product.discountPrice ?? product.price;
                return (
                  <div
                    key={item._id}
                    className="bg-white border border-gray-100 rounded-xl p-4 flex gap-4 items-center"
                  >
                    {/* Product Image */}
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded-lg shrink-0"
                    />

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#0d7377] uppercase">
                        {product.categoryName}
                      </p>
                      <h3 className="font-semibold text-gray-900 text-sm mt-0.5">
                        {product.name}
                      </h3>
                      {product.dosage && (
                        <p className="text-xs text-gray-500 mt-0.5">{product.dosage}</p>
                      )}

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center border border-gray-200 rounded-lg">
                          <button 
                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                            className="px-3 py-1.5 hover:bg-gray-50 text-gray-600"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-3 py-1.5 text-sm font-semibold border-x border-gray-200 min-w-[40px] text-center">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                            className="px-3 py-1.5 hover:bg-gray-50 text-gray-600"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Price & Delete */}
                    <div className="text-right shrink-0">
                      <button 
                        onClick={() => removeFromCart(item._id)}
                        className="text-gray-400 hover:text-red-500 transition-colors mb-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <p className="font-bold text-gray-900">
                        ${(unitPrice * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-100 rounded-xl p-6 sticky top-24">
                <h2 className="text-lg font-bold text-gray-900 mb-5">Order Summary</h2>

                <div className="space-y-3 text-sm mb-5">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-medium">${shipping.toFixed(2)}</span>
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

                {/* Free Shipping Progress */}
                {freeShippingRemaining > 0 && (
                  <div className="bg-[#f0fdfa] rounded-lg p-3 mb-4">
                    <p className="text-xs text-[#0d7377] text-center">
                      Add ${freeShippingRemaining.toFixed(2)} more for FREE shipping!
                    </p>
                  </div>
                )}

                <Link to="/checkout">
                  <Button className="w-full bg-[#0d7377] hover:bg-[#0a5a5e] text-white font-semibold gap-2 h-11">
                    Proceed to Checkout
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>

                <Link to="/shop" className="block text-center mt-4">
                  <span className="text-sm text-gray-600 hover:text-[#0d7377] transition-colors">
                    Continue Shopping
                  </span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
