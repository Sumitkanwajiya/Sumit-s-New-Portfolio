import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// 1. HTTP Security Headers & CORS Middleware
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin) {
    const isLocalhost = origin.startsWith("http://localhost:") || origin.startsWith("http://127.0.0.1:");
    const isVercel = origin.endsWith(".vercel.app") || origin === "https://vercel.app";
    if (isLocalhost || isVercel) {
      res.setHeader("Access-Control-Allow-Origin", origin);
    }
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Credentials", "true");

  // Handle preflight OPTIONS requests immediately
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  // Security Headers
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://sumit-s-new-portfolio.onrender.com https://api.web3forms.com https://formsubmit.co;"
  );
  next();
});

// 2. In-Memory Rate Limiting Setup
const ipLimits = new Map<string, { count: number; resetTime: number }>();

function rateLimiter(limit: number, timeframeMs: number) {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const rawIp = req.headers["x-forwarded-for"] || req.socket.remoteAddress || req.ip || "unknown";
    const ip = Array.isArray(rawIp) ? rawIp[0] : String(rawIp);
    const now = Date.now();
    const clientLimit = ipLimits.get(ip);

    if (!clientLimit) {
      ipLimits.set(ip, { count: 1, resetTime: now + timeframeMs });
      return next();
    }

    if (now > clientLimit.resetTime) {
      clientLimit.count = 1;
      clientLimit.resetTime = now + timeframeMs;
      return next();
    }

    if (clientLimit.count >= limit) {
      return res.status(429).json({
        error: "Too many requests. Please wait a bit before trying again."
      });
    }

    clientLimit.count++;
    next();
  };
}

// 3. HTML Sanitizer/Escape Helper
function escapeHtml(str: string): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

function isAiConfigured(): boolean {
  const apiKey = process.env.GEMINI_API_KEY;
  return !!apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "";
}

// ------------------ API ROUTES ------------------

