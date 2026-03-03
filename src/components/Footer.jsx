// src/components/Footer.jsx
import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin, Mail, Heart } from "lucide-react"; // Added Heart import

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F8FAFC] dark:bg-[#0B1220] border-t border-[#94A3B8]/20 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link 
              to="/" 
              className="text-2xl font-bold text-[#0E7490] dark:text-[#22C55E]"
            >
              AfriStack
            </Link>
            <p className="text-[#94A3B8] text-sm leading-relaxed">
              Empowering African developers through quality tech content, tutorials, and community.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-semibold text-[#0B1220] dark:text-[#F8FAFC] mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] transition-colors text-sm">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] transition-colors text-sm">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories Column */}
          <div>
            <h3 className="font-semibold text-[#0B1220] dark:text-[#F8FAFC] mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/blog?category=React" className="text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] transition-colors text-sm">
                  React
                </Link>
              </li>
              <li>
                <Link to="/blog?category=AI" className="text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] transition-colors text-sm">
                  AI
                </Link>
              </li>
              <li>
                <Link to="/blog?category=Backend" className="text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] transition-colors text-sm">
                  Backend
                </Link>
              </li>
              <li>
                <Link to="/blog?category=Frontend" className="text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] transition-colors text-sm">
                  Frontend
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h3 className="font-semibold text-[#0B1220] dark:text-[#F8FAFC] mb-4">Connect With Us</h3>
            <div className="flex space-x-4 mb-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#94A3B8]/10 text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] hover:bg-[#94A3B8]/20 transition-all"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#94A3B8]/10 text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] hover:bg-[#94A3B8]/20 transition-all"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#94A3B8]/10 text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] hover:bg-[#94A3B8]/20 transition-all"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="mailto:info@afristack.com" 
                className="p-2 rounded-lg bg-[#94A3B8]/10 text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] hover:bg-[#94A3B8]/20 transition-all"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <p className="text-[#94A3B8] text-sm">
              Subscribe to our newsletter for the latest updates.
            </p>
          </div>
        </div>

        {/* Bottom Bar with Credit Line */}
        <div className="border-t border-[#94A3B8]/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#94A3B8]">
            © {currentYear} AfriStack. All rights reserved.
          </p>
          <p className="text-sm text-[#94A3B8] flex items-center gap-1">
            Made with{" "}
            <Heart className="w-4 h-4 text-red-500 animate-pulse inline-block" />{" "}
            by{" "}
            <a 
              href="https://nwaligrant.vercel.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#0E7490] dark:text-[#22C55E] hover:underline transition-colors duration-300"
            >
              Nwali Grant
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
