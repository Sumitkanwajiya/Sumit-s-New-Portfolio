import React, { useState } from "react";
import { User, ShieldCheck, ChevronDown, ChevronUp, Briefcase, Calendar, Star, Trophy, GitCommit, GraduationCap, School, BookOpen } from "lucide-react";
import { ExperienceItem } from "../types";

const experienceData: ExperienceItem[] = [
  {
    id: "cybernexus",
    MonthRange: "June-August 2023",
    role: "Web Development Intern",
    company: "CodSoft and ProdigyInfotech",
    tech: ["React", "Node.js", "AWS", "MongoDB", "Express", "TypeScript"],
    achievements: [
      "Developed a full-stack web application for real-time data visualization and analytics, integrating AWS Lambda functions for serverless processing.",
      "Implemented secure authentication and authorization using JWT and OAuth 2.0, ensuring data privacy and compliance with industry standards.",
      "Optimized database queries and API endpoints, reducing response times by 30% and improving overall application performance."
    ],
    icon: "briefcase"
  },
  {
    id: "neuralflow",
    MonthRange: "March-June 2026",
    role: "Content Creation & AI Systems Intern",
    company: "Learnwise Pvt Ltd. ",
    tech: ["PowerPoint, Canva", "Python", "OpenAI API", "D3.js", "WebSockets"],
    achievements: [
      "help in content creation and design for AI systems, including interactive presentations and visualizations.",
      "Developed a real-time data visualization dashboard using D3.js and WebSockets, enabling dynamic updates and interactive user experiences.",
      "Collaborated with cross-functional teams to integrate AI models into educational platforms, enhancing learning outcomes and user engagement."
    ],
    icon: "award"
  },
  {
    id: "pixelcraft",
    MonthRange: "September 2025 - July 2025",
    role: "Full Stack Web Developer InHouse BootCamp",
    company: "Xplore Technologies Pvt Ltd.",
    tech: ["MongoDB", "Express", "Node.js", "EJS", "JavaScript", "CSS3", "HTML5", "Bootstrap", "Git", "GitHub"],
    achievements: [
      "Developed and deployed multiple full-stack web applications using the MERN stack, focusing on responsive design and user experience.",
      "Implemented RESTful APIs and integrated third-party services, enhancing application functionality and performance.",
      "Collaborated with a team of developers using Agile methodologies, participating in code reviews and contributing to continuous integration and deployment processes."
    ],
    icon: "code"
  }
];

const educationData: ExperienceItem[] = [
  {
    id: "bachelor",
    yearRange: "2022 - 2026",
    role: "Bachelor of Technology in CS & Engineering",
    company: "Maharishi Markandeshwar University, Mullana",
    tech: ["AI & Machine Learning", "Distributed Systems", "Cloud Architectures", "Algorithms","Full Stack Development"],
    achievements: [
      "Graduated with First Class Honors (GPA: 8.0/10.0), top 3% of the computer science department.",
      "Capstone Project: Designed a decentralized multi-agent simulation for urban drone route planning and scheduling.",
      "led Cricket Club and organized inter-college hackathons, fostering a collaborative tech community on campus."
    ],
    icon: "graduation"
  },
  {
    id: "class12",
    yearRange: "2020 - 2022",
    role: "Higher Secondary School (Class 12 / Intermediate)",
    company: "Modern Public Higher Secondary School,Nepalgunj, Nepal",
    tech: ["Physics", "Chemistry", "Mathematics", "Computer Science"],
    achievements: [
      "Secured 82% overall average in National Board Examination.",
      "Awarded gold medal in State-level Computer Application Olympiad and cricket tournament.",
      "Developed a custom school registration and library portal using Python & SQL as part of the curriculum."
    ],
    icon: "school"
  },
  {
    id: "class10",
    yearRange: "2018 - 2020",
    role: "Secondary School Education (Class 10)",
    company: "Holyland Higher Secondary School,Nepalgunj, Nepal",
    tech: ["Mathematics", "Computer Studies", "Science", "English"],
    achievements: [
      "Achieved a perfect 10.0/10.0 CGPA.",
      "Awarded academic excellence scholarship for consecutive semesters.",
      "Built a web-based digital calculator and mini weather dashboard, triggering an early passion for web engineering."
    ],
    icon: "book"
  }
];