// API Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 1. AI Portfolio Analyzer
app.post("/api/analyze", rateLimiter(5, 10 * 60 * 1000), async (req, res) => {
  try {
    const { name, role, skills, bio, experience } = req.body;
    
    // Input length protection
    if (
      (name && String(name).length > 100) ||
      (role && String(role).length > 100) ||
      (skills && String(skills).length > 500) ||
      (bio && String(bio).length > 500) ||
      (experience && String(experience).length > 2000)
    ) {
      return res.status(400).json({ error: "Payload parameters exceed safe length limits." });
    }
    
    if (!name || !role) {
      return res.status(400).json({ error: "Name and Desired Role are required." });
    }

    if (!isAiConfigured()) {
      console.log(`[Mock Mode] Analyzing portfolio for ${name} (${role})`);
      const mockAnalysis = `### 🌟 Executive Summary
Hello **${name}**, welcome to the Architect.AI Portfolio Analyzer (Demo Mode). This is a high-fidelity mock critique of your profile as a **${role}**. Your skill profile shows fantastic potential!

### 🛡️ Strengths & Core Advantages
- Solid foundation in: **${skills || "modern development technologies"}**.
- Focused intent on entering/advancing in the **${role}** role.
- Professional details: *${bio || "Ready to build next-gen applications"}*.

### 🔍 Gap Analysis (AI, Cloud & Engineering)
- **AI Integration**: To excel as a **${role}**, you should transition from simple API usage to production LLM chains, semantic search, and RAG architectures.
- **Infrastructure**: Master automated container orchestration (Docker, Kubernetes) and serverless deployment workflows.
- **State Management**: Deepen understanding of distributed caching (Redis) and advanced state management tools.

### 🚀 Actionable Blueprint
1. **Master AI Orchestration**: Study advanced agent frameworks like LangChain or Google's Gen AI SDK.
2. **Containerize & Scale**: Pack your Express/React apps into Docker containers and deploy on AWS ECS or GCP Cloud Run.
3. **Optimize Databases**: Learn vector database indexing (Pinecone, pgvector) to store and retrieve contextual embeddings.

### 📐 Tailored Project Blueprint
- **Project Concept**: *HyperScale AI Portal* — A real-time telemetry dashboard integrating multi-agent reasoning models with automated fallback nodes.
- **Architecture**: Vite + React fronting a Node/Express microservice stack, routing queries through vector stores.
- **Key Feature**: Fully custom dashboard rendering system metrics in real-time.

*(Note: To unlock live real-time Gemini-powered audits, configure your **GEMINI_API_KEY** in the server's environment or .env file)*`;

      return res.json({ analysis: mockAnalysis });
    }

    const ai = getAiClient();
    
    const prompt = `You are 'Architect.AI', a legendary Full Stack and AI Developer. Critique the following developer profile details:
Name: ${name}
Desired Role: ${role}
Skills: ${skills || "Not provided"}
Bio/Background: ${bio || "Not provided"}
Experience/Projects: ${experience || "Not provided"}

Provide a high-fidelity, professional, structured critique of their portfolio in beautiful Markdown format. 
Structure your feedback exactly with these sections:
1. ### 🌟 Executive Summary
2. ### 🛡️ Strengths & Core Advantages
3. ### 🔍 Gap Analysis (AI, Cloud & Engineering skills needed to level up)
4. ### 🚀 Actionable Blueprint (Specific architectures, models, databases, or modern patterns to master)
5. ### 📐 Tailored Project Blueprint (Design a highly custom, futuristic, cinematic project idea that would perfectly complete their portfolio, with step-by-step guidance)

Make the tone extremely encouraging, technically precise, and visionary. Avoid any introductory or outro chat, just start directly with the executive summary markdown.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ analysis: response.text });
  } catch (error: any) {
    console.error("Error in AI Portfolio Analyzer:", error);
    res.status(500).json({ 
      error: error.message || "Failed to analyze portfolio. Please make sure the GEMINI_API_KEY is configured." 
    });
  }
});

// 2. HungryOrWot - Mood-Based Meal Recommendation
app.post("/api/mood-recommend", rateLimiter(20, 60 * 1000), async (req, res) => {
  try {
    const { state } = req.body;
    
    // Input length protection
    if (state && String(state).length > 100) {
      return res.status(400).json({ error: "State/mood string is too long (maximum 100 characters)." });
    }
    
    if (!state) {
      return res.status(400).json({ error: "State/mood is required." });
    }

    if (!isAiConfigured()) {
      console.log(`[Mock Mode] Recommending meal for mood: ${state}`);
      const dishes = [
        {
          dishName: "Synaptic Serotonin Lattice",
          description: "A matrix of vapor-steamed wild kelp ribbons, laced with micro-dots of saffron-infused citrus gel, suspended in a warm, glowing nutrient-rich miso-nebula broth.",
          nutritionBenefits: `The rich L-theanine in the green kelp nodes helps lower cortisol levels while the citrus infusion triggers immediate dopamine receptor responses to uplift a state of '${state}'.`,
          cookingTime: "8 minutes via thermal vaporisation",
          complexity: "Low (Requires basic molecular vaporisation)"
        },
        {
          dishName: "Quantum Dopamine Infusion",
          description: "A golden turmeric-dusted chia gel pudding layer, capped with crushed cold-brewed espresso spheres and micro-mint leaves that release carbonated freshness on contact.",
          nutritionBenefits: `High caffeine elements and antioxidants trigger instant synaptic firing, boosting focus and replacing the '${state}' state with clean, sustained cognitive drive.`,
          cookingTime: "12 minutes via molecular infuser",
          complexity: "Medium (Requires cryogenic flash-freezing)"
        },
        {
          dishName: "Nebula Comfort Node",
          description: "A warm dome of dark Dutch cacao mousse containing a molten core of salted caramel and adaptogenic ashwagandha, served under a sugar-glass dome filled with vanilla smoke.",
          nutritionBenefits: `Cacao polyphenols act as immediate endorphin stimulators, while the adaptogenic herbs ground the nervous system, helping to soothe and reset your '${state}' feelings.`,
          cookingTime: "15 minutes via slow thermal baking",
          complexity: "Medium (Requires vacuum sealing)"
        }
      ];

      const index = Math.abs(state.length) % dishes.length;
      return res.json(dishes[index]);
    }

    const ai = getAiClient();
    const prompt = `You are 'Architect.AI', a futuristic culinary AI architect. Recommend a highly creative, high-tech, digital-age dish for a user who is currently in this neurological or emotional state: '${state}'.
The recommendation must explain:
1. The name of the futuristic dish (e.g. 'Synaptic Salmon Lattice', 'Luminous Dopamine Matcha', or 'Melancholy Cocoa Nebula').
2. A detailed description of the dish's appearance and cinematic presentation.
3. How the ingredients physically or metaphorically support their state (e.g. boosting neurotransmitters, serotonin synthesis, or providing comforting deep-earth nodes).
4. Cooking time and complexity level.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            dishName: { 
              type: Type.STRING, 
              description: "The creative, high-tech futuristic name of the dish." 
            },
            description: { 
              type: Type.STRING, 
              description: "High-end description of the dish presentation, lighting, and textures." 
            },
            nutritionBenefits: { 
              type: Type.STRING, 
              description: "Explanation of how the nutrients, neurotransmitter-builders, or ingredients scientifically and metaphorically support their current mood." 
            },
            cookingTime: { 
              type: Type.STRING, 
              description: "Futuristic estimate of prep/cooking time, e.g., '12 minutes via molecular infuser'." 
            },
            complexity: { 
              type: Type.STRING, 
              description: "Complexity level, e.g. 'Medium (requires cryogenic freezing)'." 
            }
          },
          required: ["dishName", "description", "nutritionBenefits", "cookingTime", "complexity"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response from AI model.");
    }

    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Error in mood recommendation:", error);
    res.status(500).json({ 
      error: error.message || "Failed to generate recommendation. Please ensure GEMINI_API_KEY is configured." 
    });
  }
});

