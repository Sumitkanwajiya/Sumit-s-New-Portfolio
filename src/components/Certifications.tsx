import React, { useState, useEffect } from "react";
import { Award, ExternalLink, Calendar, ShieldCheck, Eye, Download, Upload, Trash2, Settings, Lock, Check } from "lucide-react";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  viewUrl?: string;
  downloadUrl?: string;
  description: string;
}

const certificationsData: Certificate[] = [
  {
    id: "internship",
    title: "Learnwise Content Creation Internship",
    issuer: "LearnWise Pvt Ltd",
    date: "March-June 2026",
    credentialId: "NFL-AI-2022-882A",
    verifyUrl: "",
    viewUrl: "https://drive.google.com/file/d/1VPULLzuWvdGyLKFMQAwYcGlzZ5YOBY1y/view?usp=drive_link",
    downloadUrl: "",
    description: "Successfully completed intensive internship in content creation, digital marketing strategies and gained valuable experience in digital content strategy and execution."
  },
  {
    id: "google-ai",
    title: "Smart India hackathons(SIH) Participation Certification",
    issuer: "SIH India",
    date: "Sept 2023",
    credentialId: "SIH-88392",
    verifyUrl: "",
    viewUrl: "https://drive.google.com/file/d/1ZlOzf_gwDHxvfR3qKQbIVrpnFybtC-bk/view?usp=drive_link",
    downloadUrl: "",
    description: "Participation in the Smart India Hackathon 2023 where i contributed to developing innovative solutions for real-world problems."
  },
  {
    id: "aws-dev",
    title: "Full Stack Intern",
    issuer: "CodSoft and ProdigyInfotech",
    date: "May-July 2023",
    credentialId: "WEB-DEV-99381A",
    verifyUrl: "",
    viewUrl: "https://drive.google.com/file/d/1jIkEDHQjD24NUXo80P0K94uJGU6Af9jN/view?usp=drive_link",
    downloadUrl: "",
    description: "Demonstrated skills in developing, deploying, and debugging cloud-based applications, using AWS core services, serverless networks, and security best practices."
  },
  {
    id: "meta-react",
    title: "Infoysis SpringBoard 2021 - Advanced React Certification",
    issuer: "Infoysis SpringBoard",
    date: "Oct 2021",
    credentialId: "META-ADV-REACT-102",
    verifyUrl: "",
    viewUrl: "https://drive.google.com/file/d/1EaqRIQq-TK_fTN0tqh8jxG2LCDP1b6TE/view?usp=drive_link",
    downloadUrl: "",
    description: "In-depth certification covering React hooks, state optimization, web performance profiling, and integration with distributed systems."
  }
];

