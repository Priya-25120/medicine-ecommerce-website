import { useState } from "react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Mail, CheckCircle, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      toast.success("Thanks for subscribing!");
    }
  };

  return (
    <section className="py-16 bg-[#0d7377]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Mail className="w-6 h-6 text-white" />
        </div>

        {/* Heading */}
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">
          Stay Healthy. Stay Informed.
        </h2>

        {/* Description */}
        <p className="text-white/80 mb-8 max-w-lg mx-auto">
          Subscribe to get exclusive deals, health tips, and early access to new products from our licensed pharmacists.
        </p>

        {subscribed ? (
          <div className="flex items-center justify-center gap-2 text-green-300">
            <CheckCircle className="w-5 h-5" />
            <span>You are now subscribed!</span>
          </div>
        ) : (
          <>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40 h-12"
                required
              />
              <Button 
                type="submit" 
                className="bg-white text-[#0d7377] hover:bg-white/90 font-semibold h-12 px-6 gap-2"
              >
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
            
            {/* Privacy Note */}
            <p className="text-xs text-white/50 mt-4">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
