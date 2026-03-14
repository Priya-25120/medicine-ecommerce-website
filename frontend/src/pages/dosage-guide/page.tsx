import { Pill, AlertCircle, CheckCircle } from "lucide-react";

const dosageTips = [
  {
    icon: Pill,
    title: "Always Read the Label",
    description: "Check the medication label for dosage instructions, frequency, and special precautions.",
  },
  {
    icon: AlertCircle,
    title: "Don't Skip Doses",
    description: "Take your medication at the same time each day. If you miss a dose, follow the instructions on the label or contact your pharmacist.",
  },
  {
    icon: CheckCircle,
    title: "Complete the Full Course",
    description: "Even if you feel better, finish all prescribed medication unless directed otherwise by your doctor.",
  },
];

export default function DosageGuidePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#0d7377] text-white py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Pill className="w-12 h-12 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Dosage Guide</h1>
          <p className="text-white/80">Important tips for taking your medications safely</p>
        </div>
      </div>

      {/* Tips */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-6">
          {dosageTips.map((tip, index) => {
            const Icon = tip.icon;
            return (
              <div
                key={index}
                className="flex gap-4 p-6 bg-gray-50 rounded-xl"
              >
                <div className="w-12 h-12 bg-[#0d7377]/10 rounded-full flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-[#0d7377]" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">{tip.title}</h3>
                  <p className="text-gray-600 text-sm">{tip.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 p-6 bg-[#f0fdfa] rounded-xl border border-[#0d7377]/20">
          <h3 className="font-semibold text-[#0d7377] mb-2">Need Help?</h3>
          <p className="text-gray-600 text-sm">
            Our licensed pharmacists are available 24/7 to answer your dosage questions.
            Call us at 1-800-HEALTH or chat with us online.
          </p>
        </div>
      </div>
    </div>
  );
}
