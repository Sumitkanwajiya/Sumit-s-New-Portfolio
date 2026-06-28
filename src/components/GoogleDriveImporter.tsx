import React, { useState, useEffect } from "react";
import { 
  initAuth, 
  googleSignIn, 
  logout, 
  getAccessToken 
} from "../utils/firebaseAuth";
import { 
  FolderOpen, 
  FileText, 
  Search, 
  LogOut, 
  RefreshCw, 
  FileCode, 
  Sparkles, 
  Loader2, 
  CheckCircle, 
  ArrowRight, 
  Lock, 
  AlertCircle 
} from "lucide-react";
import { User } from "firebase/auth";

interface GoogleDriveImporterProps {
  onImport: (content: string, filename: string) => void;
}

interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  modifiedTime: string;
}

export default function GoogleDriveImporter({ onImport }: GoogleDriveImporterProps) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [files, setFiles] = useState<DriveFile[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState("");
  
  // Selected file preview & details
  const [selectedFile, setSelectedFile] = useState<DriveFile | null>(null);
  const [fileContent, setFileContent] = useState("");
  const [loadingContent, setLoadingContent] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  // Initialize Auth listeners
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, accessToken) => {
        setUser(currentUser);
        setToken(accessToken);
        setNeedsAuth(false);
        fetchDriveFiles(accessToken);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setError("");
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        setNeedsAuth(false);
        fetchDriveFiles(result.accessToken);
      }
    } catch (err: any) {
      console.error("Login failed:", err);
      setError("Failed to sign in with Google. Ensure the OAuth consent page is approved.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setToken(null);
      setFiles([]);
      setSelectedFile(null);
      setFileContent("");
      setNeedsAuth(true);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const fetchDriveFiles = async (accessToken: string, queryText = "") => {
    setLoadingFiles(true);
    setError("");
    try {
      // Build q parameter for Drive API
      let q = "trashed = false";
      if (queryText.trim()) {
        q += ` and name contains '${queryText.replace(/'/g, "\\'")}'`;
      } else {
        // Filter primarily for common developer files or document folders
        q += " and (mimeType = 'text/plain' or mimeType = 'text/markdown' or mimeType = 'application/json' or mimeType = 'application/vnd.google-apps.document' or name contains '.txt' or name contains '.md' or name contains '.json')";
      }

      const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(
        q
      )}&pageSize=25&fields=files(id,name,mimeType,size,modifiedTime)&orderBy=modifiedTime desc`;

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      if (!response.ok) {
        throw new Error(`Drive API responded with status ${response.status}`);
      }

      const data = await response.json();
      setFiles(data.files || []);
    } catch (err: any) {
      console.error("Error fetching drive files:", err);
      setError("Could not retrieve files from Google Drive. Try signing in again.");
    } finally {
      setLoadingFiles(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (token) {
      fetchDriveFiles(token, searchQuery);
    }
  };

  const loadFileContent = async (file: DriveFile) => {
    if (!token) return;
    setLoadingContent(true);
    setError("");
    setSelectedFile(file);
    setFileContent("");
    setSuccessMsg("");

    try {
      let url = "";
      // Handle Google Docs differently via export, other text files via alt=media
      if (file.mimeType === "application/vnd.google-apps.document") {
        url = `https://www.googleapis.com/drive/v3/files/${file.id}/export?mimeType=text/plain`;
      } else {
        url = `https://www.googleapis.com/drive/v3/files/${file.id}?alt=media`;
      }

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        throw new Error("Unable to download file content. It might be binary or unsupported.");
      }

      const content = await response.text();
      setFileContent(content);
    } catch (err: any) {
      console.error("Error downloading file content:", err);
      setError("Failed to fetch text content from this file. Only text-based files (.md, .txt, .json, Google Docs) can be imported.");
      setSelectedFile(null);
    } finally {
      setLoadingContent(false);
    }
  };

  const triggerImport = () => {
    if (selectedFile && fileContent) {
      onImport(fileContent, selectedFile.name);
      setSuccessMsg(`"${selectedFile.name}" successfully imported into the portfolio form.`);
      // Clear selection after a delay
      setTimeout(() => setSuccessMsg(""), 4000);
    }
  };

  // Helper to format byte sizes
  const formatBytes = (bytes?: string) => {
    if (!bytes) return "N/A";
    const b = parseInt(bytes, 10);
    if (isNaN(b)) return "N/A";
    if (b < 1024) return b + " B";
    if (b < 1048576) return (b / 1024).toFixed(1) + " KB";
    return (b / 1048576).toFixed(1) + " MB";
  };

  return (
    <div className="bg-[#131313] border border-glass rounded-xl p-5 md:p-6 space-y-6 shadow-2xl relative overflow-hidden">
      {/* Visual neon badge top-right */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-xl" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-glass">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <FolderOpen className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              Google Drive Integration <span className="text-[10px] bg-secondary-fixed-dim/20 text-secondary-fixed-dim border border-secondary-fixed-dim/20 px-2 py-0.5 rounded-full font-mono uppercase font-bold">Secure</span>
            </h4>
            <p className="text-[11px] text-outline">Import developer profiles, project READMEs, or bios</p>
          </div>
        </div>

        {!needsAuth && user && (
          <div className="flex items-center gap-3 bg-[#1c1b1b] border border-glass px-3 py-1.5 rounded-lg">
            {user.photoURL ? (
              <img src={user.photoURL} alt={user.displayName || "User"} className="w-5 h-5 rounded-full referrer-policy='no-referrer'" />
            ) : (
              <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-[10px] text-primary font-bold">
                {user.displayName?.charAt(0) || "U"}
              </div>
            )}
            <div className="text-left shrink-0">
              <p className="text-[10px] font-semibold text-white leading-tight truncate max-w-[100px]">{user.displayName || "Google Account"}</p>
              <button 
                onClick={handleLogout}
                className="text-[9px] text-red-400 hover:text-red-300 font-medium flex items-center gap-1 transition-colors cursor-pointer"
              >
                <LogOut className="w-2.5 h-2.5" /> Log Out
              </button>
            </div>
          </div>
        )}
      </div>

      {needsAuth ? (
        <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-white/5 border border-glass flex items-center justify-center text-outline">
            <Lock className="w-5 h-5" />
          </div>
          <div className="space-y-1 max-w-sm">
            <p className="text-xs font-bold text-white">Google Workspace Account Sign In</p>
            <p className="text-[11px] text-outline leading-relaxed">
              Authenticate securely with your Google Account to grant read access to text documents and markdown files from your Google Drive.
            </p>
          </div>

          {/* Official Google Brand Button */}
          <button 
            onClick={handleLogin}
            disabled={isLoggingIn}
            className="gsi-material-button mt-2 hover:scale-[1.01] active:scale-95 transition-all cursor-pointer inline-flex items-center"
          >
            <div className="gsi-material-button-state"></div>
            <div className="gsi-material-button-content-wrapper bg-[#1c1b1b] border border-glass rounded-lg py-2 px-4 flex items-center gap-3">
              <div className="gsi-material-button-icon">
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: "block", width: "18px", height: "18px" }}>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                  <path fill="none" d="M0 0h48v48H0z"></path>
                </svg>
              </div>
              <span className="text-xs text-white font-semibold">
                {isLoggingIn ? "Connecting authentication nodes..." : "Connect Google Drive"}
              </span>
            </div>
          </button>

          {error && (
            <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-lg flex items-center gap-2 max-w-sm mt-3">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <p className="text-[10px] text-red-300 text-left">{error}</p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          
          {/* File Picker Explorer: 7 Cols */}
          <div className="md:col-span-7 flex flex-col space-y-3 bg-[#0e0e0e] border border-glass rounded-xl p-4">
            
            {/* Search Input bar */}
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Filter or search Google Drive..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 bg-[#131313] border border-glass rounded-lg pl-8 pr-3 text-xs text-white placeholder-outline focus:outline-none focus:border-primary transition-all font-mono"
                />
                <Search className="w-3.5 h-3.5 text-outline absolute left-2.5 top-2.5" />
              </div>
              <button
                type="submit"
                className="px-3 h-9 bg-primary/10 border border-primary/20 hover:bg-primary/20 text-primary rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* List files */}
            <div className="flex-1 max-h-[220px] overflow-y-auto space-y-1.5 custom-scrollbar pr-1">
              {loadingFiles ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <Loader2 className="w-6 h-6 text-primary animate-spin mb-2" />
                  <p className="text-[10px] text-outline font-mono">Syncing file metadata...</p>
                </div>
              ) : files.length === 0 ? (
                <div className="py-12 text-center text-outline text-[11px] font-mono">
                  No text documents found in Google Drive matching filters.
                </div>
              ) : (
                files.map((file) => {
                  const isSelected = selectedFile?.id === file.id;
                  const isDoc = file.mimeType.includes("document");
                  return (
                    <button
                      key={file.id}
                      onClick={() => loadFileContent(file)}
                      className={`w-full p-2.5 rounded-lg border text-left flex items-start justify-between gap-3 transition-all cursor-pointer ${
                        isSelected 
                          ? "bg-primary/10 border-primary/40" 
                          : "bg-[#131313]/60 border-glass hover:bg-[#1c1b1b] hover:border-white/10"
                      }`}
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        {isDoc ? (
                          <FileText className={`w-4 h-4 shrink-0 mt-0.5 ${isSelected ? 'text-primary' : 'text-outline'}`} />
                        ) : (
                          <FileCode className={`w-4 h-4 shrink-0 mt-0.5 ${isSelected ? 'text-primary' : 'text-outline'}`} />
                        )}
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-white truncate leading-tight">{file.name}</p>
                          <p className="text-[9px] text-outline font-mono mt-0.5 truncate max-w-[180px]">
                            {isDoc ? "Google Doc" : file.mimeType.split("/")[1] || "text"}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="text-[9px] text-outline font-mono">{formatBytes(file.size)}</p>
                        <p className="text-[8px] text-outline font-mono mt-0.5">
                          {new Date(file.modifiedTime).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Preview Panel & Import Action: 5 Cols */}
          <div className="md:col-span-5 bg-[#0e0e0e] border border-glass rounded-xl p-4 flex flex-col justify-between">
            {selectedFile ? (
              <div className="space-y-3 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 pb-2 border-b border-glass mb-2">
                    <FileText className="w-4 h-4 text-primary" />
                    <span className="text-[10px] font-mono text-outline uppercase font-bold tracking-wider">File Analyzer Preview</span>
                  </div>

                  <p className="text-xs font-bold text-white truncate">{selectedFile.name}</p>
                  
                  {loadingContent ? (
                    <div className="py-12 flex flex-col items-center justify-center text-center">
                      <Loader2 className="w-5 h-5 text-primary animate-spin mb-2" />
                      <p className="text-[9px] text-outline font-mono">Caching contents in memory...</p>
                    </div>
                  ) : (
                    <div className="bg-[#131313] p-2.5 rounded-lg border border-glass max-h-[120px] overflow-y-auto text-[10px] font-mono text-outline leading-normal custom-scrollbar select-none">
                      {fileContent ? fileContent.substring(0, 500) + (fileContent.length > 500 ? "..." : "") : "No content fetched."}
                    </div>
                  )}
                </div>

                <div className="space-y-2 pt-2 border-t border-glass mt-auto">
                  {successMsg ? (
                    <div className="p-2 bg-secondary-fixed-dim/10 border border-secondary-fixed-dim/20 rounded-lg flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-secondary-fixed-dim shrink-0" />
                      <p className="text-[9px] text-secondary-fixed-dim font-medium leading-tight">{successMsg}</p>
                    </div>
                  ) : (
                    <p className="text-[9px] text-outline leading-tight">
                      This will automatically load this file's text contents into your analyzer inputs!
                    </p>
                  )}

                  <button
                    onClick={triggerImport}
                    disabled={loadingContent || !fileContent}
                    className="w-full py-2 bg-primary text-on-primary-container disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-110 active:scale-95 transition-all text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> Import Profile Text <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-16 text-center text-outline flex flex-col items-center justify-center space-y-2 h-full">
                <FileText className="w-6 h-6 text-white/10" />
                <p className="text-[11px] font-mono">Select a file to preview & import.</p>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
