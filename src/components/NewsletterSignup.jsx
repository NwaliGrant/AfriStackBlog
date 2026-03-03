// src/components/NewsletterSignup.jsx
import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import Button from "./ui/Button";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setEmail("");
      
      // Reset success message after 3 seconds
      setTimeout(() => setSubmitted(false), 3000);
    }, 1000);
  };

  return (
    <div className="bg-gradient-to-r from-[#0E7490] to-[#22C55E] rounded-2xl p-8 md:p-12 text-center text-[#F8FAFC]">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">Stay Updated</h2>
      <p className="mb-6 max-w-2xl mx-auto opacity-90">
        Get the latest tech stories delivered straight to your inbox. No spam, just quality content.
      </p>
      
      <form onSubmit={handleSubmit} className="max-w-md mx-auto">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email" 
              required
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white transition-colors"
            />
            {submitted && (
              <div className="absolute -top-10 left-0 right-0 flex justify-center">
                <div className="bg-[#22C55E] text-[#0B1220] px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 animate-bounce">
                  <CheckCircle className="h-4 w-4" />
                  Subscribed successfully!
                </div>
              </div>
            )}
          </div>
          <Button 
            type="submit" 
            variant="dark" 
            size="lg"
            disabled={loading}
            className="gap-2 min-w-[120px]"
          >
            {loading ? (
              "Subscribing..."
            ) : (
              <>
                Subscribe <Send className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
        <p className="text-xs mt-3 opacity-70">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </form>
    </div>
  );
}
