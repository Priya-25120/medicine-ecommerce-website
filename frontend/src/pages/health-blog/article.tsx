import { useParams, Link } from "react-router-dom";
import { BookOpen, ArrowLeft, Calendar, User } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "How to Safely Store Your Medications at Home",
    excerpt: "Proper medication storage is crucial for maintaining efficacy. Learn the best practices to keep your medicines safe and effective.",
    content: `
      <h2>Why Proper Medication Storage Matters</h2>
      <p>Proper medication storage is essential to maintain the effectiveness and safety of your medications. Improper storage can lead to degradation of active ingredients, reduced potency, and even harmful chemical changes.</p>
      
      <h2>Key Storage Guidelines</h2>
      <ul>
        <li><strong>Keep medications in a cool, dry place:</strong> Avoid storing medications in bathrooms or near kitchen sinks where humidity and heat can affect them.</li>
        <li><strong>Store away from direct sunlight:</strong> UV light can break down many medications. Use opaque containers or store in dark cabinets.</li>
        <li><strong>Check expiration dates regularly:</strong> Dispose of expired medications properly at your local pharmacy.</li>
        <li><strong>Keep original packaging:</strong> The original containers provide important information about dosage and storage requirements.</li>
        <li><strong>Store out of reach of children:</strong> Use child-proof containers and keep all medications in high cabinets or locked boxes.</li>
      </ul>
      
      <h2>Special Storage Requirements</h2>
      <p>Some medications require refrigeration (like insulin), while others need to be kept at room temperature. Always read the label and follow specific storage instructions provided by your pharmacist.</p>
      
      <h2>Travel Tips</h2>
      <p>When traveling, keep medications in your carry-on luggage. Use insulated bags for temperature-sensitive medications and bring documentation for prescription drugs.</p>
      
      <h2>When to Consult Your Pharmacist</h2>
      <p>If you're unsure about storage requirements for any medication, or if you notice changes in color, texture, or smell, consult your pharmacist immediately. Never take medications that appear damaged or expired.</p>
    `,
    category: "Storage Tips",
    readTime: "3 min read",
    date: "March 8, 2026",
    slug: "safely-store-medications",
    author: "Dr. Sarah Chen, PharmD",
  },
  {
    id: 2,
    title: "Understanding Drug Interactions: What Every Patient Needs to Know",
    excerpt: "Drug interactions can be dangerous. Our pharmacists explain how to identify potential interactions and what to do about them.",
    content: `
      <h2>What Are Drug Interactions?</h2>
      <p>Drug interactions occur when one medication affects how another works. This can lead to reduced effectiveness or increased side effects. Interactions can happen between prescription drugs, over-the-counter medications, supplements, and even certain foods.</p>
      
      <h2>Types of Drug Interactions</h2>
      <ul>
        <li><strong>Drug-Drug Interactions:</strong> When two or more medications react with each other.</li>
        <li><strong>Drug-Food Interactions:</strong> When food affects how a medication is absorbed or metabolized.</li>
        <li><strong>Drug-Condition Interactions:</strong> When a medication worsens a medical condition.</li>
      </ul>
      
      <h2>Common Interaction Warning Signs</h2>
      <p>Watch for unexpected symptoms like nausea, dizziness, rapid heartbeat, or unusual bleeding. If you experience any concerning symptoms after starting a new medication, contact your healthcare provider immediately.</p>
      
      <h2>Prevention Tips</h2>
      <ul>
        <li>Keep an updated list of all medications and supplements</li>
        <li>Use one pharmacy for all prescriptions</li>
        <li>Ask your pharmacist to review your medications regularly</li>
        <li>Read medication guides and ask questions</li>
        <li>Be cautious with herbal supplements and vitamins</li>
      </ul>
      
      <h2>Tools for Checking Interactions</h2>
      <p>Use our online drug interaction checker or consult with our pharmacists. We can review your complete medication profile and identify potential issues.</p>
    `,
    category: "Safety",
    readTime: "5 min read",
    date: "March 5, 2026",
    slug: "understanding-drug-interactions",
    author: "James Wilson, RPh",
  },
  {
    id: 3,
    title: "Top 10 Vitamins for a Strong Immune System",
    excerpt: "Boost your immunity with the right combination of vitamins and supplements. Expert-backed recommendations from our pharmacists.",
    content: `
      <h2>The Immune System and Nutrition</h2>
      <p>A well-functioning immune system requires adequate nutrition. While no single vitamin can prevent illness, certain nutrients play crucial roles in supporting immune health.</p>
      
      <h2>Essential Immune-Supporting Vitamins</h2>
      <ul>
        <li><strong>Vitamin C:</strong> Supports the production of white blood cells. Found in citrus fruits, berries, and peppers.</li>
        <li><strong>Vitamin D:</strong> Essential for immune cell function. Get from sunlight, fatty fish, and fortified foods.</li>
        <li><strong>Vitamin A:</strong> Maintains mucosal barriers. Found in carrots, sweet potatoes, and leafy greens.</li>
        <li><strong>Vitamin E:</strong> An antioxidant that protects immune cells. Found in nuts, seeds, and vegetable oils.</li>
        <li><strong>Vitamin B6:</strong> Supports biochemical reactions in the immune system. Found in chicken, fish, and potatoes.</li>
      </ul>
      
      <h2>Important Minerals</h2>
      <p>Zinc, selenium, and iron are also crucial for immune function. A balanced diet typically provides these nutrients, but supplementation may be necessary for some individuals.</p>
      
      <h2>Quality Matters</h2>
      <p>Not all supplements are created equal. Look for third-party tested products with USP or NSF certification. Our pharmacists can recommend quality brands suited to your needs.</p>
      
      <h2>Consult Before Supplementing</h2>
      <p>Always consult with a healthcare provider before starting any supplement regimen, especially if you have existing health conditions or take medications.</p>
    `,
    category: "Vitamins",
    readTime: "4 min read",
    date: "March 1, 2026",
    slug: "top-vitamins-immune-system",
    author: "Dr. Maria Garcia, PharmD",
  },
];

export default function HealthBlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Article Not Found</h1>
          <p className="text-gray-500 mb-6">The article you're looking for doesn't exist.</p>
          <Link
            to="/health-blog"
            className="inline-flex items-center gap-2 text-[#0d7377] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Health Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#0d7377] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/health-blog"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Health Blog
          </Link>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="text-sm text-white/70">{post.readTime}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              {post.author}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {post.date}
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div
          className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-600 prose-li:text-gray-600 prose-strong:text-gray-900"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        
        {/* Back to Blog */}
        <div className="mt-12 pt-8 border-t border-gray-100">
          <Link
            to="/health-blog"
            className="inline-flex items-center gap-2 text-[#0d7377] hover:underline font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Health Blog
          </Link>
        </div>
      </div>
    </div>
  );
}