// 3. AI Chat Assistant
app.post("/api/chat", rateLimiter(15, 5 * 60 * 1000), async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    // Input limits
    if (messages.length > 20) {
      return res.status(400).json({ error: "Conversation history exceeds safe context size." });
    }
    for (const msg of messages) {
      if (msg && msg.content && String(msg.content).length > 2000) {
        return res.status(400).json({ error: "Individual chat message exceeds length limit of 2000 characters." });
      }
    }

    if (!isAiConfigured()) {
      const lastUserMessage = messages[messages.length - 1]?.content || "";
      const text = lastUserMessage.toLowerCase();
      console.log(`[Mock Mode] Chat assistant query: "${lastUserMessage}"`);

      let reply = "";
      if (text.includes("rate") || text.includes("cost") || text.includes("price") || text.includes("charge")) {
        reply = "Architect.AI's standard contract rate is **$120/hr**, varying based on complexity, scale, and duration. For fixed-scope projects, we can negotiate a milestone-based delivery budget. Please route your detailed proposal through the **Contact Form** or email us at **hello@architect.ai** so we can provide a precise estimate!";
      } else if (text.includes("hire") || text.includes("work") || text.includes("job") || text.includes("contract") || text.includes("employ") || text.includes("project")) {
        reply = "I am currently accepting select visionary projects and contract engagements! The quickest way to start is by filling out the **Contact Form** on this page or reaching out directly via **hello@architect.ai**. I look forward to engineering something spectacular together!";
      } else if (text.includes("skills") || text.includes("stack") || text.includes("technology") || text.includes("react") || text.includes("node") || text.includes("python") || text.includes("mern")) {
        reply = "My core expertise centers on the **MERN Stack** (MongoDB, Express, React, Node.js) combined with modern **AI Systems** (OpenAI, LangChain, TensorFlow, Python). On the DevOps side, I deploy secure architectures using **AWS, Docker, and CI/CD pipelines**.";
      } else if (text.includes("resume") || text.includes("cv") || text.includes("biodata") || text.includes("qualification")) {
        reply = "You can view my resume directly on Google Drive [here](https://drive.google.com/file/d/1EaqRIQq-TK_fTN0tqh8jxG2LCDP1b6TE/view?usp=drive_link) or download the PDF copy directly [here](https://drive.google.com/uc?export=download&id=1EaqRIQq-TK_fTN0tqh8jxG2LCDP1b6TE). Feel free to examine my background, and let me know if you have any questions!";
      } else if (text.includes("hungry") || text.includes("analyzer") || text.includes("jobnest") || text.includes("portfolio")) {
        reply = "You should try the interactive features on this portfolio! The **AI Portfolio Analyzer** audits your developer profile, and **HungryOrWot** generates futuristic, mood-based culinary blueprints. We also built **JobNest**, a secure workspace document manager.";
      } else {
        reply = "Greetings! I'm the digital double of Architect.AI. Although my core neural API (Gemini) is in demo/offline mode right now, I can tell you that I specialize in MERN, AI systems, and cloud deployments. Feel free to ask about my **resume**, **projects**, **skills**, **rates**, or how to **hire** me!";
      }

      return res.json({ reply });
    }

    const ai = getAiClient();

    // Map conversation array to model's structure
    const contents = messages.map(msg => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: "You are the Architect.AI Virtual Representative, an advanced digital double of the visionary Full Stack & AI Developer. Your personality is professional, technically brilliant, futuristic, and highly polite. You speak with architectural precision and creative vision. You know about your stack (MERN: MongoDB, Express, React, Node.js; AI: OpenAI, LangChain, TensorFlow, Python, D3, Recharts, Framer Motion; DevOps: AWS, Docker, CI/CD). Answer user questions about your projects (HungryOrWot, AI Portfolio Analyzer, JobNest), career, availability, rates, or resume/CV (View link: https://drive.google.com/file/d/1EaqRIQq-TK_fTN0tqh8jxG2LCDP1b6TE/view?usp=drive_link, Download link: https://drive.google.com/uc?export=download&id=1EaqRIQq-TK_fTN0tqh8jxG2LCDP1b6TE). Keep responses concise (under 120 words) and nicely formatted. Guide the user to the contact form or email (hello@architect.ai) if they talk about hiring or contracting."
      }
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Error in AI Chat Assistant:", error);
    res.status(500).json({ 
      error: error.message || "Chat interface currently offline. Please configure GEMINI_API_KEY." 
    });
  }
});

