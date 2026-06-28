import React, { useState } from "react";
import { Search, Loader2, CheckCircle2, Sparkles, Compass, BarChart } from "lucide-react";

interface MatchFactor {
  category: string;
  score: number;
}

const jobOpenings = [
  { id: "lead-react", title: "Lead React & TS Architect", company: "AeroSpace Digital", required: "React, TypeScript, Tailwind, GraphQL" },
  { id: "ai-solutions", title: "GenAI & LLM Systems Engineer", company: "Cognitive Labs", required: "OpenAI SDK, Prompting, LangChain, Node" },
  { id: "fullstack-express", title: "Senior Full Stack Dev (MERN)", company: "FinTech Cloud", required: "React, Node.js, Express, MongoDB" }
];

export default function JobNestTool() {
  const [selectedJob, setSelectedJob] = useState("lead-react");
  const [profileText, setProfileText] = useState("Hi! I am a React Developer with 3 years of experience. I love TypeScript, crafting custom hooks, and styling with Tailwind CSS. I also have basic familiarity with Node.js APIs.");
  const [loading, setLoading] = useState(false);
  const [matchReport, setMatchReport] = useState<{
    score: number;
    fitType: string;
    details: string;
    metrics: MatchFactor[];
  } | null>(null);

  const handleMatch = () => {
    setLoading(true);
    setMatchReport(null);

    // Simulated high-fidelity algorithmic matching after brief delays
    setTimeout(() => {
      let score = 55;
      let details = "";
      let metrics: MatchFactor[] = [];

      const currentJob = jobOpenings.find(j => j.id === selectedJob);
      const text = profileText.toLowerCase();

      if (selectedJob === "lead-react") {
        const hasReact = text.includes("react");
        const hasTS = text.includes("typescript") || text.includes("ts");
        const hasTailwind = text.includes("tailwind");
        
        score = 40;
        if (hasReact) score += 25;
        if (hasTS) score += 20;
        if (hasTailwind) score += 10;

        details = score >= 80 
          ? "Excellent fit! Your frontend alignment is impeccable. Core requirements for React and TS are strongly accounted for."
          : "Moderate alignment. We recommend highlighting more concrete architectural expertise with TypeScript to strengthen your application.";
        
        metrics = [
          { category: "React & Hooks", score: hasReact ? 95 : 30 },
          { category: "Type Safety", score: hasTS ? 90 : 15 },
          { category: "Tailwind UI", score: hasTailwind ? 95 : 40 },
          { category: "API Ingestion", score: text.includes("api") || text.includes("node") ? 80 : 30 }
        ];
      } else if (selectedJob === "ai-solutions") {
        const hasAI = text.includes("ai") || text.includes("openai") || text.includes("llm");
        const hasLang = text.includes("langchain") || text.includes("agent");
        const hasNode = text.includes("node") || text.includes("backend");

        score = 30;
        if (hasAI) score += 30;
        if (hasLang) score += 25;
        if (hasNode) score += 25;

        details = score >= 75
          ? "Stellar profile! Your exposure to OpenAI and Agent workflows perfectly matches Cognitive Labs' requirements."
          : "Gap Detected: Highlight specific LLM orchestration frameworks, vector DB implementations, and backend routes.";

        metrics = [
          { category: "LLM Orchestration", score: hasAI ? 90 : 20 },
          { category: "Prompt Engineering", score: hasLang ? 85 : 10 },
          { category: "Node Execution", score: hasNode ? 80 : 40 },
          { category: "Vector Databases", score: text.includes("vector") || text.includes("postgres") ? 90 : 25 }
        ];
      } else {
        // Fullstack MERN
        const hasReact = text.includes("react");
        const hasNode = text.includes("node") || text.includes("express");
        const hasMongo = text.includes("mongo") || text.includes("database");

        score = 35;
        if (hasReact) score += 25;
        if (hasNode) score += 25;
        if (hasMongo) score += 25;

        details = score >= 80
          ? "Exceptional candidate. Complete MERN alignment. Perfect profile matching for FinTech Cloud's core database nodes."
          : "Partial alignment. Elaborate further on Express route management and MongoDB aggregate queries.";

        metrics = [
          { category: "Frontend React", score: hasReact ? 95 : 40 },
          { category: "Express Backend", score: hasNode ? 90 : 30 },
          { category: "Database Schema", score: hasMongo ? 85 : 20 },
          { category: "Deployment Nodes", score: text.includes("aws") || text.includes("docker") ? 80 : 20 }
        ];
      }

      setMatchReport({
        score,
        fitType: score >= 80 ? "HIGH MATCH INDEX" : "DEVELOPMENTAL ALIGNMENT",
        details,
        metrics
      });
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="bg-[#1c1b1b] border border-glass rounded-2xl p-6 md:p-8 relative overflow-hidden" id="jobnest-tool">
      {/* Background lights */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#a855f7]/10 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-[#a855f7]/10 flex items-center justify-center">
          <Search className="w-5 h-5 text-[#a855f7]" />
        </div>
        <div>
          <h4 className="font-display-lg text-lg text-white font-bold">JobNest Recruiter Matching engine</h4>
          <p className="text-xs text-outline">Simulate our real-time parsing similarity algorithm</p>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        {/* Select Job Opening */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-outline">1. Select Target Job Role</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {jobOpenings.map((job) => (
              <button
                key={job.id}
                type="button"
                onClick={() => { setSelectedJob(job.id); setMatchReport(null); }}
                className={`p-3 rounded-xl border text-left text-xs transition-all ${
                  selectedJob === job.id
                    ? "bg-[#a855f7]/10 border-[#a855f7] text-white font-semibold"
                    : "bg-[#0e0e0e]/50 border-glass text-outline hover:border-white/20"
                }`}
              >
                <p className="truncate text-white">{job.title}</p>
                <p className="text-[10px] text-outline truncate">{job.company}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Input Profile */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-outline">2. Paste Your Profile / Bio Text</label>
          <textarea
            value={profileText}
            onChange={(e) => setProfileText(e.target.value)}
            rows={3}
            className="w-full bg-[#0e0e0e] border border-glass rounded-xl p-4 text-xs text-white focus:outline-none focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] resize-none transition-all"
            placeholder="Type your current skills and experience highlights here..."
          />
        </div>
      </div>

      {/* Trigger match */}
      {!loading && !matchReport && (
        <button
          onClick={handleMatch}
          className="w-full py-3 bg-[#a855f7] text-white hover:scale-[1.01] active:scale-95 transition-all font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-[#a855f7]/10"
        >
          <Compass className="w-4 h-4" /> Calculate Recruiter Similarity Match
        </button>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-10 bg-[#0e0e0e]/40 rounded-xl border border-glass">
          <Loader2 className="w-8 h-8 text-[#a855f7] animate-spin mb-3" />
          <p className="text-sm text-white font-medium">Running vector similarity calculations...</p>
          <p className="text-xs text-outline mt-1 animate-pulse">Scanning terms against recruitment requirements...</p>
        </div>
      )}

      {/* Match Report Results */}
      {matchReport && !loading && (
        <div className="bg-[#0e0e0e]/50 border border-glass rounded-xl p-5 space-y-5 animate-fadeIn">
          
          {/* Top row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-glass">
            <div className="flex items-center gap-3">
              {/* Circular matching indicator */}
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="absolute w-full h-full -rotate-90">
                  <circle cx="32" cy="32" r="28" className="stroke-white/5 fill-none" strokeWidth="4" />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    className="stroke-[#a855f7] fill-none transition-all duration-1000"
                    strokeWidth="4"
                    strokeDasharray={175}
                    strokeDashoffset={175 - (175 * matchReport.score) / 100}
                  />
                </svg>
                <span className="text-sm font-mono font-bold text-white">{matchReport.score}%</span>
              </div>
              <div className="text-left">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                  matchReport.score >= 80 ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-purple-500/10 text-[#a855f7] border border-[#a855f7]/20"
                }`}>
                  {matchReport.fitType}
                </span>
                <p className="text-xs text-outline mt-1">Algorithmic alignment vector index</p>
              </div>
            </div>
            <button
              onClick={() => setMatchReport(null)}
              className="text-xs font-semibold text-outline hover:text-white transition-colors"
            >
              Recalculate
            </button>
          </div>

          {/* Details & chart breakdown */}
          <div className="space-y-4">
            <div>
              <p className="text-[10px] uppercase text-outline tracking-widest font-semibold mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Core Feedback
              </p>
              <p className="text-xs text-on-surface-variant leading-relaxed bg-[#1c1b1b]/50 p-3 rounded-lg border border-glass">
                {matchReport.details}
              </p>
            </div>

            {/* Simulated bar chart representation */}
            <div className="space-y-2.5">
              <p className="text-[10px] uppercase text-outline tracking-widest font-semibold mb-1 flex items-center gap-1.5">
                <BarChart className="w-3.5 h-3.5" /> Dimensional Matching Weights
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchReport.metrics.map((m, idx) => (
                  <div key={idx} className="bg-[#1c1b1b]/50 p-2.5 rounded-lg border border-glass space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-outline">
                      <span className="truncate">{m.category}</span>
                      <span>{m.score}/100</span>
                    </div>
                    <div className="h-1 bg-[#131313] rounded-full overflow-hidden">
                      <div className="h-full bg-[#a855f7] rounded-full" style={{ width: `${m.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
