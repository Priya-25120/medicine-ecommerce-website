import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "How to Safely Store Your Medications at Home",
    excerpt: "Proper medication storage is crucial for maintaining efficacy. Learn the best practices to keep your medicines safe and effective.",
    category: "Storage Tips",
    readTime: "3 min read",
    date: "March 8, 2026",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=300&fit=crop",
    slug: "safely-store-medications",
  },
  {
    id: 2,
    title: "Understanding Drug Interactions: What Every Patient Needs to Know",
    excerpt: "Drug interactions can be dangerous. Our pharmacists explain how to identify potential interactions and what to do about them.",
    category: "Safety",
    readTime: "5 min read",
    date: "March 5, 2026",
    image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=600&h=300&fit=crop",
    slug: "understanding-drug-interactions",
  },
  {
    id: 3,
    title: "Top 10 Vitamins for a Strong Immune System",
    excerpt: "Boost your immunity with the right combination of vitamins and supplements. Expert-backed recommendations from our pharmacists.",
    category: "Vitamins",
    readTime: "4 min read",
    date: "March 1, 2026",
    image: "https://images.unsplash.com/photo-1577401239170-897942555fb3?w=600&h=300&fit=crop",
    slug: "top-vitamins-immune-system",
  },
];

export default function HealthTipsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sm font-semibold text-[#0d7377] uppercase tracking-wider mb-3">
              HEALTH BLOG
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Health Tips & Advice
            </h2>
            <p className="text-gray-500 mt-2">
              Expert health guidance from our licensed pharmacists
            </p>
          </div>
          
          {/* View All Link */}
          <Link 
            to="/health-blog" 
            className="hidden sm:flex items-center gap-2 text-[#0d7377] font-semibold hover:gap-3 transition-all"
          >
            All articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Link 
              key={post.id} 
              to={`/health-blog/${post.slug}`}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-[#0d7377]/20 transition-all duration-200"
            >
              {/* Image */}
              <div className="aspect-[2/1] overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              {/* Content */}
              <div className="p-5">
                {/* Meta */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-medium text-[#0d7377] bg-[#f0fdfa] px-2.5 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-400">{post.readTime}</span>
                </div>
                
                {/* Title */}
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#0d7377] transition-colors">
                  {post.title}
                </h3>
                
                {/* Excerpt */}
                <p className="text-sm text-gray-500 line-clamp-3 mb-4">
                  {post.excerpt}
                </p>
                
                {/* Date */}
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.date}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="sm:hidden mt-6 text-center">
          <Link 
            to="/health-blog" 
            className="inline-flex items-center gap-2 text-[#0d7377] font-semibold"
          >
            All articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
