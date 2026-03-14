import { Shield, Award, Heart, Users, CheckCircle } from "lucide-react";

const stats = [
  { value: "500K+", label: "Happy Customers" },
  { value: "10K+", label: "Medicine SKUs" },
  { value: "50+", label: "Expert Pharmacists" },
  { value: "15+", label: "Years of Experience" },
];

const coreValues = [
  {
    icon: Shield,
    title: "Safety First",
    description: "Every product undergoes rigorous quality checks",
  },
  {
    icon: Award,
    title: "Certified Excellence",
    description: "FDA registered, NABP accredited",
  },
  {
    icon: Heart,
    title: "Patient-Centered Care",
    description: "We put your health and well-being first",
  },
  {
    icon: Users,
    title: "Community Trust",
    description: "Half a million Americans trust us with their health",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-[#0d7377] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider mb-4">
            ABOUT US
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            America's Most Trusted
            <br />
            Online Pharmacy
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">
            HealthMeds USA was founded in 2009 with a single mission: to make quality
            healthcare accessible and affordable for every American family.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl lg:text-4xl font-bold text-[#0d7377] mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <p className="text-sm font-semibold text-[#0d7377] uppercase tracking-wider mb-3">
              OUR STORY
            </p>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Bridging the Gap in Healthcare Access
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Founded in New York City in 2009, HealthMeds USA started as a small
                neighborhood pharmacy with a big dream: to make medications
                affordable and accessible for all Americans, regardless of where they live.
              </p>
              <p>
                Today, we operate one of the largest online pharmacy platforms in the
                USA, serving over 500,000 customers in all 50 states. Our team of 50+
                licensed pharmacists ensures that every order is safe, accurate, and
                delivered on time.
              </p>
              <p>
                We are proud to be NABP accredited and fully HIPAA compliant, providing
                the same level of care and privacy you'd expect from your trusted local
                pharmacist — just more convenient.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=500&fit=crop"
                alt="Licensed Pharmacist"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Our Core Values
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="text-center">
                  <div className="w-16 h-16 bg-[#0d7377]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-[#0d7377]" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-500">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-[#f0fdfa] rounded-2xl p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 bg-[#0d7377] rounded-full flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
            </div>
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Fully Licensed & Certified
              </h3>
              <p className="text-gray-600 mb-4">
                HealthMeds USA is licensed in all 50 states and holds accreditations from
                NABP, FDA, and follows strict HIPAA compliance guidelines.
              </p>
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                {["NABP Accredited", "FDA Registered", "HIPAA Compliant", "VIPPS Certified"].map((badge) => (
                  <span
                    key={badge}
                    className="px-4 py-2 bg-white rounded-full text-sm font-medium text-[#0d7377] border border-[#0d7377]/20"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
