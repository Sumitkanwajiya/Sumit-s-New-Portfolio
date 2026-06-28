import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutExperience from "./components/AboutExperience";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AiChatAssistant from "./components/AiChatAssistant";

export default function App() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white font-sans antialiased overflow-x-hidden selection:bg-primary/30 selection:text-white">
      {/* Dynamic Background Noise/Mesh Overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0" />
      <div className="fixed inset-0 bg-radial-vibe pointer-events-none z-0" />

      {/* Sticky Header Navigation */}
      <Header />

      {/* Main Structural Flow */}
      <main className="relative z-10">
        {/* Home Hero Panel */}
        <Hero />

        {/* Biographical & Timeline Logs */}
        <AboutExperience />

        {/* Tech Bento Grid Capabilities */}
        <Skills />

        {/* Professional Credentials & Certifications */}
        <Certifications />

        {/* Dynamic Project Case Studies */}
        <Projects />

        {/* Form Consultation Gate */}
        <Contact />
      </main>

      {/* Professional Footer */}
      <Footer />

      {/* Floating Virtual AI clone Representative */}
      <AiChatAssistant />
    </div>
  );
}
