import { motion } from "motion/react";
import { AlertTriangle, Search, Info, Zap, Shield } from "lucide-react";
import { useState } from "react";

const interactions = [
  {
    drug1: "Warfarin (Coumadin)",
    drug2: "Aspirin",
    severity: "Major",
    effect: "Increased risk of bleeding. Combination can cause serious or life-threatening hemorrhage.",
    advice: "Avoid combination unless prescribed by a doctor who will monitor INR closely.",
  },
  {
    drug1: "Metformin",
    drug2: "Ibuprofen (Advil)",
    severity: "Moderate",
    effect: "NSAIDs may reduce kidney function and increase metformin levels, raising lactic acidosis risk.",
    advice: "Use acetaminophen for pain relief instead. Consult your pharmacist.",
  },
  {
    drug1: "Lisinopril",
    drug2: "Potassium supplements",
    severity: "Moderate",
    effect: "ACE inhibitors increase potassium levels. Adding supplements can cause dangerous hyperkalemia.",
    advice: "Avoid high-potassium foods and supplements unless directed by your doctor.",
  },
  {
    drug1: "Simvastatin",
    drug2: "Grapefruit juice",
    severity: "Major",
    effect: "Grapefruit blocks enzymes that break down statins, dramatically increasing drug levels.",
    advice: "Avoid grapefruit and grapefruit juice while taking statin medications.",
  },
  {
    drug1: "Sertraline (Zoloft)",
    drug2: "Tramadol",
    severity: "Major",
    effect: "Risk of serotonin syndrome: confusion, agitation, rapid heart rate, high blood pressure.",
    advice: "Do not combine without direct physician supervision. Seek emergency care for symptoms.",
  },
  {
    drug1: "Ciprofloxacin",
    drug2: "Antacids (Calcium/Magnesium)",
    severity: "Moderate",
    effect: "Antacids reduce absorption of ciprofloxacin by up to 90%, reducing its effectiveness.",
    advice: "Take ciprofloxacin 2 hours before or 6 hours after antacids.",
  },
  {
    drug1: "Digoxin",
    drug2: "Amiodarone",
    severity: "Major",
    effect: "Amiodarone significantly increases digoxin levels, risking toxicity and heart rhythm problems.",
    advice: "Reduce digoxin dose by 50% and monitor levels closely with physician guidance.",
  },
  {
    drug1: "Levothyroxine",
    drug2: "Calcium carbonate",
    severity: "Moderate",
    effect: "Calcium reduces thyroid hormone absorption, potentially causing hypothyroidism symptoms.",
    advice: "Take levothyroxine at least 4 hours apart from calcium supplements.",
  },
];

const severityConfig: Record<string, { bg: string; text: string; border: string }> = {
  Major: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
  Moderate: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  Minor: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
};

export default function DrugInteractionsPage() {
  const [query, setQuery] = useState("");
  const filtered = interactions.filter(
    (i) =>
      query === "" ||
      i.drug1.toLowerCase().includes(query.toLowerCase()) ||
      i.drug2.toLowerCase().includes(query.toLowerCase()),
  );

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
            <Zap className="w-4 h-4" />
            <span>Drug Interaction Checker</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold mb-4"
          >
            Drug Interactions Guide
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white text-lg max-w-2xl mx-auto mb-8"
          >
            Learn about common drug-drug and drug-food interactions to stay safe.
            Always consult your pharmacist or physician before combining medications.
          </motion.p>
          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-lg mx-auto relative"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by drug name (e.g., Warfarin, Aspirin...)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white text-foreground placeholder:text-muted-foreground text-sm font-medium outline-none shadow-lg"
            />
          </motion.div>
        </div>
      </section>

      {/* Warning banner */}
      <div className="bg-amber-50 border-b border-amber-200 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3 text-sm text-amber-800">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <p>
            <strong>Disclaimer:</strong> This information is for educational purposes only. Always consult your pharmacist or physician before starting, stopping, or changing any medication.
          </p>
        </div>
      </div>

      {/* Severity legend */}
      <section className="py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              { level: "Major", desc: "Life-threatening — avoid combination", color: "bg-red-100 border-red-300 text-red-700" },
              { level: "Moderate", desc: "May worsen condition — use caution", color: "bg-amber-100 border-amber-300 text-amber-700" },
              { level: "Minor", desc: "Small effect — monitor for changes", color: "bg-blue-100 border-blue-300 text-blue-700" },
            ].map((s) => (
              <div key={s.level} className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium ${s.color}`}>
                <Info className="w-4 h-4" />
                <span className="font-bold">{s.level}:</span> {s.desc}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactions list */}
      <section className="pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {filtered.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                No interactions found for "{query}". Try a different drug name.
              </div>
            )}
            {filtered.map((item, i) => {
              const config = severityConfig[item.severity] ?? severityConfig.Minor;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="bg-card border border-border rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="font-bold text-foreground">{item.drug1}</span>
                    <span className="text-muted-foreground text-sm">+</span>
                    <span className="font-bold text-foreground">{item.drug2}</span>
                    <span className={`ml-auto text-xs font-bold px-3 py-1 rounded-full border ${config.bg} ${config.text} ${config.border}`}>
                      {item.severity}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    <span className="font-semibold text-foreground">Effect: </span>{item.effect}
                  </p>
                  <div className="flex items-start gap-2 bg-primary/5 rounded-xl p-3">
                    <Shield className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p className="text-sm text-foreground">
                      <span className="font-semibold">Pharmacist Advice: </span>{item.advice}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
