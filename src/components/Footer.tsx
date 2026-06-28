import React from "react";
import { ArrowUp, Github, Linkedin, Cpu } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0e0e0e] border-t border-glass py-12 relative overflow-hidden">
      <div className="px-margin-mobile md:px-gutter max-w-container-max mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Brand Name & copyright */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="font-display-lg text-lg text-white font-bold tracking-tight">Sumit's Portfolio</p>
          <p className="text-[10px] text-outline font-mono">
            &copy; {new Date().getFullYear()} Sumit Kanwajiya. Crafted with absolute precision.
          </p>
        </div>

        {/* Center: Social links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Sumitkanwajiya/"
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full bg-white/5 border border-glass hover:bg-white/10 flex items-center justify-center text-outline hover:text-white transition-colors"
          >
            <Github className="w-4.5 h-4.5" />
          </a>
          <a
            href="https://www.linkedin.com/in/sumit-kanojiya-2b0a4b1b6/"
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full bg-white/5 border border-glass hover:bg-white/10 flex items-center justify-center text-outline hover:text-white transition-colors"
          >
            <Linkedin className="w-4.5 h-4.5" />
          </a>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-glass rounded-full text-[10px] font-mono text-outline">
            <Cpu className="w-3.5 h-3.5 text-secondary-fixed-dim" /> Nodes Stable
          </div>
        </div>

        {/* Right: Scroll to top */}
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-white/5 border border-glass hover:bg-white/10 flex items-center justify-center text-outline hover:text-white hover:scale-105 active:scale-95 transition-all cursor-pointer"
          title="Back to Top"
        >
          <ArrowUp className="w-4.5 h-4.5" />
        </button>

      </div>
    </footer>
  );
}
