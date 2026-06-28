import React, { useState } from "react";
import { Sparkles, Brain, Clock, HelpCircle, AlertCircle, Loader2 } from "lucide-react";
import { API_BASE_URL } from "../config";

interface DishRecommendation {
  dishName: string;
  description: string;
  nutritionBenefits: string;
  cookingTime: string;
  complexity: string;
}

const moods = [
  { id: "exhausted", label: "Exhausted 🔋", color: "from-amber-500 to-red-600", description: "Need severe physical and cognitive restoration." },
  { id: "laser-focused", label: "Laser-Focused 🎯", color: "from-fuchsia-400 to-purple-600", description: "Sustaining high-intensity synaptic firing." },
  { id: "creative", label: "Creative 🎨", color: "from-purple-500 to-pink-500", description: "Exploring divergent thought pathways." },
  { id: "anxious", label: "Anxious 🌀", color: "from-teal-400 to-indigo-500", description: "Seeking nervous system stabilization." },
  { id: "melancholic", label: "Melancholic 🌧️", color: "from-slate-400 to-indigo-950", description: "Desiring safe emotional grounding." },
  { id: "ecstatic", label: "Ecstatic ⚡", color: "from-yellow-400 to-orange-500", description: "Converting surplus energy into action." },
];

export default function HungryOrWotTool() {
  const [selectedMood, setSelectedMood] = useState("");
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<DishRecommendation | null>(null);
  const [error, setError] = useState("");

  const handleRecommend = async (mood: string) => {
    setSelectedMood(mood);
    setLoading(true);
    setError("");
    setRecommendation(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/mood-recommend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state: mood }),
      });

      if (!response.ok) {
        throw new Error("The culinary AI server had a brief hiccup. Please try again.");
      }

      const data = await response.json();
      setRecommendation(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred while calling the Gemini API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#1c1b1b] border border-glass rounded-2xl p-6 md:p-8 relative overflow-hidden" id="hungry-or-wot-tool">
      {/* Visual background lights */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-secondary-fixed-dim/10 rounded-full blur-[80px] pointer-events-none"></div>
      
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-secondary-fixed-dim/10 flex items-center justify-center">
          <Brain className="w-5 h-5 text-secondary-fixed-dim" />
        </div>
        <div>
          <h4 className="font-display-lg text-lg text-white font-bold">HungryOrWot: Neuro-Culinary Engine</h4>
          <p className="text-xs text-outline">Simulate our physiological bio-matching algorithm</p>
        </div>
      </div>

      <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
        Select your current emotional or cognitive state. Our AI model will architect a futuristic, molecular dish designed specifically to balance your biological receptors.
      </p>

      {/* Mood Buttons Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
        {moods.map((mood) => (
          <button
            key={mood.id}
            onClick={() => handleRecommend(mood.label)}
            disabled={loading}
            className={`p-3 rounded-xl border text-left text-xs transition-all duration-300 relative group overflow-hidden ${
              selectedMood === mood.label
                ? "bg-white/5 border-secondary-fixed-dim/80 shadow-glow-primary/20 shadow-lg scale-[1.02]"
                : "bg-[#0e0e0e]/50 border-glass hover:border-white/20 hover:bg-white/5"
            }`}
          >
            <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${mood.color}`} />
            <div className="pl-2">
              <p className="font-semibold text-white group-hover:text-secondary-fixed-dim transition-colors">{mood.label}</p>
              <p className="text-[10px] text-outline line-clamp-1 mt-0.5">{mood.description}</p>
            </div>
          </button>
        ))}
      </div>

      {/* State Displays: Loading, Error, Recommendation */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-12 bg-[#0e0e0e]/40 rounded-xl border border-glass">
          <Loader2 className="w-8 h-8 text-secondary-fixed-dim animate-spin mb-3" />
          <p className="text-sm text-white font-medium">Re-orienting culinary nodes...</p>
          <p className="text-xs text-outline mt-1 animate-pulse">Consulting biochemical gastronomy database...</p>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/30 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-red-200 font-semibold">Sensor Interface Blocked</p>
            <p className="text-xs text-red-300/80 mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {recommendation && !loading && (
        <div className="bg-[#0e0e0e]/50 border border-glass rounded-xl p-5 md:p-6 relative overflow-hidden transition-all duration-500 animate-fadeIn">
          {/* Subtle neon rim light */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-secondary-fixed-dim/50 to-transparent" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-secondary-fixed-dim/10 text-[10px] text-secondary-fixed-dim border border-secondary-fixed-dim/20 font-bold flex items-center gap-1.5 w-fit">
              <Sparkles className="w-3 h-3" /> CULINARY DESIGN LOADED
            </span>
            <div className="flex items-center gap-4 text-[11px] text-outline">
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {recommendation.cookingTime}</span>
              <span className="flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Complexity: {recommendation.complexity}</span>
            </div>
          </div>

          <h5 className="font-display-lg text-lg text-white font-bold tracking-tight mb-2">
            {recommendation.dishName}
          </h5>

          <div className="space-y-4">
            <div>
              <p className="text-[10px] uppercase text-outline tracking-widest font-semibold mb-1">Architectural Presentation</p>
              <p className="text-xs text-on-surface-variant leading-relaxed bg-[#1c1b1b]/50 p-3 rounded-lg border border-glass">
                {recommendation.description}
              </p>
            </div>

            <div>
              <p className="text-[10px] uppercase text-outline tracking-widest font-semibold mb-1">Biochemical Alignment</p>
              <p className="text-xs text-secondary-fixed-dim/90 leading-relaxed bg-secondary-fixed-dim/5 p-3 rounded-lg border border-secondary-fixed-dim/10">
                {recommendation.nutritionBenefits}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
