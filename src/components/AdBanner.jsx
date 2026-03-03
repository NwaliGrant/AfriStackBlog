// src/components/AdBanner.jsx
import { useState, useEffect } from "react";
import { X, Sparkles } from "lucide-react";
import Button from "./ui/Button";

export default function AdBanner() {
  const [isVisible, setIsVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState(10);

  // Countdown timer
  useEffect(() => {
    if (!isVisible) return;
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="relative bg-gradient-to-r from-[#0B1220] to-[#0E7490] rounded-xl p-6 text-[#F8FAFC] overflow-hidden">
      {/* Background Sparkle Effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-2 left-2 animate-pulse">
          <Sparkles className="h-12 w-12" />
        </div>
        <div className="absolute bottom-2 right-2 animate-pulse delay-700">
          <Sparkles className="h-16 w-16" />
        </div>
      </div>

      {/* Close Button */}
      <button
        onClick={() => setIsVisible(false)}
        className="absolute top-2 right-2 p-1 rounded-full hover:bg-white/10 transition-colors"
        aria-label="Close ad"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Content */}
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex-1">
          <span className="inline-block px-3 py-1 bg-[#22C55E] text-[#0B1220] rounded-full text-xs font-semibold mb-3">
            SPONSORED
          </span>
          <h3 className="text-xl md:text-2xl font-bold mb-2">
            Level Up Your Coding Skills
          </h3>
          <p className="text-[#94A3B8] mb-3 max-w-2xl">
            Join thousands of African developers learning with AfriStack Pro. Get access to premium tutorials, projects, and community.
          </p>
          
          {/* Countdown Timer */}
          {timeLeft > 0 && (
            <p className="text-sm text-[#22C55E] mb-3">
              ⏰ Special offer ends in {timeLeft} seconds!
            </p>
          )}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="accent" size="lg">
            Start Free Trial
          </Button>
          <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-[#0B1220]">
            Learn More
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      {timeLeft > 0 && (
        <div className="absolute bottom-0 left-0 h-1 bg-[#22C55E] transition-all duration-1000 ease-linear"
          style={{ width: `${(timeLeft / 10) * 100}%` }}
        />
      )}
    </div>
  );
}
