import { Link } from "react-router-dom";
import { Plus, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const footerLinks = {
  "Quick Links": [
    { label: "Home", href: "/" },
    { label: "Shop Medicines", href: "/shop" },
    { label: "Categories", href: "/categories" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ],
  "Customer Service": [
    { label: "Track Your Order", href: "/orders" },
    { label: "My Account", href: "/account" },
    { label: "FAQ", href: "/faq" },
    { label: "Return Policy", href: "/return-policy" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
  "Health Resources": [
    { label: "Drug Interactions", href: "/drug-interactions" },
    { label: "Dosage Guide", href: "/dosage-guide" },
    { label: "Prescription Upload", href: "/prescription-upload" },
    { label: "Health Blog", href: "/health-blog" },
    { label: "Find a Doctor", href: "/find-doctor" },
  ],
};

const trustBadges = [
  "HIPAA Compliant",
  "NABP Accredited", 
  "FDA Registered",
  "Licensed Pharmacists",
  "SSL Secured",
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 bg-[#0d7377] rounded-lg">
                <Plus className="w-5 h-5 text-white" strokeWidth={3} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-bold text-white tracking-tight">
                  HealthMeds
                </span>
                <span className="text-[10px] font-semibold text-[#0d7377] tracking-widest uppercase">
                  USA
                </span>
              </div>
            </Link>

            {/* Description */}
            <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-xs">
              Your trusted online pharmacy in the USA. Licensed, safe, and affordable medications delivered to your door.
            </p>

            {/* Contact Info */}
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#0d7377] shrink-0" />
                <span>1-800-HEALTH (432-584)</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#0d7377] shrink-0" />
                <span>support@healthmedsusa.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#0d7377] shrink-0" />
                <span>New York, NY 10001, USA</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#0d7377] flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4 text-gray-400 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-white mb-4 text-sm">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-gray-400 hover:text-[#0d7377] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Badges Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            {trustBadges.map((badge) => (
              <span
                key={badge}
                className="text-xs text-gray-500 px-3 py-1.5 rounded-full border border-white/10"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
