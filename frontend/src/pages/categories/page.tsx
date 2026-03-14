import { Link } from "react-router-dom";
import { Pill, Thermometer, Activity, Heart, Leaf, Sparkles, ArrowRight, LayoutGrid } from "lucide-react";

const categories = [
  {
    name: "Pain Relief",
    slug: "pain-relief",
    description: "Analgesics and pain management medications",
    icon: Pill,
    image: "https://images.unsplash.com/photo-1584362917165-526a968576e5?w=600&h=400&fit=crop",
  },
  {
    name: "Cold & Flu",
    slug: "cold-flu",
    description: "Treatments for cold, flu, and respiratory symptoms",
    icon: Thermometer,
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=600&h=400&fit=crop",
  },
  {
    name: "Diabetes Care",
    slug: "diabetes-care",
    description: "Medications and supplies for diabetes management",
    icon: Activity,
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=400&fit=crop",
  },
  {
    name: "Heart Health",
    slug: "heart-health",
    description: "Cardiovascular medications and supplements",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=600&h=400&fit=crop",
  },
  {
    name: "Vitamins & Supplements",
    slug: "vitamins-supplements",
    description: "Essential vitamins, minerals and dietary supplements",
    icon: Leaf,
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&h=400&fit=crop",
  },
  {
    name: "Skin Care",
    slug: "skin-care",
    description: "Dermatology and skin health products",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1626285861696-9f0bf5a49c6d?w=600&h=400&fit=crop",
  },
];

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#0d7377] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 text-sm mb-6">
            <LayoutGrid className="w-4 h-4" />
            <span>Browse by Category</span>
          </div>
          
          <h1 className="text-4xl font-bold mb-4">Medicine Categories</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            Find exactly what you need. Browse our wide selection of healthcare products organized by category.
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.slug}
                to={`/shop?category=${category.slug}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] hover:shadow-xl transition-all duration-300"
              >
                {/* Background Image */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                
                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  {/* Icon */}
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-1">
                    {category.name}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-sm text-white/80 line-clamp-2 mb-4">
                    {category.description}
                  </p>
                  
                  {/* Arrow */}
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-[#0d7377] transition-all duration-300">
                    <ArrowRight className="w-5 h-5 text-white group-hover:text-[#0d7377]" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Browse All CTA */}
        <div className="mt-12 bg-[#f0fdfa] rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Can't find what you're looking for?
          </h3>
          <p className="text-gray-500 mb-6">
            Browse our full collection or use the search bar to find specific products.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#0d7377] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#0a5a5e] transition-colors"
          >
            Browse All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
