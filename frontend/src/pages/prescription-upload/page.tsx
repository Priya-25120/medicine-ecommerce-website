import { motion } from "motion/react";
import { Upload, FileText, CheckCircle, Clock, Shield, Phone, AlertTriangle } from "lucide-react";
import { useState, useRef } from "react";
import { toast } from "sonner";

const steps = [
  {
    step: "01",
    icon: FileText,
    title: "Prepare Your Prescription",
    desc: "Get a valid prescription from your licensed physician. Must include doctor's name, DEA number, date, medication, dosage, and your name.",
  },
  {
    step: "02",
    icon: Upload,
    title: "Upload Securely",
    desc: "Take a clear photo or scan of your prescription and upload below. We accept JPG, PNG, and PDF files up to 10 MB.",
  },
  {
    step: "03",
    icon: CheckCircle,
    title: "Pharmacist Review",
    desc: "Our licensed pharmacists review your prescription within 2–4 hours during business hours. You'll receive an email confirmation.",
  },
  {
    step: "04",
    icon: Clock,
    title: "Order Processed",
    desc: "Once approved, your medication is dispensed and shipped. Track your order in real time from your account.",
  },
];

const accepted = ["JPEG / JPG", "PNG", "PDF", "HEIC (iPhone photos)", "TIFF"];
const notAccepted = ["Expired prescriptions", "Photocopies of prescriptions", "Prescriptions older than 1 year", "Illegible or incomplete prescriptions"];

export default function PrescriptionUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    const allowed = ["image/jpeg", "image/png", "application/pdf", "image/heic", "image/tiff"];
    if (!allowed.includes(f.type)) {
      toast.error("Unsupported file type. Please upload JPG, PNG, or PDF.");
      return;
    }
    if (f.size > 10 * 1024 * 1024) {
      toast.error("File too large. Maximum size is 10 MB.");
      return;
    }
    setFile(f);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      toast.error("Please upload your prescription first.");
      return;
    }
    setSubmitted(true);
    toast.success("Prescription submitted! Our pharmacists will review it within 2–4 hours.");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-[oklch(0.3_0.12_195)] py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/20 border border-white/30 rounded-full px-4 py-1.5 text-sm font-semibold mb-6"
          >
            <Upload className="w-4 h-4" />
            <span>Prescription Upload</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold mb-4"
          >
            Upload Your Prescription
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white text-lg max-w-2xl mx-auto"
          >
            Securely submit your prescription online. Our licensed pharmacists review
            every submission to ensure safe dispensing.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 mt-8"
          >
            {["HIPAA Secure", "Licensed Pharmacists", "24-Hour Review", "SSL Encrypted"].map((b) => (
              <span key={b} className="bg-white/15 border border-white/25 rounded-full px-4 py-1.5 text-sm font-medium">
                {b}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-14 bg-muted/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-foreground">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card border border-border rounded-2xl p-5 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-primary text-white font-extrabold text-lg flex items-center justify-center mx-auto mb-3">
                    {s.step}
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2 text-sm">{s.title}</h3>
                  <p className="text-xs text-muted-foreground">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upload Form */}
      <section className="py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center bg-card border border-border rounded-2xl p-10"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-extrabold text-foreground mb-2">Prescription Submitted!</h2>
              <p className="text-muted-foreground mb-4">
                Our licensed pharmacists will review your prescription within 2–4 hours.
                You'll receive a confirmation email shortly.
              </p>
              <p className="text-sm text-muted-foreground">File uploaded: <strong className="text-foreground">{file?.name}</strong></p>
              <button
                onClick={() => { setSubmitted(false); setFile(null); }}
                className="mt-6 text-sm text-primary hover:underline font-medium"
              >
                Upload another prescription
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-foreground mb-1">Upload Prescription</h2>
              <p className="text-muted-foreground text-sm mb-6">All uploads are encrypted and HIPAA compliant.</p>

              {/* Drop zone */}
              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                  dragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/40"
                }`}
              >
                <input
                  ref={inputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf,.heic,.tiff"
                  className="hidden"
                  onChange={(e) => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }}
                />
                <Upload className={`w-10 h-10 mx-auto mb-3 ${dragging ? "text-primary" : "text-muted-foreground"}`} />
                {file ? (
                  <div>
                    <p className="font-semibold text-foreground">{file.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{(file.size / 1024).toFixed(1)} KB · Click to change</p>
                  </div>
                ) : (
                  <div>
                    <p className="font-semibold text-foreground mb-1">Drag & drop or click to upload</p>
                    <p className="text-sm text-muted-foreground">JPG, PNG, PDF up to 10 MB</p>
                  </div>
                )}
              </div>

              {/* File requirements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <p className="text-sm font-semibold text-green-700 mb-2">Accepted Formats</p>
                  <ul className="space-y-1">
                    {accepted.map((a) => (
                      <li key={a} className="text-xs text-green-700 flex items-center gap-1.5">
                        <CheckCircle className="w-3 h-3 shrink-0" />{a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                  <p className="text-sm font-semibold text-red-700 mb-2">Not Accepted</p>
                  <ul className="space-y-1">
                    {notAccepted.map((a) => (
                      <li key={a} className="text-xs text-red-700 flex items-center gap-1.5">
                        <AlertTriangle className="w-3 h-3 shrink-0" />{a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-2 bg-primary/5 rounded-xl p-3 mb-6">
                <Shield className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <p className="text-xs text-foreground">
                  Your prescription is encrypted with 256-bit SSL and stored securely in compliance with HIPAA regulations.
                  It will only be accessed by licensed pharmacists for dispensing purposes.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white font-semibold rounded-xl py-3.5 hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Submit Prescription
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Help */}
      <section className="py-10 bg-muted/40">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h3 className="text-xl font-bold text-foreground mb-2">Need Help?</h3>
          <p className="text-muted-foreground text-sm mb-4">Our pharmacists are available 24/7 to assist with your prescription.</p>
          <a href="tel:18004325840" className="inline-flex items-center gap-2 bg-primary text-white rounded-xl px-6 py-3 font-semibold hover:bg-primary/90 transition-colors">
            <Phone className="w-4 h-4" />
            Call 1-800-HEALTH
          </a>
        </div>
      </section>
    </div>
  );
}
