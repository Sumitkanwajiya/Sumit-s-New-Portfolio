import React, { useState } from "react";
import { Sparkles, Code, ExternalLink, Activity, ArrowRight, Shield, Database, Cpu, Layers } from "lucide-react";
import { Project } from "../types";
import HungryOrWotTool from "./HungryOrWotTool";
import AiPortfolioAnalyzer from "./AiPortfolioAnalyzer";
import JobNestTool from "./JobNestTool";

const projectsData: Project[] = [
  {
    id: "Project Management System(MERN Stack)",
    title: "Project Management System",
    description: "Developed a full-stack project management application using the MERN stack, enabling teams to manage projects, assign tasks, track progress, and collaborate efficiently through a secure, role-based platform.",
    longDescription: "Designed and developed a full-stack Project Management System using MongoDB, Express.js, React.js, and Node.js to streamline project planning and team collaboration. The application includes JWT-based authentication, role-based access control, project and task management, task assignment, progress tracking, deadline management, and real-time status updates. Built responsive dashboards with interactive charts and analytics to provide insights into project performance and productivity. Developed secure REST APIs for efficient communication between the frontend and backend while ensuring scalability, performance, and a seamless user experience.",
    image: "https://i.pinimg.com/1200x/a6/28/1c/a6281cfde68c551dcd0ee8384b063a23.jpg",
    tech: ["React", "Node.js", "Express", "Tailwind","MongoDB","JWT Authentication","Role-based Access Control","RESTful APIs","Responsive Design"],
   metrics: [
  { label: "Projects Managed", value: "50+" },
  { label: "Tasks Completed", value: "1,200+" },
  { label: "Team Productivity", value: "95%" }
],
    githubUrl: "https://github.com/Sumitkanwajiya/Project-Management-System",
    liveUrl: "https://project-management-system-rho-six.vercel.app/",
    featured: true
  },
  {
    id: "portfolio-analyzer",
    title: "AI Portfolio Analyzer",
    description: "LLM-driven developer auditing system that critiques portfolio projects and maps actionable optimization paths.",
    longDescription: "A fully integrated server-side auditing machine that digests developer skills, code snippets, and background summaries to formulate robust gap analyses. It matches engineering profiles against modern cloud-native, container, and AI pipeline expectations to generate custom blueprint ideas.",
    image: "https://i.pinimg.com/736x/7c/52/9a/7c529aaeb26d8ff60ede209ab2f53321.jpg",
    tech: ["TypeScript", "Express", "Vite", "Gemini-3.5-Flash", "Markdown Parsing"],
    metrics: [
      { label: "Critique Compilation Speed", value: "1.4s" },
      { label: "Gap Coverage Assessment", value: "98%" },
      { label: "Actionable Projects Created", value: "12k+" }
    ],
    githubUrl: "https://github.com/Sumitkanwajiya/AI-based-Github-Analyzer",
    liveUrl: "https://analyzer.architect.ai",
    featured: true
  },
  {
    id: "MERN-Stack Food Service- InstagramReels App",
    title: "MERN-Stack Food Service- InstagramReels App",
    description: "A full-stack food service application built with the MERN stack, featuring Instagram Reels-style video browsing, user authentication, and interactive features for discovering and sharing culinary content.",
    longDescription: "Developed a full-stack food service application using the MERN stack (MongoDB, Express.js, React.js, Node.js) that allows users to browse and share culinary content in an Instagram Reels-style format. Implemented user authentication with JWT tokens, enabling secure login and registration. Integrated video streaming capabilities for users to upload and view short food-related videos. Built interactive features such as likes, comments, and sharing options to enhance user engagement. Designed a responsive UI with Tailwind CSS for seamless navigation across devices. Developed RESTful APIs for efficient data handling and implemented real-time updates for user interactions.",
    image: "https://i.pinimg.com/1200x/7f/ca/52/7fca52a9941e0115dbe4e285a664d23b.jpg",
    tech: ["NestJS", "React", "PostgreSQL", "Tailwind CSS", "Semantic Sorting"],
metrics: [
  { label: "Food Reels Shared", value: "500+" },
  { label: "Restaurant Partners", value: "100+" },
  { label: "User Engagement Rate", value: "92%" }
],
    
    githubUrl: "https://github.com/Sumitkanwajiya/MERN-FoodService-InstagramREELS-App",
    liveUrl: "https://jobnest.architect.ai",
    featured: true
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalTab, setModalTab] = useState<"brief" | "sandbox">("brief");

  const openModal = (proj: Project) => {
    setSelectedProject(proj);
    setModalTab("brief");
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="py-24 bg-[#0e0e0e] relative overflow-hidden">
      {/* Dynamic Background Accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-fixed-dim/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="px-margin-mobile md:px-gutter max-w-container-max mx-auto w-full">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <span className="px-3 py-1 rounded-full bg-[#1c1b1b] border border-glass text-[10px] text-primary font-bold tracking-widest uppercase font-mono">
            Case Studies
          </span>
          <h2 className="font-display-lg text-3xl md:text-4xl font-bold text-white tracking-tight">
            Featured Explorations
          </h2>
          <p className="text-xs text-outline">Pioneering solutions engineered with microservice and cognitive nodes</p>
        </div>

        {/* Grid of Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((proj) => (
            <div
              key={proj.id}
              className="bg-[#131313] border border-glass rounded-2xl overflow-hidden hover:border-white/15 transition-all duration-300 flex flex-col justify-between group shadow-xl relative"
            >
              {/* Outer top highlight bar */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div>
                {/* Image panel */}
                <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover grayscale brightness-[0.85] group-hover:grayscale-0 group-hover:scale-103 transition-all duration-700"
                  />
                  {/* Subtle glass overlay inside image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent" />
                </div>

                {/* Info Container */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="font-display-lg text-sm text-white font-bold group-hover:text-primary transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-outline line-clamp-2 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.tech.slice(0, 4).map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[9px] font-mono font-medium bg-[#1c1b1b] border border-glass text-white/70"
                      >
                        {t}
                      </span>
                    ))}
                    {proj.tech.length > 4 && (
                      <span className="text-[9px] font-mono font-semibold text-secondary-fixed-dim flex items-center">
                        +{proj.tech.length - 4} More
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Action */}
              <div className="px-6 pb-6 pt-2">
                <button
                  onClick={() => openModal(proj)}
                  className="w-full py-2.5 rounded-xl bg-white/5 border border-glass hover:bg-white/10 text-white font-semibold text-xs tracking-wide hover:scale-[1.01] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Explore Details <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Interactive Exploration Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fadeIn font-body-md">
          <div className="bg-[#131313] border border-glass rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="bg-[#1c1b1b] border-b border-glass p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  {selectedProject.id === "hungryorwot" && <Layers className="w-5 h-5" />}
                  {selectedProject.id === "portfolio-analyzer" && <Cpu className="w-5 h-5" />}
                  {selectedProject.id === "jobnest" && <Database className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-display-lg text-base text-white font-bold leading-tight">
                    {selectedProject.title} Exploration
                  </h3>
                  <p className="text-[10px] text-outline">Detailed case file & functional testing sandbox</p>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-glass text-outline hover:text-white transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Navigation Tabs */}
            <div className="bg-[#0e0e0e] border-b border-glass px-6 py-2.5 flex items-center gap-6">
              <button
                onClick={() => setModalTab("brief")}
                className={`text-xs font-semibold py-1.5 transition-colors relative cursor-pointer ${
                  modalTab === "brief" ? "text-primary" : "text-outline hover:text-white"
                }`}
              >
                Case Study Brief
                {modalTab === "brief" && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full" />
                )}
              </button>

              <button
                onClick={() => setModalTab("sandbox")}
                className={`text-xs font-semibold py-1.5 transition-colors relative flex items-center gap-1 cursor-pointer ${
                  modalTab === "sandbox" ? "text-secondary-fixed-dim" : "text-outline hover:text-white"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" /> Interactive Sandbox (Functional)
                {modalTab === "sandbox" && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-secondary-fixed-dim rounded-full" />
                )}
              </button>
            </div>

            {/* Modal Content container */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar bg-[#131313]">
              {modalTab === "brief" ? (
                <div className="space-y-6">
                  {/* Summary paragraph */}
                  <div className="space-y-2">
                    <h4 className="text-white font-bold uppercase tracking-wider text-[10px] text-outline">Abstract Overview</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  {/* Telemetry/KPI Metrics block */}
                  <div className="space-y-3">
                    <h4 className="text-white font-bold uppercase tracking-wider text-[10px] text-outline">Telemetry KPI Metrics</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {selectedProject.metrics.map((m, idx) => (
                        <div key={idx} className="bg-[#1c1b1b]/50 border border-glass rounded-xl p-4 flex flex-col relative overflow-hidden group">
                          {/* Inner glow */}
                          <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-full blur-xl" />
                          <span className="font-display-lg text-lg text-white font-bold">{m.value}</span>
                          <span className="text-[10px] text-outline mt-1 leading-snug">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Breakdown block */}
                  <div className="space-y-3">
                    <h4 className="text-white font-bold uppercase tracking-wider text-[10px] text-outline">System Configuration</h4>
                    <div className="bg-[#1c1b1b]/30 p-4 rounded-xl border border-glass space-y-2">
                      <div className="flex justify-between items-center text-xs border-b border-glass pb-2">
                        <span className="text-outline">Runtime Engine</span>
                        <span className="text-white font-mono">React v19 + Node/Express (ESM)</span>
                      </div>
                      <div className="flex justify-between items-center text-xs border-b border-glass pb-2">
                        <span className="text-outline">Database Integration</span>
                        <span className="text-white font-mono">NoSQL Document Nodes</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-outline">AI Core Model</span>
                        <span className="text-white font-mono">Gemini 3.5 Flash Model Config</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 animate-fadeIn">
                  {selectedProject.id === "hungryorwot" && <HungryOrWotTool />}
                  {selectedProject.id === "portfolio-analyzer" && <AiPortfolioAnalyzer />}
                  {selectedProject.id === "jobnest" && <JobNestTool />}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="bg-[#1c1b1b] border-t border-glass p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-[10px] text-outline">System Namespace: client.projects.{selectedProject.id}</span>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="flex-1 sm:flex-none px-4 py-2 bg-white/5 hover:bg-white/10 border border-glass rounded-lg text-white font-semibold text-xs text-center flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Code className="w-3.5 h-3.5" /> Repository
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="flex-1 sm:flex-none px-4 py-2 bg-primary text-on-primary-container rounded-lg font-semibold text-xs text-center flex items-center justify-center gap-1.5 hover:brightness-110 active:scale-95 transition-all"
                  >
                    Launch Live Build <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