export default function Certifications() {
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [activeCertId, setActiveCertId] = useState("internship");
  const [uploadError, setUploadError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const [certLinkInput, setCertLinkInput] = useState("");

  const parseDriveLink = (url: string) => {
    if (!url) return null;
    
    // Pattern 1: /file/d/FILE_ID/view
    const fileDMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (fileDMatch && fileDMatch[1]) {
      return fileDMatch[1];
    }
    
    // Pattern 2: ?id=FILE_ID or &id=FILE_ID
    const idMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (idMatch && idMatch[1]) {
      return idMatch[1];
    }
    
    return null;
  };

  const getDownloadUrlFromViewUrl = (viewUrl: string) => {
    const driveId = parseDriveLink(viewUrl);
    if (driveId) {
      return `https://drive.google.com/uc?export=download&id=${driveId}`;
    }
    return viewUrl; // Return as-is if not a Google Drive link
  };

  useEffect(() => {
    const data = [...certificationsData];
    data.forEach(cert => {
      const savedFile = localStorage.getItem(`cert_file_${cert.id}`);
      const savedViewLink = localStorage.getItem(`cert_link_view_${cert.id}`);
      const savedDownloadLink = localStorage.getItem(`cert_link_download_${cert.id}`);

      if (savedFile) {
        cert.viewUrl = savedFile;
        cert.downloadUrl = savedFile;
      } else if (savedViewLink) {
        cert.viewUrl = savedViewLink;
        cert.downloadUrl = savedDownloadLink || savedViewLink;
      }
    });
    setCerts(data);
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 3.5 * 1024 * 1024) {
      setUploadError("File is too large. Limit is 3.5MB to fit browser storage constraints.");
      setSuccessMsg("");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Content = event.target?.result as string;
      if (base64Content) {
        localStorage.setItem(`cert_file_${activeCertId}`, base64Content);
        localStorage.setItem(`cert_filename_${activeCertId}`, file.name);
        // Remove link configuration if file is uploaded
        localStorage.removeItem(`cert_link_view_${activeCertId}`);
        localStorage.removeItem(`cert_link_download_${activeCertId}`);
        
        setCerts(prev => prev.map(c => {
          if (c.id === activeCertId) {
            return {
              ...c,
              viewUrl: base64Content,
              downloadUrl: base64Content
            };
          }
          return c;
        }));
        setUploadError("");
        setSuccessMsg(`"${file.name}" uploaded successfully for ${certs.find(c => c.id === activeCertId)?.issuer}!`);
      }
    };
    reader.onerror = () => {
      setUploadError("Failed to read file.");
    };
    reader.readAsDataURL(file);
  };

  const handleSaveLink = () => {
    if (!certLinkInput.trim()) {
      setUploadError("Please enter a valid URL link.");
      setSuccessMsg("");
      return;
    }

    try {
      const url = new URL(certLinkInput.trim());
      const viewUrl = url.href;
      const downloadUrl = getDownloadUrlFromViewUrl(viewUrl);

      localStorage.setItem(`cert_link_view_${activeCertId}`, viewUrl);
      localStorage.setItem(`cert_link_download_${activeCertId}`, downloadUrl);
      localStorage.setItem(`cert_filename_${activeCertId}`, "Linked Document");

      // Also clear any raw file upload so the text link takes priority
      localStorage.removeItem(`cert_file_${activeCertId}`);

      setCerts(prev => prev.map(c => {
        if (c.id === activeCertId) {
          return {
            ...c,
            viewUrl,
            downloadUrl
          };
        }
        return c;
      }));

      setUploadError("");
      const isDrive = !!parseDriveLink(viewUrl);
      setSuccessMsg(
        isDrive
          ? "Google Drive link parsed! Auto-configured View and Direct Download links."
          : "URL link saved successfully."
      );
      setCertLinkInput("");
    } catch (err) {
      setUploadError("Invalid URL format. Please make sure to include http:// or https://");
      setSuccessMsg("");
    }
  };

  const handleClearUpload = (certId: string) => {
    localStorage.removeItem(`cert_file_${certId}`);
    localStorage.removeItem(`cert_filename_${certId}`);
    localStorage.removeItem(`cert_link_view_${certId}`);
    localStorage.removeItem(`cert_link_download_${certId}`);
    
    const original = certificationsData.find(c => c.id === certId);
    setCerts(prev => prev.map(c => {
      if (c.id === certId) {
        return {
          ...c,
          viewUrl: original?.viewUrl,
          downloadUrl: original?.downloadUrl
        };
      }
      return c;
    }));
    setSuccessMsg("Reverted to default credential link.");
    setUploadError("");
  };

  return (
    <section id="certifications" className="py-24 bg-[#0e0e0e] relative overflow-hidden border-t border-glass">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="px-margin-mobile md:px-gutter max-w-container-max mx-auto w-full">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <span className="px-3 py-1 rounded-full bg-[#131313] border border-glass text-[10px] text-primary font-bold tracking-widest uppercase font-mono">
            Credentials
          </span>
          <h2 className="font-display-lg text-3xl md:text-4xl font-bold text-white tracking-tight">
            Professional Certifications
          </h2>
          <p className="text-xs text-outline max-w-md mx-auto">
            Verified academic, industry, and organizational badges demonstrating technical expertise and engineering capacity.
          </p>
        </div>

        {/* Toggle Button for Console */}
        <div className="flex justify-center mb-8">
          <button
            onClick={() => setIsConsoleOpen(!isConsoleOpen)}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-glass bg-[#131313]/60 hover:bg-white/5 hover:border-primary/30 transition-all duration-300 text-xs font-mono font-bold text-outline hover:text-white cursor-pointer"
          >
            <Settings className="w-4 h-4 text-primary animate-spin-slow" />
            <span>{isConsoleOpen ? "Hide Admin Upload Console" : "Open Admin Upload Console"}</span>
          </button>
        </div>

        {/* Admin Upload Console Panel */}
        {isConsoleOpen && (
          <div className="bg-[#131313] border border-glass rounded-2xl p-6 max-w-xl mx-auto mb-12 shadow-2xl relative overflow-hidden animate-slideDown">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-xl pointer-events-none" />
            
            <div className="flex items-center gap-2 mb-4 border-b border-glass pb-3">
              <Upload className="w-5 h-5 text-primary" />
              <h4 className="font-display-lg text-sm text-white font-bold">Local Certificate Uploader</h4>
            </div>

            <p className="text-[11px] text-outline leading-relaxed mb-5">
              Upload your credential files locally (images or PDFs). Files are stored directly in your browser's local storage and dynamically bound to the portfolio card templates.
            </p>

            <div className="space-y-4">
              {/* Select Certificate */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono text-outline uppercase font-bold">Select Credential Target</label>
                <select
                  value={activeCertId}
                  onChange={(e) => {
                    setActiveCertId(e.target.value);
                    setUploadError("");
                    setSuccessMsg("");
                  }}
                  className="bg-[#0e0e0e] border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-primary transition-all font-mono"
                >
                  {certs.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.issuer} - {c.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Upload Zone */}
              <div className="border border-dashed border-glass hover:border-primary/40 rounded-xl p-6 bg-[#0e0e0e]/50 text-center relative group transition-all">
                <input
                  type="file"
                  accept="application/pdf,image/png,image/jpeg,image/jpg"
                  onChange={handleFileUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="flex flex-col items-center justify-center space-y-2 pointer-events-none">
                  <Upload className="w-8 h-8 text-outline group-hover:text-primary transition-colors duration-300" />
                  <p className="text-xs font-semibold text-white">Click or drag certificate file to upload</p>
                  <p className="text-[10px] text-outline font-mono">PDF, PNG, JPG or JPEG (Max 3.5MB)</p>
                </div>
              </div>

              {/* Paste URL / Link Zone */}
              <div className="flex flex-col gap-2 pt-2 border-t border-glass">
                <label className="text-[10px] font-mono text-outline uppercase font-bold">Or Paste Certificate / Google Drive Link</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://drive.google.com/file/d/.../view"
                    value={certLinkInput}
                    onChange={(e) => setCertLinkInput(e.target.value)}
                    className="flex-1 h-9 bg-[#0e0e0e] border border-glass rounded-lg px-3 text-xs text-white placeholder-outline/50 focus:outline-none focus:border-primary transition-all font-mono"
                  />
                  <button
                    onClick={handleSaveLink}
                    className="px-4 h-9 bg-primary text-on-primary-container hover:brightness-110 active:scale-95 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    Save Link
                  </button>
                </div>
                <p className="text-[9px] text-outline leading-relaxed mt-0.5">
                  Paste any URL. Google Drive links will automatically convert to direct downloads.
                </p>
              </div>

              {/* Status and Actions */}
              {(() => {
                const isCustomFile = !!localStorage.getItem(`cert_file_${activeCertId}`);
                const isCustomLink = !!localStorage.getItem(`cert_link_view_${activeCertId}`);
                const filename = localStorage.getItem(`cert_filename_${activeCertId}`);
                return (
                  <div className="flex flex-col gap-2 pt-2">
                    {isCustomFile || isCustomLink ? (
                      <div className="flex items-center justify-between p-3 rounded-lg bg-primary/10 border border-primary/20 text-xs">
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-primary shrink-0" />
                          <span className="text-white truncate max-w-[280px]">
                            {isCustomFile ? `Active File: ${filename}` : `Active Link: ${filename}`}
                          </span>
                        </div>
                        <button
                          onClick={() => handleClearUpload(activeCertId)}
                          className="text-red-400 hover:text-red-300 font-mono text-[10px] uppercase font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Revert
                        </button>
                      </div>
                    ) : (
                      <p className="text-[10px] text-outline font-mono italic">Using default template link configuration.</p>
                    )}
                  </div>
                );
              })()}

              {/* Messaging alerts */}
              {uploadError && (
                <p className="text-[10px] text-red-400 font-medium font-mono">{uploadError}</p>
              )}
              {successMsg && (
                <p className="text-[10px] text-secondary-fixed-dim font-medium font-mono">{successMsg}</p>
              )}
            </div>
          </div>
        )}

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certs.map((cert) => (
            <div
              key={cert.id}
              className="bg-[#131313] border border-glass rounded-2xl p-6 hover:border-primary/30 transition-all duration-500 hover:scale-[1.01] hover:shadow-lg hover:shadow-primary/5 relative group flex flex-col justify-between"
            >
              {/* Corner Glow Accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/10 transition-all duration-500" />
              
              <div>
                {/* Issuer Badge & Date */}
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono font-bold text-secondary-fixed-dim uppercase tracking-wider">{cert.issuer}</h4>
                      <p className="text-[10px] text-outline flex items-center gap-1.5 mt-0.5">
                        <Calendar className="w-3.5 h-3.5" /> {cert.date}
                      </p>
                    </div>
                  </div>
                  
                  <span className="px-2.5 py-1 rounded-full bg-[#1c1b1b] border border-glass text-[9px] font-semibold text-white/90 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-secondary-fixed-dim" /> Verified
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="font-display-lg text-sm text-white font-bold group-hover:text-primary transition-colors leading-tight mb-2.5">
                  {cert.title}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {cert.description}
                </p>
              </div>

              {/* View and Download Certificate Actions */}
              {(cert.viewUrl || cert.downloadUrl) && (
                <div className="flex items-center gap-3 mt-5">
                  {cert.viewUrl && (
                    <a
                      href={cert.viewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-3 rounded-lg border border-glass bg-white/5 hover:bg-primary/5 hover:border-primary/30 transition-all duration-300 text-center text-[11px] font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-primary" /> View
                    </a>
                  )}
                  {cert.downloadUrl && (
                    <a
                      href={cert.downloadUrl}
                      download={localStorage.getItem(`cert_filename_${cert.id}`) || `Certificate-${cert.title.replace(/\s+/g, "_")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-3 rounded-lg border border-glass bg-white/5 hover:bg-primary/5 hover:border-primary/30 transition-all duration-300 text-center text-[11px] font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-primary" /> Download
                    </a>
                  )}
                </div>
              )}

              {/* Bottom metadata & verification */}
              <div className="flex justify-between items-center mt-6 pt-4 border-t border-glass text-[10px] font-mono">
                <span className="text-outline">ID: {cert.credentialId || "N/A"}</span>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    className="flex items-center gap-1 text-primary hover:text-white transition-colors font-bold uppercase tracking-wider"
                  >
                    Verify Badge <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
