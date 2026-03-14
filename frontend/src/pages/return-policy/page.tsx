import { RefreshCw } from "lucide-react";

export default function ReturnPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#0d7377] text-white py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RefreshCw className="w-12 h-12 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Return Policy</h1>
          <p className="text-white/80">Easy returns and refunds for your peace of mind</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">30-Day Return Window</h2>
            <p className="text-gray-600">
              We accept returns within 30 days of delivery for unopened and unused products.
              Items must be in their original packaging with all labels intact.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Non-Returnable Items</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Prescription medications (by law)</li>
              <li>Opened or used products</li>
              <li>Items without original packaging</li>
              <li>Perishable items</li>
              <li>Items marked as final sale</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">How to Return</h2>
            <ol className="list-decimal list-inside text-gray-600 space-y-2">
              <li>Log into your account and go to "My Orders"</li>
              <li>Select the order and items you want to return</li>
              <li>Print the prepaid return label</li>
              <li>Package items securely in original packaging</li>
              <li>Drop off at any authorized shipping location</li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Refunds</h2>
            <p className="text-gray-600">
              Refunds are processed within 5-7 business days after we receive your return.
              The refund will be issued to your original payment method.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
