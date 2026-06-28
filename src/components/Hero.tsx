import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, Sparkles, Download, Code, Award, CheckCircle, FileText, Eye, ExternalLink, ChevronDown } from "lucide-react";
import profileImage from "../img/Sumit8542.jpeg"

// =========================================================================
// RESUME LINKS CONFIGURATION
// Configured to direct Google Drive view and direct download links!
// =========================================================================
const RESUME_VIEW_LINK = "https://drive.google.com/file/d/1EaqRIQq-TK_fTN0tqh8jxG2LCDP1b6TE/view?usp=drive_link";
const RESUME_DOWNLOAD_LINK = "https://drive.google.com/uc?export=download&id=1EaqRIQq-TK_fTN0tqh8jxG2LCDP1b6TE";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const subtitles = [
    "MERN Stack Architect",
    "React & Full Stack Developer",
    "AI Integration Expert",
    "Creative Systems Designer"
  ];

  // Particle System Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: { x: number; y: number; vx: number; vy: number; radius: number }[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      const particleCount = Math.min(60, Math.floor((canvas.width * canvas.height) / 20000));
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 2 + 1,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw subtle grids
      ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
      ctx.lineWidth = 1;
      const step = 60;
      for (let x = 0; x < canvas.width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw and update particles
      particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;

        // Boundary bounce
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(168, 85, 247, 0.15)";
        ctx.fill();

        // Connect nearby particles
        for (let j = index + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(168, 85, 247, ${0.08 * (1 - dist / 120)})`;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // Typing Effect Loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = subtitles[subtitleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, typedText.length - 1));
      }, 40);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, typedText.length + 1));
      }, 80);
    }

    // Finished typing full word
    if (!isDeleting && typedText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 1800);
    } 
    // Finished deleting word
    else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setSubtitleIndex((prev) => (prev + 1) % subtitles.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, subtitleIndex]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center overflow-hidden py-32 bg-[#0a0a0a]"
    >
      {/* Background Interactive Nodes Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Background Lighting Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-primary/10 via-secondary-fixed-dim/5 to-transparent blur-[120px] pointer-events-none" />

      <div className="px-margin-mobile md:px-gutter max-w-container-max mx-auto w-full relative z-10 flex flex-col items-center text-center">
        {/* Dynamic Profile Avatar */}
        <div className="relative mb-8 group cursor-pointer">
          {/* Glowing rotating neon border */}
          <div className="absolute inset-[-4px] rounded-full bg-gradient-to-tr from-primary via-[#a855f7] to-secondary-fixed-dim animate-spin-slow blur-[6px] opacity-75 group-hover:opacity-100 transition-opacity" />
          {/* Inner image container */}
          <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden border-[3px] border-[#0e0e0e] bg-[#161616] flex items-center justify-center">
            <img
              src={profileImage}
              alt="Sumit profile"
              className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            />
          </div>
          {/* Status Indicator */}
          <span className="absolute bottom-1 right-2 bg-secondary-fixed-dim w-3.5 h-3.5 rounded-full border-2 border-[#0e0e0e] shadow-lg shadow-secondary-fixed-dim/40" />
        </div>

        {/* Cinematic Title */}
        <h1 className="font-display-lg text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white max-w-4xl leading-[1.1] mb-6">
          Building Intelligent <span className="bg-gradient-to-r from-primary via-purple-400 to-secondary-fixed-dim bg-clip-text text-transparent">Digital Experiences</span>
        </h1>

        {/* Typing Subtitle */}
        <div className="h-8 flex items-center justify-center mb-10">
          <p className="font-mono text-sm sm:text-base md:text-lg text-secondary-fixed-dim font-medium tracking-wide flex items-center gap-2">
            <Sparkles className="w-4.5 h-4.5" />
            <span>{typedText}</span>
            <span className="w-[2px] h-4 md:h-5 bg-secondary-fixed-dim animate-pulse inline-block" />
          </p>
        </div>
        {/* CTA Cluster */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 mb-16 w-full max-w-3xl">
          <button
            onClick={() => scrollToSection("projects")}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-primary text-on-primary-container font-semibold text-xs tracking-wide hover:scale-105 active:scale-95 shadow-lg shadow-primary/25 hover:shadow-primary/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            View Projects <ArrowRight className="w-4 h-4" />
          </button>

          {/* Resume View/Download Single Component (Dropdown) */}
          <div ref={dropdownRef} className="relative w-full sm:w-auto">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#1c1b1b] hover:bg-white/5 border border-glass text-white font-semibold text-xs tracking-wide hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-primary animate-pulse" />
              <span>Resume</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${dropdownOpen ? 'rotate-180 text-primary' : ''}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-[#131313] border border-glass rounded-xl shadow-2xl p-2 animate-fadeIn z-30">
                <a
                  href={RESUME_VIEW_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs text-on-surface-variant hover:text-primary hover:bg-white/5 transition-all cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-primary" />
                  View Resume
                </a>
                <a
                  href={RESUME_DOWNLOAD_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs text-on-surface-variant hover:text-primary hover:bg-white/5 transition-all border-t border-white/5 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-primary" />
                  Download PDF
                </a>
              </div>
            )}
          </div>

          <button
            onClick={() => scrollToSection("contact")}
            className="text-xs font-semibold text-on-surface-variant hover:text-primary transition-all flex items-center gap-1 group mt-3 sm:mt-0 cursor-pointer"
          >
            Contact Me <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Explore indicator */}
        <button
          onClick={() => scrollToSection("about")}
          className="flex flex-col items-center gap-1.5 animate-bounce text-outline hover:text-white transition-all pointer-events-auto cursor-pointer"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase">Explore System</span>
          <span className="w-1 h-3 bg-outline rounded-full block" />
        </button>
      </div>
    </section>
  );
}
