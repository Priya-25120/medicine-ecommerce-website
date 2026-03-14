import { motion, AnimatePresence } from "motion/react";
import { MapPin, Phone, Clock, Star, Search, Filter, Stethoscope, Heart, Brain, Eye, Bone, Baby, X, Calendar, User, Mail, FileText, CheckCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const specialties = [
  { name: "All Specialties", icon: Stethoscope },
  { name: "Cardiology", icon: Heart },
  { name: "Neurology", icon: Brain },
  { name: "Ophthalmology", icon: Eye },
  { name: "Orthopedics", icon: Bone },
  { name: "Pediatrics", icon: Baby },
];

const doctors = [
  {
    name: "Dr. Emily Carter, MD",
    specialty: "Cardiology",
    rating: 4.9,
    reviews: 312,
    distance: "0.8 miles",
    address: "125 E 72nd St, New York, NY 10021",
    phone: "(212) 555-0101",
    hours: "Mon–Fri 9am–5pm",
    accepting: true,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80",
    tags: ["Heart Disease", "Hypertension", "Arrhythmia"],
  },
  {
    name: "Dr. Marcus Williams, MD",
    specialty: "Neurology",
    rating: 4.8,
    reviews: 198,
    distance: "1.2 miles",
    address: "505 Park Ave, New York, NY 10022",
    phone: "(212) 555-0202",
    hours: "Mon–Thu 8am–6pm",
    accepting: true,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80",
    tags: ["Migraines", "Epilepsy", "Memory Disorders"],
  },
  {
    name: "Dr. Priya Sharma, MD",
    specialty: "Pediatrics",
    rating: 5.0,
    reviews: 445,
    distance: "0.5 miles",
    address: "234 W 44th St, New York, NY 10036",
    phone: "(212) 555-0303",
    hours: "Mon–Sat 8am–7pm",
    accepting: true,
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80",
    tags: ["Child Wellness", "Vaccinations", "ADHD"],
  },
  {
    name: "Dr. Robert Chen, MD",
    specialty: "Orthopedics",
    rating: 4.7,
    reviews: 267,
    distance: "2.1 miles",
    address: "88 W End Ave, New York, NY 10023",
    phone: "(212) 555-0404",
    hours: "Mon–Fri 8am–5pm",
    accepting: false,
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80",
    tags: ["Joint Replacement", "Sports Injuries", "Spine"],
  },
  {
    name: "Dr. Amara Johnson, MD",
    specialty: "Ophthalmology",
    rating: 4.9,
    reviews: 189,
    distance: "1.7 miles",
    address: "40 E 61st St, New York, NY 10065",
    phone: "(212) 555-0505",
    hours: "Tue–Sat 9am–6pm",
    accepting: true,
    image: "https://images.unsplash.com/photo-1591604021695-0c69b7c05981?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80",
    tags: ["Cataracts", "Glaucoma", "Retinal Diseases"],
  },
  {
    name: "Dr. David Kim, MD",
    specialty: "Cardiology",
    rating: 4.6,
    reviews: 143,
    distance: "3.0 miles",
    address: "160 E 34th St, New York, NY 10016",
    phone: "(212) 555-0606",
    hours: "Mon–Wed–Fri 10am–4pm",
    accepting: true,
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80",
    tags: ["Heart Failure", "Cholesterol", "Chest Pain"],
  },
];

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM",
];

type Doctor = typeof doctors[number];

function formatUSPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function BookingModal({ doctor, onClose }: { doctor: Doctor; onClose: () => void }) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    reason: "",
  });
  const [submitting, setSubmitting] = useState(false);

  // Minimum date: tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) { toast.error("Please enter your full name"); return; }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("Please enter a valid email address"); return;
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length !== 10) { toast.error("Please enter a valid 10-digit US phone number"); return; }
    if (!form.date) { toast.error("Please select an appointment date"); return; }
    if (!form.time) { toast.error("Please select a time slot"); return; }

    setSubmitting(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setStep("success");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-muted transition-colors z-10"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        {step === "success" ? (
          <div className="p-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <CheckCircle className="w-9 h-9 text-green-600" />
            </motion.div>
            <h2 className="text-xl font-bold text-foreground mb-2">Appointment Confirmed!</h2>
            <p className="text-muted-foreground text-sm mb-1">
              Your appointment with <strong className="text-foreground">{doctor.name}</strong> has been booked.
            </p>
            <p className="text-muted-foreground text-sm mb-1">
              <strong className="text-foreground">{form.date}</strong> at <strong className="text-foreground">{form.time}</strong>
            </p>
            <p className="text-muted-foreground text-sm mb-6">
              A confirmation will be sent to <strong className="text-foreground">{form.email}</strong>
            </p>
            <div className="bg-muted rounded-xl p-4 text-left mb-6">
              <p className="text-xs font-semibold text-muted-foreground mb-1">LOCATION</p>
              <p className="text-sm text-foreground">{doctor.address}</p>
              <p className="text-xs text-muted-foreground mt-1">{doctor.phone}</p>
            </div>
            <button
              onClick={onClose}
              className="w-full bg-primary text-white font-semibold py-2.5 rounded-xl hover:bg-primary/90 transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6">
            {/* Doctor info header */}
            <div className="flex items-center gap-3 pb-5 mb-5 border-b border-border">
              <img src={doctor.image} alt={doctor.name} className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <h2 className="font-bold text-foreground text-base">{doctor.name}</h2>
                <p className="text-sm text-primary font-medium">{doctor.specialty}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-xs text-muted-foreground">{doctor.rating} · {doctor.hours}</span>
                </div>
              </div>
            </div>

            <h3 className="text-lg font-bold text-foreground mb-4">Book an Appointment</h3>

            <div className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">
                  <User className="w-3.5 h-3.5 inline mr-1" />Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Smith"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">
                  <Mail className="w-3.5 h-3.5 inline mr-1" />Email Address
                </label>
                <input
                  type="email"
                  placeholder="example@gmail.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">
                  <Phone className="w-3.5 h-3.5 inline mr-1" />Phone Number
                </label>
                <div className="flex">
                  <span className="flex items-center gap-1 px-3 bg-muted border border-r-0 border-border rounded-l-lg text-sm text-muted-foreground font-medium">
                    🇺🇸 +1
                  </span>
                  <input
                    type="tel"
                    placeholder="(555) 000-0000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: formatUSPhone(e.target.value) })}
                    maxLength={14}
                    className="flex-1 px-3.5 py-2.5 rounded-r-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                  />
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">
                  <Calendar className="w-3.5 h-3.5 inline mr-1" />Appointment Date
                </label>
                <input
                  type="date"
                  min={minDate}
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                />
              </div>

              {/* Time Slots */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">
                  <Clock className="w-3.5 h-3.5 inline mr-1" />Select Time Slot
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setForm({ ...form, time: slot })}
                      className={`text-xs font-medium py-2 rounded-lg border transition-colors ${
                        form.time === slot
                          ? "bg-primary text-white border-primary"
                          : "bg-background border-border text-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reason */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">
                  <FileText className="w-3.5 h-3.5 inline mr-1" />Reason for Visit <span className="text-muted-foreground font-normal">(optional)</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Briefly describe your symptoms or reason for the visit..."
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-5 bg-primary text-white font-semibold py-3 rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Booking...
                </>
              ) : (
                "Confirm Appointment"
              )}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}

export default function FindDoctorPage() {
  const [query, setQuery] = useState("");
  const [activeSpecialty, setActiveSpecialty] = useState("All Specialties");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const filtered = doctors.filter((d) => {
    const matchSpec = activeSpecialty === "All Specialties" || d.specialty === activeSpecialty;
    const matchQuery =
      query === "" ||
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.specialty.toLowerCase().includes(query.toLowerCase()) ||
      d.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
    return matchSpec && matchQuery;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Booking Modal */}
      <AnimatePresence>
        {selectedDoctor && (
          <BookingModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-[oklch(0.3_0.12_195)] py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/20 border border-white/30 rounded-full px-4 py-1.5 text-sm font-semibold mb-6"
          >
            <Stethoscope className="w-4 h-4" />
            <span>Doctor Finder</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold mb-4"
          >
            Find a Doctor Near You
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white text-lg max-w-2xl mx-auto mb-8"
          >
            Browse verified, board-certified physicians by specialty and location.
            Book appointments directly through HealthMeds USA.
          </motion.p>
          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-xl mx-auto relative"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name, specialty, or condition..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white text-foreground placeholder:text-muted-foreground text-sm font-medium outline-none shadow-lg"
            />
          </motion.div>
        </div>
      </section>

      {/* Specialty filter - Sticky */}
      <section className="sticky top-0 z-30 py-4 border-b border-border bg-card shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-semibold text-foreground">Filter by Specialty</span>
          </div>
          <div className="flex flex-nowrap gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {specialties.map(({ name, icon: Icon }) => (
              <button
                key={name}
                onClick={() => setActiveSpecialty(name)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                  activeSpecialty === name
                    ? "bg-primary text-white"
                    : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />{name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-muted-foreground mb-6">
            Showing <strong className="text-foreground">{filtered.length}</strong> doctor{filtered.length !== 1 ? "s" : ""} near New York, NY
          </p>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">No doctors found matching your search.</div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((doc, i) => (
              <motion.div
                key={doc.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="p-5">
                  <div className="flex gap-4 mb-4">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <h3 className="font-bold text-foreground">{doc.name}</h3>
                      <p className="text-sm text-primary font-medium">{doc.specialty}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-semibold text-foreground">{doc.rating}</span>
                        <span className="text-xs text-muted-foreground">({doc.reviews} reviews)</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-start gap-2 text-xs text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-primary" />
                      <span>{doc.address} · <strong className="text-foreground">{doc.distance}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Phone className="w-3.5 h-3.5 text-primary" />{doc.phone}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="w-3.5 h-3.5 text-primary" />{doc.hours}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {doc.tags.map((t) => (
                      <span key={t} className="text-xs bg-primary/8 text-primary px-2.5 py-0.5 rounded-full">{t}</span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${doc.accepting ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {doc.accepting ? "Accepting Patients" : "Not Accepting"}
                    </span>
                    {doc.accepting && (
                      <button
                        onClick={() => setSelectedDoctor(doc)}
                        className="text-sm font-semibold text-white bg-primary rounded-lg px-4 py-1.5 hover:bg-primary/90 active:scale-95 transition-all"
                      >
                        Book Appointment
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
