// src/pages/NotFound.jsx
import { Link } from "react-router-dom";
import { Home, ArrowLeft, Search } from "lucide-react";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="text-center max-w-2xl mx-auto">
        <div className="relative mb-8">
          <h1 className="text-9xl md:text-[150px] font-bold text-[#0E7490]/10 dark:text-[#22C55E]/10 select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-gradient-to-r from-[#0E7490] to-[#22C55E] bg-clip-text text-transparent">
              <span className="text-7xl md:text-8xl font-bold">404</span>
            </div>
          </div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-4">
          Page Not Found
        </h2>
        
        <p className="text-lg text-[#94A3B8] mb-8 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist.
        </p>

        <div className="mb-8 flex justify-center">
          <div className="relative w-48 h-48">
            <div className="absolute inset-0 bg-gradient-to-r from-[#0E7490]/20 to-[#22C55E]/20 rounded-full animate-pulse"></div>
            <div className="absolute inset-4 bg-[#F8FAFC] dark:bg-[#0B1220] rounded-full flex items-center justify-center">
              <Search className="w-16 h-16 text-[#94A3B8]" />
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
         {/* NEW WAY - without asChild */}
            <Link to="/">
              <Button size="lg" className="gap-2 group">
                <Home className="h-4 w-4 group-hover:scale-110 transition-transform" />
                Go Home
              </Button>
            </Link>
                      
          <Button 
            variant="outline" 
            size="lg"
            className="gap-2 group"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
}
