import { Link } from "react-router-dom";
import { BookOpen, ArrowRight, Calendar } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "How to Safely Store Your Medications at Home",
    excerpt: "Proper medication storage is crucial for maintaining efficacy. Learn the best practices to keep your medicines safe and effective.",
    category: "Storage Tips",
    readTime: "3 min read",
    date: "March 8, 2026",
    slug: "safely-store-medications",
  },
  {
    id: 2,
    title: "Understanding Drug Interactions: What Every Patient Needs to Know",
    excerpt: "Drug interactions can be dangerous. Our pharmacists explain how to identify potential interactions and what to do about them.",
    category: "Safety",
    readTime: "5 min read",
    date: "March 5, 2026",
    slug: "understanding-drug-interactions",
  },
  {
    id: 3,
    title: "Top 10 Vitamins for a Strong Immune System",
    excerpt: "Boost your immunity with the right combination of vitamins and supplements. Expert-backed recommendations from our pharmacists.",
    category: "Vitamins",
    readTime: "4 min read",
    date: "March 1, 2026",
    slug: "top-vitamins-immune-system",
  },
];

export default function HealthBlogPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#0d7377] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BookOpen className="w-12 h-12 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Health Blog</h1>
          <p className="text-white/80">Expert health guidance from our licensed pharmacists</p>
        </div>
      </div>

      {/* Blog Posts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              to={`/health-blog/${post.slug}`}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all"
            >
              {/* Placeholder for blog image */}
              <div className="aspect-video bg-gray-100 flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-gray-300" />
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-[#0d7377] bg-[#f0fdfa] px-2 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-400">{post.readTime}</span>
                </div>

                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#0d7377]">
                  {post.title}
                </h3>

                <p className="text-sm text-gray-500 line-clamp-3 mb-4">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.date}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