export default function AboutExperience() {
  const [activeTab, setActiveTab] = useState<"experience" | "education">("experience");
  const [expandedId, setExpandedId] = useState<string | null>("cybernexus");

  const toggleAchievements = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const stats = [
    { label: "Completed Projects", value: "10+", icon: Star, color: "text-amber-400" },
    { label: "Certifications", value: "10+", icon: Trophy, color: "text-purple-400" },
    { label: "GitHub Commits", value: "1k+", icon: GitCommit, color: "text-fuchsia-400" },
    { label: "Years Experience", value: "1+", icon: User, color: "text-emerald-400" }
  ];

  return (
    <section id="about" className="py-24 bg-[#0e0e0e] relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-secondary-fixed-dim/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="px-margin-mobile md:px-gutter max-w-container-max mx-auto w-full">
        {/* About Module (Screen 4 Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          
          {/* Portrait Col */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <div className="relative group">
              {/* Spinning background halo */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-primary to-secondary-fixed-dim opacity-40 blur-[10px] group-hover:opacity-60 transition duration-500" />
              
              <div className="relative w-full max-w-[320px] aspect-square rounded-2xl overflow-hidden border border-glass bg-[#1c1b1b]">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
                  alt="Architect Studio Portrait"
                  className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 transition-all duration-700 hover:scale-102"
                />
              </div>

              {/* Status Indicator overlay */}
              <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md border border-glass px-3.5 py-1.5 rounded-full flex items-center gap-2 shadow-xl">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-fixed-dim opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary-fixed-dim"></span>
                </span>
                <span className="text-[10px] uppercase tracking-wider text-white font-mono font-bold">
                  Available for Projects
                </span>
              </div>
            </div>
          </div>

          {/* Description Col */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-[10px] text-primary border border-primary/20 font-bold tracking-widest uppercase font-mono">
                Architect
              </span>
              <h2 className="font-display-lg text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
                Full Stack & AI Systems Engineer
              </h2>
            </div>

            <p className="text-sm text-on-surface-variant leading-relaxed">
              I specialize in bridging high-performance application development with visionary AI architecture. Operating on the cutting-edge of the MERN stack and secure cloud infrastructure, I build responsive, enterprise-grade interfaces that integrate seamlessly with custom machine learning systems.
            </p>

            <p className="text-sm text-outline leading-relaxed">
              Driven by architectural precision and a clean aesthetic, my design philosophy prioritizes modular codebases, optimal performance metrics, and zero-compromise UX. Whether designing conversational virtual interfaces or microservices, I assemble scalable environments that perform flawlessly.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-[#131313] border border-glass rounded-xl p-4 flex flex-col items-center text-center hover:bg-white/5 transition-all duration-300">
                  <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center mb-2.5">
                    <stat.icon className={`w-4.5 h-4.5 ${stat.color}`} />
                  </div>
                  <span className="font-display-lg text-lg text-white font-bold">{stat.value}</span>
                  <span className="text-[10px] text-outline mt-0.5">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Experience Timeline (Screen 1 Layout) */}
        <div id="experience" className="border-t border-glass pt-24">
          <div className="max-w-3xl mx-auto space-y-12">
            <div className="text-center space-y-2 mb-12">
              <span className="px-3 py-1 rounded-full bg-secondary-fixed-dim/10 text-[10px] text-secondary-fixed-dim border border-secondary-fixed-dim/20 font-bold tracking-widest uppercase font-mono">
                Career Nodes
              </span>
              <h3 className="font-display-lg text-2xl md:text-3xl font-bold text-white tracking-tight">
                The Professional Journey
              </h3>
              <p className="text-xs text-outline">An evolutionary timeline of challenges met and resolved</p>
            </div>

            {/* Interactive Toggle Tabs */}
            <div className="flex justify-center mb-12">
              <div className="bg-[#131313] p-1.5 border border-glass rounded-2xl inline-flex gap-2 shadow-inner">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("experience");
                    setExpandedId("cybernexus");
                  }}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase font-mono transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === "experience"
                      ? "bg-primary text-on-primary-container shadow-lg shadow-primary/15"
                      : "text-outline hover:text-white"
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" /> Experience
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("education");
                    setExpandedId("bachelor");
                  }}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase font-mono transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === "education"
                      ? "bg-primary text-on-primary-container shadow-lg shadow-primary/15"
                      : "text-outline hover:text-white"
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" /> Education
                </button>
              </div>
            </div>

            {/* Timeline Tree */}
            <div className="space-y-6 relative before:absolute before:top-4 before:bottom-4 before:left-4 md:before:left-6 before:w-[1px] before:bg-glass animate-fadeIn">
              {(activeTab === "experience" ? experienceData : educationData).map((item) => {
                const isExpanded = expandedId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`relative pl-12 md:pl-16 group transition-all duration-300`}
                  >
                    {/* Node Dot Icon */}
                    <div className={`absolute top-0 left-0 w-8 h-8 md:w-12 md:h-12 rounded-full border flex items-center justify-center bg-[#131313] transition-all z-10 ${
                      isExpanded ? "border-primary text-primary shadow-lg shadow-primary/15" : "border-glass text-outline group-hover:border-white/25"
                    }`}>
                      {item.icon === "briefcase" && <Briefcase className="w-4 h-4" />}
                      {item.icon === "award" && <Trophy className="w-4 h-4" />}
                      {item.icon === "code" && <Star className="w-4 h-4" />}
                      {item.icon === "graduation" && <GraduationCap className="w-4 h-4" />}
                      {item.icon === "school" && <School className="w-4 h-4" />}
                      {item.icon === "book" && <BookOpen className="w-4 h-4" />}
                    </div>

                    <div className="bg-[#131313] border border-glass rounded-xl p-5 md:p-6 transition-all duration-300 hover:border-white/10 shadow-xl">
                      {/* Header row */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 mb-3">
                        <div>
                          <h4 className="font-display-lg text-sm text-white font-bold">{item.role}</h4>
                          <p className="text-xs text-outline">{item.company}</p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-[#1c1b1b] border border-glass text-[10px] font-mono text-secondary-fixed-dim font-bold w-fit">
                          {item.yearRange || item.MonthRange}
                        </span>
                      </div>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {item.tech.map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded text-[9px] font-mono font-medium bg-[#1c1b1b] border border-glass text-white/75"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Expandable trigger */}
                      <button
                        onClick={() => toggleAchievements(item.id)}
                        className="flex items-center gap-1.5 text-xs text-secondary-fixed-dim hover:text-white font-medium transition-colors cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            Collapse Logs <ChevronUp className="w-3.5 h-3.5" />
                          </>
                        ) : (
                          <>
                            View Achievements <ChevronDown className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>

                      {/* Expandable achievements list */}
                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-glass space-y-3 animate-slideDown">
                          {item.achievements.map((ach, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 text-xs text-on-surface-variant leading-relaxed">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                              <p>{ach}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
