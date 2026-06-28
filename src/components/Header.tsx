import React, { useState, useEffect } from "react";
import { Menu, X, Rocket, ChevronDown, Eye, Download } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [resumeDropdownOpen, setResumeDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active link tracker
      const sections = ["home", "about", "experience", "skills", "certifications", "projects", "contact"];
      const scrollPos = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const menuItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "certifications", label: "Certifications" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 h-20 transition-all duration-500 border-b ${
        scrolled
          ? "bg-surface-glass backdrop-blur-xl border-glass shadow-2xl shadow-glow-purple/5"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="flex justify-between items-center px-margin-mobile md:px-gutter max-w-container-max mx-auto h-full">
        {/* Brand Logo */}
        <button
          onClick={() => scrollToSection("home")}
          className="font-display-lg text-2xl md:text-3xl tracking-tighter text-primary font-bold hover:scale-[0.98] active:scale-95 transition-all text-left"
        >
          Sumit Kanwajiya
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`font-body-md text-sm transition-all duration-300 relative py-1 hover:text-primary cursor-pointer ${
                activeSection === item.id
                  ? "text-primary font-bold"
                  : "text-on-surface-variant"
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          ))}

          {/* Resume Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setResumeDropdownOpen(true)}
            onMouseLeave={() => setResumeDropdownOpen(false)}
          >
            <button
              className="font-body-md text-sm transition-all duration-300 relative py-1 hover:text-primary text-on-surface-variant flex items-center gap-1 cursor-pointer"
            >
              Resume
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${resumeDropdownOpen ? "rotate-180 text-primary" : ""}`} />
            </button>

            {resumeDropdownOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-[#131313] border border-glass rounded-xl shadow-2xl p-2 animate-fadeIn z-50">
                <a
                  href="https://drive.google.com/file/d/1EaqRIQq-TK_fTN0tqh8jxG2LCDP1b6TE/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs text-on-surface-variant hover:text-primary hover:bg-white/5 transition-all cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-primary" />
                  View Resume
                </a>
                <a
                  href="https://drive.google.com/uc?export=download&id=1EaqRIQq-TK_fTN0tqh8jxG2LCDP1b6TE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs text-on-surface-variant hover:text-primary hover:bg-white/5 transition-all border-t border-white/5 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-primary" />
                  Download PDF
                </a>
              </div>
            )}
          </div>
        </nav>

      {/* Action Button */}
      <div className="hidden md:flex items-center">
        <button
          onClick={() => scrollToSection("contact")}
          className="px-6 py-2.5 rounded-full bg-primary text-on-primary-container font-label-md hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/25 font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
        >
          <Rocket className="w-3.5 h-3.5" /> Hire Me
        </button>
      </div>

      {/* Mobile Toggle */}
      <div className="flex md:hidden items-center gap-3">
        <button
          onClick={() => scrollToSection("contact")}
          className="px-4 py-1.5 rounded-full bg-primary text-on-primary-container font-label-md font-semibold text-[11px] cursor-pointer"
        >
          Hire Me
        </button>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="w-10 h-10 rounded-full border border-glass flex items-center justify-center bg-white/5 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
        </button>
      </div>
    </div>

    {/* Mobile Drawer */}
    {mobileMenuOpen && (
      <div className="md:hidden absolute top-20 left-0 right-0 w-full bg-[#131313]/98 backdrop-blur-2xl border-b border-glass p-6 space-y-4 animate-slideDown shadow-2xl">
        <div className="flex flex-col gap-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-left py-2 font-body-md text-sm transition-all border-b border-white/5 pb-2 cursor-pointer ${
                activeSection === item.id ? "text-primary font-bold pl-1" : "text-on-surface-variant"
              }`}
            >
              {item.label}
            </button>
          ))}

          {/* Resume actions in mobile drawer */}
          <div className="border-b border-white/5 pb-3">
            <p className="text-[10px] font-mono tracking-widest text-outline uppercase mb-2">Resume Actions</p>
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://drive.google.com/file/d/1EaqRIQq-TK_fTN0tqh8jxG2LCDP1b6TE/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-glass bg-white/5 text-xs text-white hover:text-primary hover:border-primary/30 transition-all cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-primary" /> View
              </a>
              <a
                href="https://drive.google.com/uc?export=download&id=1EaqRIQq-TK_fTN0tqh8jxG2LCDP1b6TE"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-glass bg-white/5 text-xs text-white hover:text-primary hover:border-primary/30 transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-primary" /> Download
              </a>
            </div>
          </div>
        </div>
      </div>
    )}
    </header>
  );
}
