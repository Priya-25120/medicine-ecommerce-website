import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { toast } from "sonner";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: "1-800-HEALTH (432-584)",
    subtext: "Available 24/7",
  },
  {
    icon: Mail,
    title: "Email",
    details: "support@healthmedsusa.com",
    subtext: "Response within 2 hours",
  },
  {
    icon: MapPin,
    title: "Address",
    details: "123 Health Avenue",
    subtext: "New York, NY 10001, USA",
  },
  {
    icon: Clock,
    title: "Hours",
    details: "Mon-Fri: 9AM - 10PM EST",
    subtext: "Sat-Sun: 10AM - 6PM EST",
  },
];

const subjects = [
  "Order Status",
  "Prescription Inquiry",
  "Product Question",
  "Returns & Refunds",
  "Technical Support",
  "General Inquiry",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [showSubjectDropdown, setShowSubjectDropdown] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("http://localhost:5000/api/messages", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        toast.success("Message sent! We'll get back to you within 2 hours.");
        setFormData({ fullName: "", email: "", subject: "", message: "" });
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      toast.error("Network error. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-[#0d7377] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider mb-4">
            CONTACT US
          </p>
          <h1 className="text-4xl font-bold mb-4">We're Here to Help</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            Have a question about your order, prescription, or a medication? Our licensed
            pharmacists and support team are ready to assist you.
          </p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info) => {
            const Icon = info.icon;
            return (
              <div
                key={info.title}
                className="bg-white rounded-xl border border-gray-100 p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-[#f0fdfa] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-[#0d7377]" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{info.title}</h3>
                <p className="text-sm text-gray-900">{info.details}</p>
                <p className="text-xs text-gray-500 mt-1">{info.subtext}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Send Us a Message</h2>
            <p className="text-gray-500 text-sm mb-6">
              Fill out the form below and we'll get back to you within 2 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <Input
                    type="text"
                    placeholder="John Smith"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="h-11"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-11"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowSubjectDropdown(!showSubjectDropdown)}
                    className="w-full h-11 px-3 border border-gray-200 rounded-lg text-left text-sm focus:outline-none focus:ring-2 focus:ring-[#0d7377]/20 focus:border-[#0d7377] flex items-center justify-between bg-white"
                  >
                    <span className={formData.subject ? "text-gray-900" : "text-gray-400"}>
                      {formData.subject || "Select a subject"}
                    </span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>
                  
                  {showSubjectDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                      {subjects.map((subject) => (
                        <button
                          key={subject}
                          type="button"
                          onClick={() => {
                            setFormData({ ...formData, subject });
                            setShowSubjectDropdown(false);
                          }}
                          className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                        >
                          {subject}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell us how we can help you..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0d7377]/20 focus:border-[#0d7377] resize-y min-h-[120px]"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#0d7377] hover:bg-[#0a5a5e] text-white h-12 gap-2"
              >
                <Send className="w-4 h-4" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
