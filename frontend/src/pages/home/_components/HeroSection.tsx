import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button.tsx";
import { ArrowRight, Shield, Clock, Truck, Star, Check, ChevronLeft, ChevronRight } from "lucide-react";

const heroImages = [
  "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&h=500&fit=crop",
  "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=500&fit=crop",
  "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&h=500&fit=crop",
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  // Auto-play carousel every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-[#0d7377] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#14a085]/30 border border-[#14a085]/50 rounded-full px-4 py-2 text-sm">
              <Shield className="w-4 h-4 text-[#4ade80]" />
              <span>Licensed & Certified US Pharmacy</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
              Your Health,
              <br />
              <span className="text-[#4ade80]">Delivered</span> to
              <br />
              Your Door
            </h1>

            {/* Subtext */}
            <p className="text-lg text-white/80 max-w-lg">
              Shop 10,000+ genuine medicines, vitamins, and healthcare products. Fast delivery, competitive prices, and expert pharmacist support available 24/7.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/shop">
                <Button size="lg" className="bg-white text-[#0d7377] hover:bg-white/90 gap-2 font-semibold">
                  Shop Medicines
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/categories">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white/40 text-white hover:bg-white/10 hover:border-white/60 bg-[#0a5a5e]"
                >
                  Browse Categories
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-6 border-t border-white/20 mt-6">
              <div>
                <p className="text-3xl font-bold">10,000+</p>
                <p className="text-sm text-white/70">Products</p>
              </div>
              <div>
                <p className="text-3xl font-bold">500K+</p>
                <p className="text-sm text-white/70">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl font-bold flex items-center gap-1">
                  4.9<Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                </p>
                <p className="text-sm text-white/70">Avg. Rating</p>
              </div>
            </div>
          </div>

          {/* Right Content - Image with floating cards */}
          <div className="relative hidden lg:block">
            {/* Main Image Container */}
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={heroImages[currentSlide]}
                alt="Pharmacist helping customer"
                className="w-full h-[400px] object-cover rounded-2xl"
              />
              
              {/* Carousel Arrows */}
              <button 
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Floating Cards */}
              {/* 24/7 Support Card - Top Right */}
              <div className="absolute top-4 right-4 bg-white rounded-xl p-3 shadow-lg">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#0d7377]/10 rounded-full flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#0d7377]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">24/7 Support</p>
                    <p className="text-xs text-gray-500">Expert pharmacists</p>
                  </div>
                </div>
              </div>

              {/* Bottom Cards Container */}
              <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                {/* 10,000+ Products Card */}
                <div className="bg-white rounded-xl p-3 shadow-lg flex-1">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#4ade80]/10 rounded-full flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5 text-[#4ade80]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#0d7377]">10,000+ Products</p>
                      <p className="text-xs text-gray-500">Genuine medicines & vitamins</p>
                    </div>
                  </div>
                </div>

                {/* Free Delivery Card */}
                <div className="bg-white rounded-xl p-3 shadow-lg flex-1">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#0d7377]/10 rounded-full flex items-center justify-center shrink-0">
                      <Truck className="w-5 h-5 text-[#0d7377]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Free Delivery</p>
                      <p className="text-xs text-gray-500">Orders over $50</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Carousel Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    index === currentSlide 
                      ? "bg-white w-6" 
                      : "bg-white/40 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
