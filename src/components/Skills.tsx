import React from "react";
import { Sparkles, Code, Server, Wrench, ShieldCheck, Cpu, Cloud } from "lucide-react";
import { SkillCategory } from "../types";

const categories: SkillCategory[] = [
  {
    title: "Frontend Engineering",
    icon: "code",
    skills: [
      { name: "React (Vite, Next.js),Angular", percentage: 95 },
      { name: "JavaScript", percentage: 90 },
      { name: "Tailwind CSS", percentage: 95 },
      { name: "Framer Motion", percentage: 85 }
    ]
  },
  {
    title: "Backend & Systems",
    icon: "server",
    skills: [
      { name: "Node.js & Express", percentage: 92 },
      { name: "MongoDB & PostgreSQL", percentage: 88 },
      { name: "RESTful APIs & GraphQL", percentage: 90 },
      { name: "NestJS", percentage: 80 }
    ]
  },
  {
    title: "AI Integration",
    icon: "cpu",
    skills: [
      { name: "Gemini / OpenAI SDKs", percentage: 95 },
      { name: "Vector Databases (Pinecone)", percentage: 85 },
      { name: "LangChain Agents", percentage: 88 },
      { name: "RAG Architectures", percentage: 90 }
    ]
  },
  {
    title: "Cloud & DevOps",
    icon: "cloud",
    skills: [
      { name: "Docker Containers", percentage: 90 },
      { name: "AWS & Google Cloud", percentage: 85 },
      { name: "CI/CD Pipelines", percentage: 88 },
      { name: "Linux & Shell Scripting", percentage: 80 }
    ]
  }
];

const workflowTools = [
  "Git & GitHub", "Docker Containers", "AWS Deployments", "Figma Design", "CI/CD Pipelines", "Vercel / Netlify", "JSON & XML Schema", "Postman / Thunder Client"
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-secondary-fixed-dim/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="px-margin-mobile md:px-gutter max-w-container-max mx-auto w-full">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <span className="px-3 py-1 rounded-full bg-[#1c1b1b] border border-glass text-[10px] text-primary font-bold tracking-widest uppercase font-mono">
            Capabilities
          </span>
          <h2 className="font-display-lg text-3xl md:text-4xl font-bold text-white tracking-tight">
            Mastering the Digital Craft
          </h2>
          <div className="flex items-center justify-center gap-2 text-xs text-secondary-fixed-dim font-mono font-medium">
            <Cpu className="w-4 h-4 animate-pulse text-secondary-fixed-dim" />
            <span>Current Focus: GenAI Agents & Serverless Architectures</span>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-12">
          
          {/* Main categories (Col span 8) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                className="bg-[#131313] border border-glass rounded-2xl p-6 flex flex-col justify-between hover:border-white/10 transition-all duration-300 relative overflow-hidden group shadow-lg"
              >
                {/* Background light */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.01] rounded-full blur-2xl group-hover:bg-white/[0.02] transition-all" />
                
                <div>
                  {/* Category Title */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-9 h-9 rounded-lg bg-[#1c1b1b] border border-glass flex items-center justify-center text-primary">
                      {cat.icon === "code" && <Code className="w-4.5 h-4.5" />}
                      {cat.icon === "server" && <Server className="w-4.5 h-4.5" />}
                      {cat.icon === "cpu" && <Cpu className="w-4.5 h-4.5" />}
                      {cat.icon === "cloud" && <Cloud className="w-4.5 h-4.5" />}
                    </div>
                    <h3 className="font-display-lg text-sm text-white font-bold">{cat.title}</h3>
                  </div>

                  {/* Skills Progress bars */}
                  <div className="space-y-4">
                    {cat.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-white/80 font-medium">{skill.name}</span>
                          <span className="font-mono text-outline">{skill.percentage}%</span>
                        </div>
                        {/* Progress Bar Track */}
                        <div className="h-1.5 bg-[#1c1b1b] rounded-full overflow-hidden border border-glass relative">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-secondary-fixed-dim rounded-full transition-all duration-1000 ease-out relative"
                            style={{ width: `${skill.percentage}%` }}
                          >
                            <div className="absolute top-0 right-0 bottom-0 w-1 bg-white/40 blur-[1px]" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            
          </div>

          {/* Sidebar bento (Col span 4) */}
          <div className="lg:col-span-4 bg-[#131313] border border-glass rounded-2xl p-6 flex flex-col justify-between hover:border-white/10 transition-all duration-300 relative overflow-hidden shadow-lg">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#1c1b1b] border border-glass flex items-center justify-center text-primary">
                  <Wrench className="w-4.5 h-4.5" />
                </div>
                <h3 className="font-display-lg text-sm text-white font-bold">Workflow Stack</h3>
              </div>

              <p className="text-xs text-on-surface-variant leading-relaxed">
                Modern tools, services, and collaborative protocols I employ to ensure production projects remain maintainable, deployable, and secure.
              </p>

              {/* Chips Cloud */}
              <div className="flex flex-wrap gap-2 pt-2">
                {workflowTools.map((tool, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-full bg-[#1c1b1b] border border-glass hover:border-primary/40 hover:text-primary transition-all duration-300 text-[10px] font-mono font-medium text-white/85"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 bg-primary/5 border border-primary/10 rounded-xl mt-6 flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p className="text-[10px] text-outline leading-relaxed">
                All software builds comply with strict TypeScript guidelines, modern ES standards, and secure API protocols.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
