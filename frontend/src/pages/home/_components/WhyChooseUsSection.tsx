import { ShieldCheck, Truck, Clock, BadgeCheck, CreditCard, RotateCcw } from "lucide-react";

const features = [
  { 
    icon: ShieldCheck, 
    title: "100% Genuine Medicines", 
    description: "All medicines are sourced directly from licensed manufacturers and undergo rigorous quality checks." 
  },
  { 
    icon: Truck, 
    title: "Fast & Free Delivery", 
    description: "Free delivery on orders over $50. Same-day delivery available in select cities across the USA." 
  },
  { 
    icon: Clock, 
    title: "24/7 Pharmacist Support", 
    description: "Our licensed pharmacists are available round the clock to answer your medication queries." 
  },
  { 
    icon: BadgeCheck, 
    title: "FDA & NABP Certified", 
    description: "Fully compliant with FDA regulations and accredited by the National Association of Boards of Pharmacy." 
  },
  { 
    icon: CreditCard, 
    title: "Secure Payments", 
    description: "Your financial data is protected with 256-bit SSL encryption and multiple payment options." 
  },
  { 
    icon: RotateCcw, 
    title: "Easy Returns", 
    description: "Hassle-free returns within 30 days if you're not satisfied with your purchase." 
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-[#0d7377] uppercase tracking-wider mb-3">
            WHY US
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Why Choose HealthMeds USA?
          </h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            We are committed to your health and well-being with our comprehensive pharmacy services
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description }) => (
            <div 
              key={title} 
              className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:border-[#0d7377]/20 transition-all duration-200"
            >
              <div className="w-12 h-12 bg-[#f0fdfa] rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-[#0d7377]" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
