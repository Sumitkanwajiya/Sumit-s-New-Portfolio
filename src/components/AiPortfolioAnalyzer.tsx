import React, { useState } from "react";
import { ShieldCheck, Loader2, Sparkles, AlertCircle, FileText, Send, RefreshCw, FolderOpen } from "lucide-react";
import GoogleDriveImporter from "./GoogleDriveImporter";
import { API_BASE_URL } from "../config";

export default function AiPortfolioAnalyzer() {
  const [formData, setFormData] = useState({
    name: "",
    role: "Full Stack Developer",
    skills: "React, Node.js, Express, MongoDB, JavaScript",
    bio: "",
    experience: ""
  });
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState("");
  const [error, setError] = useState("");
  const [showDriveImporter, setShowDriveImporter] = useState(false);

  const handleImportDriveData = (content: string, filename: string) => {
    if (content.length > 500) {
      setFormData(prev => ({
        ...prev,
        experience: content
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        bio: content
      }));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError("Please provide your name to personalize the analysis report.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Analysis failed. Please check your GEMINI_API_KEY environment variable.");
      }

      const data = await response.json();
      setAnalysis(data.analysis);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred while generating your portfolio critique.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#1c1b1b] border border-glass rounded-2xl p-6 md:p-8 relative overflow-hidden" id="portfolio-analyzer-tool">
      {/* Glow backgrounds */}
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/10 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-glass">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h4 className="font-display-lg text-lg text-white font-bold">AI Portfolio Analyzer System</h4>
            <p className="text-xs text-outline">Test our deep neural critique engine</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowDriveImporter(!showDriveImporter)}
          className="px-4 py-2 bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer self-start sm:self-auto"
        >
          <FolderOpen className="w-4 h-4" /> 
          {showDriveImporter ? "Hide Google Drive" : "Import from Google Drive"}
        </button>
      </div>

      <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
        Input your developer specifications. Our Gemini-driven engineering model will generate a high-fidelity architectural gap analysis and design a custom, spectacular project blueprint to elevate your profile.
      </p>

      {showDriveImporter && (
        <div className="mb-6 animate-fadeIn">
          <GoogleDriveImporter onImport={handleImportDriveData} />
        </div>
      )}

      {!analysis && !loading ? (
        <form onSubmit={handleAnalyze} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-outline">Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full h-11 bg-[#0e0e0e] border border-glass rounded-lg px-4 text-xs text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-outline">Target Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full h-11 bg-[#0e0e0e] border border-glass rounded-lg px-4 text-xs text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              >
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="Frontend Engineer">Frontend Engineer</option>
                <option value="Backend & API Engineer">Backend & API Engineer</option>
                <option value="AI / ML Engineer">AI / ML Engineer</option>
                <option value="Cloud Architect">Cloud Architect</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-outline">Core Skills</label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="React, Express, AWS, TypeScript..."
              className="w-full h-11 bg-[#0e0e0e] border border-glass rounded-lg px-4 text-xs text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-outline">Professional Bio / Core Focus</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="What are you currently passionate about or building?"
              rows={3}
              className="w-full bg-[#0e0e0e] border border-glass rounded-lg p-4 text-xs text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none transition-all"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-outline">Experience / Main Projects (Optional)</label>
            <textarea
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              placeholder="List some of your projects or employment highlights..."
              rows={2}
              className="w-full bg-[#0e0e0e] border border-glass rounded-lg p-4 text-xs text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none transition-all"
            />
          </div>

          {error && (
            <div className="p-3.5 rounded-lg bg-red-950/20 border border-red-500/30 flex items-center gap-2.5">
              <AlertCircle className="w-4.5 h-4.5 text-red-400 shrink-0" />
              <p className="text-xs text-red-300">{error}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-6 bg-primary text-on-primary-container hover:scale-[1.01] transition-all duration-300 font-semibold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/10"
          >
            <Sparkles className="w-4 h-4" /> Run Professional Portfolio Audit
          </button>
        </form>
      ) : null}

      {/* Loading Overlay */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-16 bg-[#0e0e0e]/30 rounded-xl border border-glass">
          <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
          <p className="text-sm text-white font-medium">Booting AI Analysis Framework...</p>
          <p className="text-xs text-outline mt-1 animate-pulse">Mapping skills matrix, parsing profiles, compiling project suggestions...</p>
        </div>
      )}

      {/* Analysis Result Display */}
      {analysis && !loading && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-primary/10 text-[10px] text-primary border border-primary/20 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" /> AUDIT COMPLETED
            </span>
            <button
              onClick={() => setAnalysis("")}
              className="flex items-center gap-1 text-xs text-outline hover:text-white transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Run Another Audit
            </button>
          </div>

          {/* Styled Report Output */}
          <div className="bg-[#0e0e0e]/50 border border-glass rounded-xl p-5 md:p-6 max-h-[480px] overflow-y-auto space-y-4 custom-scrollbar text-xs leading-relaxed text-on-surface-variant">
            {analysis.split("\n").map((line, idx) => {
              if (line.startsWith("### ")) {
                return (
                  <h5 key={idx} className="font-display-lg text-sm text-white font-bold tracking-tight mt-4 first:mt-0 mb-2 pb-1 border-b border-glass flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" /> {line.replace("### ", "")}
                  </h5>
                );
              }
              if (line.startsWith("1. ") || line.startsWith("2. ") || line.startsWith("3. ") || line.startsWith("4. ") || line.startsWith("5. ")) {
                return <p key={idx} className="font-semibold text-white mt-3">{line}</p>;
              }
              if (line.startsWith("- ")) {
                return (
                  <div key={idx} className="flex items-start gap-2 pl-2">
                    <span className="text-primary mt-1 shrink-0">•</span>
                    <span>{line.replace("- ", "")}</span>
                  </div>
                );
              }
              return <p key={idx}>{line}</p>;
            })}
          </div>

          <div className="p-4 bg-primary/5 border border-primary/10 rounded-xl flex items-start gap-3">
            <FileText className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <p className="text-[11px] text-outline leading-relaxed">
              This report is powered by <span className="text-white font-medium">Gemini 3.5 Flash</span>. It analyzes engineering skills against modern container, microservice, and AI system design requirements.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