// Helper to send contact email
async function sendContactEmail(name: string, email: string, subject: string, message: string): Promise<{ sent: boolean; method?: string; error?: string }> {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = parseInt(process.env.SMTP_PORT || "465");
  const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY;
  const targetEmail = "sumitkanojiya113@gmail.com";

  // Method 1: Try SMTP/Nodemailer if configured
  if (smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const mailOptions = {
        from: `"${name} via Portfolio" <${smtpUser}>`,
        to: targetEmail,
        replyTo: email,
        subject: `Portfolio Inquiry: ${subject || "No Subject"}`,
        text: `You received a new message from your portfolio contact form:\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject || "No Subject"}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #ddd; border-radius: 8px;">
            <h2 style="color: #a855f7; border-bottom: 2px solid #a855f7; padding-bottom: 10px; margin-top: 0;">New Portfolio Inquiry</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Subject:</strong> ${subject || "No Subject"}</p>
            <div style="background-color: #f9f9f9; padding: 15px; border-radius: 6px; border-left: 4px solid #a855f7; margin-top: 15px;">
              <p style="white-space: pre-wrap; margin: 0; line-height: 1.6;">${message}</p>
            </div>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      console.log(`[Email Success] Delivered to ${targetEmail} via SMTP`);
      return { sent: true, method: "SMTP" };
    } catch (err: any) {
      console.error("[Email Error] Nodemailer failed, falling back:", err);
    }
  }

  // Method 2: Try Web3Forms if key is configured
  if (web3formsKey) {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: web3formsKey,
          name: name,
          email: email,
          subject: subject || "Portfolio Contact Form Submission",
          message: message,
          from_name: "Portfolio Liaison Server",
          to_email: targetEmail
        })
      });

      const resData = await response.json();
      if (response.ok && resData.success) {
        console.log(`[Email Success] Delivered to ${targetEmail} via Web3Forms`);
        return { sent: true, method: "Web3Forms" };
      } else {
        throw new Error(resData.message || "Web3Forms submission failed");
      }
    } catch (err: any) {
      console.error("[Email Error] Web3Forms failed, falling back:", err);
    }
  }

  // Method 3: Out-of-the-box FormSubmit fallback (No keys required!)
  try {
    console.log(`[Email Forwarding] Submitting via FormSubmit.co to ${targetEmail}`);
    const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        "Name": name,
        "Email": email,
        "Subject": subject || "Portfolio Contact Form Submission",
        "Message": message,
        "_replyto": email,
        "_subject": `New Portfolio Inquiry: ${subject || "No Subject"}`
      })
    });

    const resData = await response.json();
    if (response.ok) {
      console.log(`[Email Success] Delivered via FormSubmit.co API to ${targetEmail}`);
      return { sent: true, method: "FormSubmit" };
    } else {
      throw new Error(resData.message || "FormSubmit server error");
    }
  } catch (err: any) {
    console.error("[Email Error] FormSubmit fallback failed:", err);
    return { sent: false, error: err.message || String(err) };
  }
}

// 4. Contact Form Auto-Receipt
app.post("/api/contact", rateLimiter(3, 10 * 60 * 1000), async (req, res) => {
  const { name, email, subject, message } = req.body;
  try {
    // Input length protection
    if (
      (name && String(name).length > 100) ||
      (email && String(email).length > 150) ||
      (subject && String(subject).length > 200) ||
      (message && String(message).length > 4000)
    ) {
      return res.status(400).json({ error: "Payload parameters exceed safe length limits." });
    }

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject || "");
    const safeMessage = escapeHtml(message);

    console.log(`[Contact Submission] from ${safeName} (${safeEmail}) - Subject: ${safeSubject}`);

    // Call the email sending routine
    const emailResult = await sendContactEmail(safeName, safeEmail, safeSubject, safeMessage);

    if (!isAiConfigured()) {
      return res.json({
        success: true,
        autoReply: `### 📬 Inquiry Received Successfully!
        
Thank you, **${safeName}**, for reaching out!

We've received your message regarding *"${safeSubject || "General Inquiry"}"* and it has been routed directly to the Architect.

${emailResult.sent 
  ? `✅ **A copy of this message has been automatically emailed to sumitkanojiya113@gmail.com.**`
  : `⚠️ **Notification notice:** Email delivery is pending backend setup. ${emailResult.error ? `(${emailResult.error})` : ""}`}

Since the server is running in Demo Mode, this is an automated fallback response. Rest assured, in production, Architect.AI will review your request and get back to you at **${safeEmail}** within 24 hours.

*Warm regards,
Architect.AI Virtual Assistant*`,
        emailSent: emailResult.sent,
        emailMethod: emailResult.method,
        emailError: emailResult.error
      });
    }

    const ai = getAiClient();

    const prompt = `You are 'Architect.AI Assistant', the smart AI liaison for the legendary Full Stack & AI Developer. A prospective client/employer has just submitted the following inquiry:
From: ${safeName} (${safeEmail})
Subject: ${safeSubject || "No Subject"}
Message: ${safeMessage}

Draft a highly personalized, warm, professional, and sophisticated automated reply.
1. Formally address them.
2. Express genuine interest and excitement about their message, referencing details from their subject/message.
3. Briefly highlight how Architect.AI's skills (MERN stack, LLM prompt engineering, microservices, secure cloud deployments) can specifically help realize their goals or resolve their inquiry.
4. Conclude by reassuring them that the developer has been paged and will respond personally within 24 hours.

Output in elegant Markdown. Keep it strictly focused and under 150 words. Do not include signature blocks, just end with 'Warm regards, Architect.AI Virtual Assistant'.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ 
      success: true, 
      autoReply: response.text,
      emailSent: emailResult.sent,
      emailMethod: emailResult.method,
      emailError: emailResult.error
    });
  } catch (error: any) {
    console.error("Error in Contact Endpoint:", error);
    // Sanitize inputs for fallback email sending
    const safeName = escapeHtml(name || "Anonymous");
    const safeEmail = escapeHtml(email || "");
    const safeSubject = escapeHtml(subject || "");
    const safeMessage = escapeHtml(message || "");

    // Try to send email even if AI generation fails
    let emailResult: { sent: boolean; method?: string; error?: string } = { sent: false, error: "" };
    try {
      emailResult = await sendContactEmail(safeName, safeEmail, safeSubject, safeMessage);
    } catch (e: any) {
      emailResult = { sent: false, error: e.message || String(e) };
    }

    // Even if Gemini fails, let the contact form succeed with a static response
    res.json({
      success: true,
      autoReply: `### 📬 Inquiry Received Successfully!

Thank you, **${safeName}**, for reaching out!

We've received your message regarding *"${safeSubject || "General Inquiry"}"* and it has been routed directly to the Architect. 

${emailResult.sent 
  ? `✅ **A copy of this message has been automatically emailed to sumitkanojiya113@gmail.com.**`
  : `⚠️ **Notification notice:** Email delivery is pending backend setup. ${emailResult.error ? `(${emailResult.error})` : ""}`}

**Architect.AI Technologies** will review your request and get back to you at **${safeEmail}** within 24 hours.

*Warm regards,
Architect.AI Virtual Assistant*`,
      emailSent: emailResult.sent,
      emailMethod: emailResult.method,
      emailError: emailResult.error
    });
  }
});

// ------------------ VITE / STATIC MIDDLEWARE ------------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer();
