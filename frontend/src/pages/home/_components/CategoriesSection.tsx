import { Link } from "react-router-dom";
import { Pill, Thermometer, Activity, Heart, Leaf, Sparkles } from "lucide-react";

const categories = [
  { name: "Pain Relief", icon: Pill, slug: "pain-relief", color: "#ef4444", bgColor: "#fef2f2" },
  { name: "Cold & Flu", icon: Thermometer, slug: "cold-flu", color: "#3b82f6", bgColor: "#eff6ff" },
  { name: "Diabetes Care", icon: Activity, slug: "diabetes-care", color: "#8b5cf6", bgColor: "#f5f3ff" },
  { name: "Heart Health", icon: Heart, slug: "heart-health", color: "#ec4899", bgColor: "#fdf2f8" },
  { name: "Vitamins & Supplements", icon: Leaf, slug: "vitamins-supplements", color: "#22c55e", bgColor: "#f0fdf4" },
  { name: "Skin Care", icon: Sparkles, slug: "skin-care", color: "#f97316", bgColor: "#fff7ed" },
];

export default function CategoriesSection() {
  return (
    <section className="py-16 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold tracking-wider text-[#0d7377] uppercase mb-3">
            SHOP BY CATEGORY
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Browse Medicine Categories
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Find the right medication for your needs across our wide range of categories
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(({ name, icon: Icon, slug, color, bgColor }) => (
            <Link
              key={slug}
              to={`/shop?category=${slug}`}
              className="group bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-all border-2 hover:-translate-y-1"
              style={{ borderColor: `${color}20` }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = `${color}20`;
              }}
            >
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110"
                style={{ backgroundColor: bgColor }}
              >
                <Icon className="w-7 h-7" style={{ color: color }} />
              </div>
              <h3 className="font-semibold text-sm text-gray-900 leading-tight">{name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
