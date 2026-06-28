import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Loader2, Sparkles, AlertCircle } from "lucide-react";
import { API_BASE_URL } from "../config";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const initialMessages: Message[] = [
  {
    role: "assistant",
    content: "Greetings! I am the **Sumit's AI Virtual Representative**, configured to answer your technical questions, project inquiries, or rate estimates. Ask me anything about our digital craftsmanship!"
  }
];

export default function AiChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setError("");

    const updatedMessages = [...messages, { role: "user", content: userMessage } as Message];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!response.ok) {
        throw new Error("Chat representative is briefly processing logs. Try again.");
      }

      const data = await response.json();
      setMessages([...updatedMessages, { role: "assistant", content: data.reply }]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An issue occurred connecting to the assistant.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-body-md">
      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-primary text-on-primary-container flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20 relative group border border-primary-container"
        >
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-secondary-fixed-dim rounded-full border-2 border-background animate-pulse" />
          <MessageSquare className="w-6 h-6 group-hover:rotate-6 transition-transform" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[340px] md:w-[380px] h-[480px] bg-[#131313]/95 backdrop-blur-2xl border border-glass rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slideUp">
          {/* Header */}
          <div className="bg-surface-container-low border-b border-glass p-4 flex items-center justify-between relative">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary flex items-center justify-center font-display-lg text-xs font-bold text-primary">
                  A.I
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-secondary-fixed-dim rounded-full border border-[#131313]" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white tracking-wide">Sumit's Ai Representative</h4>
                <p className="text-[9px] text-secondary-fixed-dim flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" /> Virtual Agent Active
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-full bg-white/5 border border-glass flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4 text-outline" />
            </button>
          </div>

          {/* Messages List */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 custom-scrollbar bg-[#0e0e0e]/50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-2.5 text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-on-primary-container rounded-tr-none font-medium"
                      : "bg-[#1c1b1b] text-on-surface-variant border border-glass rounded-tl-none"
                  }`}
                >
                  {msg.content.split("**").map((text, i) => (
                    i % 2 === 1 ? <strong key={i} className="text-white font-semibold">{text}</strong> : text
                  ))}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-[#1c1b1b] border border-glass rounded-xl rounded-tl-none px-4 py-3 text-xs text-outline flex items-center gap-2 max-w-[85%]">
                  <Loader2 className="w-3.5 h-3.5 text-primary animate-spin" />
                  <span>Synthesizing neural reply...</span>
                </div>
              </div>
            )}

            {error && (
              <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-lg flex items-center gap-2">
                <AlertCircle className="w-4.5 h-4.5 text-red-400 shrink-0" />
                <p className="text-[10px] text-red-300">{error}</p>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Form Input */}
          <form onSubmit={handleSend} className="p-3 border-t border-glass bg-surface-container-lowest flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about MERN, AI solutions, projects..."
              disabled={loading}
              className="flex-1 h-10 bg-[#0e0e0e] border border-glass rounded-lg px-4 text-xs text-white placeholder:text-outline/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="w-10 h-10 rounded-lg bg-primary text-on-primary-container flex items-center justify-center hover:brightness-110 active:scale-95 disabled:opacity-50 disabled:pointer-events-none transition-all border border-primary-container shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
