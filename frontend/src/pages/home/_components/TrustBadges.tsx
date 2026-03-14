import { Truck, ShieldCheck, Clock, RotateCcw, BadgeCheck, Headphones } from "lucide-react";

const badges = [
  { icon: Truck, label: "Free Shipping", description: "Orders over $50" },
  { icon: ShieldCheck, label: "100% Authentic", description: "Genuine medicines" },
  { icon: Clock, label: "24/7 Pharmacy", description: "Licensed support" },
  { icon: RotateCcw, label: "Easy Returns", description: "30-day return policy" },
  { icon: BadgeCheck, label: "FDA Certified", description: "All products verified" },
  { icon: Headphones, label: "Expert Help", description: "Pharmacist on call" },
];

export default function TrustBadges() {
  return (
    <section>
      {/* Teal Banner */}
      <div className="bg-[#0d7377] h-16"></div>
      
      {/* Trust Badges */}
      <div className="bg-white py-10 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {badges.map(({ icon: Icon, label, description }) => (
              <div key={label} className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-[#f0fdfa] rounded-full flex items-center justify-center mb-3">
                  <Icon className="w-6 h-6 text-[#0d7377]" />
                </div>
                <p className="font-semibold text-sm text-gray-900">{label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
