import { HelpCircle, ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How do I place an order?",
    answer: "Browse our shop, add items to your cart, and proceed to checkout. You can pay with credit card, debit card, or insurance.",
  },
  {
    question: "Do I need a prescription?",
    answer: "Some medications require a prescription (marked with Rx). You can upload your prescription during checkout or have your doctor send it to us.",
  },
  {
    question: "How long does shipping take?",
    answer: "Standard shipping takes 3-5 business days. Express shipping (1-2 days) is available for urgent orders. Free shipping on orders over $50.",
  },
  {
    question: "Can I return my order?",
    answer: "Yes, unopened medications can be returned within 30 days. Prescription medications cannot be returned due to safety regulations.",
  },
  {
    question: "Is my information secure?",
    answer: "Yes, we are HIPAA compliant and use 256-bit SSL encryption. Your health information is protected and never shared.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#0d7377] text-white py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <HelpCircle className="w-12 h-12 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Frequently Asked Questions</h1>
          <p className="text-white/80">Find answers to common questions about our services</p>
        </div>
      </div>

      {/* FAQ List */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-4 pb-4">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
