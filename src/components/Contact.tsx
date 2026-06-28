import React, { useState } from "react";
import { Send, Loader2, Sparkles, CheckCircle2, AlertCircle, RefreshCw, Calendar, Mail, Compass } from "lucide-react";
import { API_BASE_URL } from "../config";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [autoReply, setAutoReply] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [emailMethod, setEmailMethod] = useState("");
  const [submittedData, setSubmittedData] = useState<any>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please fill out all required fields (Name, Email, Message).");
      return;
    }

    setLoading(true);
    setError("");
    setAutoReply("");
    setSuccess(false);

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Message submission had a minor server processing delay.");
      }

      const data = await response.json();
      if (data.success) {
        setSuccess(true);
        setAutoReply(data.autoReply);
        setEmailSent(data.emailSent);
        setEmailMethod(data.emailMethod || "");
        setSubmittedData({ ...formData });
        // Clear fields
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error("Failed to process the receipt.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected issue occurred while delivering your inquiry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-1/3 w-[450px] h-[450px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-[450px] h-[450px] bg-secondary-fixed-dim/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="px-margin-mobile md:px-gutter max-w-container-max mx-auto w-full">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <span className="px-3 py-1 rounded-full bg-[#1c1b1b] border border-glass text-[10px] text-primary font-bold tracking-widest uppercase font-mono">
            Get In Touch
          </span>
          <h2 className="font-display-lg text-3xl md:text-4xl font-bold text-white tracking-tight">
            Start a Collaboration
          </h2>
          <p className="text-xs text-outline">Let's blueprint your custom application, AI pipeline, or developer project</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Sidebar card info (Col 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#131313] border border-glass rounded-2xl p-6 md:p-8 hover:border-white/10 transition-all duration-300 relative overflow-hidden shadow-xl">
            <div className="space-y-6">
              <h3 className="font-display-lg text-sm text-white font-bold uppercase tracking-wider">Contact Coordinates</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Interested in high-end design, full-stack applications, or AI consultations? Connect directly using the communication pathways.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3.5 text-xs text-outline">
                  <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-primary border border-glass shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-outline uppercase font-semibold">Primary Mail</p>
                    <a href="mailto:sumitkanojiya113@gmail.com" className="text-white hover:text-primary transition-all">sumitkanojiya113@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-xs text-outline">
                  <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-primary border border-glass shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-outline uppercase font-semibold">Availability</p>
                    <p className="text-white">Active for consultation or contracts</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-xs text-outline">
                  <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-primary border border-glass shrink-0">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-outline uppercase font-semibold">Address</p>
                    <p className="text-white">Remote / Nepalgunj, Nepal</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-secondary-fixed-dim/5 border border-secondary-fixed-dim/15 rounded-xl mt-8">
              <div className="flex gap-2 text-[10px] font-mono text-secondary-fixed-dim font-bold uppercase tracking-wider mb-1.5 items-center">
                <Sparkles className="w-4.5 h-4.5" /> Direct Pager Enabled
              </div>
              <p className="text-[10px] text-outline leading-relaxed">
                Submitting the contact module triggers immediate virtual synthesis to compose a personalized auto-receipt directly on your screen.
              </p>
            </div>
          </div>

          {/* Form module (Col 7) */}
          <div className="lg:col-span-7 bg-[#131313] border border-[#1f1f1f] rounded-2xl p-6 md:p-8 hover:border-white/10 transition-all duration-300 shadow-xl relative">
            
            {!success ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-outline">Your Name <span className="text-primary">*</span></label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Jane Doe"
                      className="w-full h-11 bg-[#0e0e0e] border border-glass rounded-lg px-4 text-xs text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-outline">Your Email <span className="text-primary">*</span></label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="jane@company.com"
                      className="w-full h-11 bg-[#0e0e0e] border border-glass rounded-lg px-4 text-xs text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-outline">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Consulting / Hiring Contract"
                    className="w-full h-11 bg-[#0e0e0e] border border-glass rounded-lg px-4 text-xs text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-outline">Message Details <span className="text-primary">*</span></label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Provide a brief summary of your project details or objectives..."
                    className="w-full bg-[#0e0e0e] border border-glass rounded-lg p-4 text-xs text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none transition-all"
                  />
                </div>

                {error && (
                  <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-lg flex items-center gap-2.5">
                    <AlertCircle className="w-4.5 h-4.5 text-red-400 shrink-0" />
                    <p className="text-xs text-red-300">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-6 bg-primary text-on-primary-container font-semibold text-xs tracking-wider rounded-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-95 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Transferring Message Nodes...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Deliver Secure Message
                    </>
                  )}
                </button>
              </form>
            ) : null}

            {/* Success & AI Autoreply State */}
            {success && autoReply && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center gap-2.5 text-secondary-fixed-dim">
                  <CheckCircle2 className="w-5.5 h-5.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white leading-tight">
                      {emailSent ? "Email Forwarded Successfully" : "Message Processed Successfully"}
                    </h4>
                    <p className="text-[10px] text-outline font-mono">
                      {emailSent 
                        ? `Notification routed directly to sumitkanojiya113@gmail.com (${emailMethod})`
                        : "Liaison logs stored locally"}
                    </p>
                  </div>
                </div>

                {emailSent && emailMethod === "FormSubmit" && (
                  <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl space-y-2">
                    <p className="text-[11px] text-white/90 leading-relaxed font-semibold">
                      💡 Check Your Inbox to Activate Forwarding!
                    </p>
                    <p className="text-[10px] text-outline leading-relaxed">
                      If this is your first submission, **FormSubmit.co** has sent a verification email to **sumitkanojiya113@gmail.com**. Please open that email and click the confirmation link to activate automated forwarding. Once verified, all future submissions will hit your inbox instantly!
                    </p>
                  </div>
                )}

                {!emailSent && submittedData && (
                  <div className="p-4 bg-[#1c1b1b] border border-glass rounded-xl space-y-2.5 shadow-inner">
                    <p className="text-[11px] text-outline leading-relaxed">
                      ⚠️ **Email Forwarding Notice:** Automatic SMTP/Web3Forms email delivery is pending credentials. You can click below to immediately forward this message to **sumitkanojiya113@gmail.com** via your local email client.
                    </p>
                    <a
                      href={`mailto:sumitkanojiya113@gmail.com?subject=${encodeURIComponent(submittedData.subject || "Portfolio Inquiry")}&body=${encodeURIComponent(
                        `Hi Sumit,\n\nI am sending this message from your portfolio contact form:\n\nName: ${submittedData.name}\nEmail: ${submittedData.email}\nSubject: ${submittedData.subject || "No Subject"}\n\nMessage:\n${submittedData.message}`
                      )}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary/90 text-on-primary-container font-semibold text-[11px] rounded-lg hover:scale-102 active:scale-98 transition-all cursor-pointer shadow-md"
                    >
                      <Mail className="w-3.5 h-3.5" /> Forward Message via Email Client
                    </a>
                  </div>
                )}

                {/* Instant AI Auto-Response Terminal box */}
                <div className="bg-[#0e0e0e]/50 border border-glass rounded-xl p-5 md:p-6 text-xs text-on-surface-variant leading-relaxed space-y-3">
                  <div className="flex items-center justify-between border-b border-glass pb-2.5 mb-2.5 text-[10px] text-outline font-mono">
                    <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-secondary-fixed-dim" /> LIAISON AUTO-RESPONSE</span>
                    <span>v2.1.0-GENAI</span>
                  </div>
                  
                  {/* Render response lines */}
                  <div className="space-y-3 custom-scrollbar max-h-[300px] overflow-y-auto pr-1">
                    {autoReply.split("\n").map((line, idx) => {
                      if (line.startsWith("### ")) {
                        return <h5 key={idx} className="font-bold text-white text-xs tracking-tight mt-3">{line.replace("### ", "")}</h5>;
                      }
                      if (line.startsWith("- ")) {
                        return (
                          <div key={idx} className="flex items-start gap-2 pl-2">
                            <span className="text-secondary-fixed-dim">•</span>
                            <span>{line.replace("- ", "")}</span>
                          </div>
                        );
                      }
                      return <p key={idx} className={line.startsWith("**") ? "font-semibold text-white" : ""}>{line}</p>;
                    })}
                  </div>
                </div>

                <button
                  onClick={() => setSuccess(false)}
                  className="w-full py-2.5 border border-glass bg-white/5 hover:bg-white/10 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Deliver Another Message
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
