/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import {
  TrendingUp,
  Sliders,
  DollarSign,
  AlertCircle,
  HelpCircle,
  Activity,
  Terminal as TerminalIcon,
  Bot,
  Zap,
  Globe,
  Database,
  RefreshCw,
  Clock,
  ArrowRight,
  User,
  Lock,
  UserPlus,
  Key,
  LogOut,
  FolderOpen,
  Trash2,
  FolderClosed,
  History,
  X,
  PlusCircle,
  Save,
  PenTool,
  CheckCircle2,
  FileSpreadsheet
} from "lucide-react";
import VentureChart from "./components/VentureChart";
import MarkdownView from "./components/MarkdownView";

// Profile & Account structures for simulated user verification
export interface UserProfile {
  email: string;
  fullName: string;
  username: string;
  role: string;       // e.g. "Venture Builder", "Angel Investor", "Principal Engineer"
  companyName: string; // e.g. "Decarbon Labs"
}

export interface UserAccount {
  profile: UserProfile;
  passwordHash: string; // Simulated password verification
}

export interface SavedVenture {
  id: string;
  title: string;
  timestamp: string;
  targetMarket: string;
  seedFunding: number;
  elevatorPitch: string;
  revenueProjections: number[];
  scores: {
    viability: number;
    marketFit: number;
    capitalEfficiency: number;
  };
  criticQuote: string;
  researchQuote: string;
  markdownReport: string;
}

interface PitchTemplate {
  industry: string;
  seed: number;
  pitch: string;
  description: string;
}

const TEMPLATES: PitchTemplate[] = [
  {
    industry: "SaaS",
    seed: 250000,
    pitch: "We are building CarbonLedger, a B2B SaaS platform that automatically calculates enterprise supply chain carbon footprints and connects directly to vetted offset markets to buy offsets in a single click with zero agency commissions.",
    description: "Decarbonization Offset SaaS"
  },
  {
    industry: "CleanTech",
    seed: 750000,
    pitch: "HelioVolt builds ultra-efficient, transparent double-pane solar windows for commercial high-rises. These panels capture both direct sunlight and UV glare, converting entire glass-facade skyscrapers into independent green microgrid power stations.",
    description: "Skyscraper Kinetic Window Grid"
  },
  {
    industry: "BioTech",
    seed: 950000,
    pitch: "PathoScan is developing a hand-held, fully micro-fluidic testing cartridge. By executing molecular genomic scanning under 8 minutes, it lets remote clinics diagnose multiple drug-resistant viral pathogen strains for less than $4 per test.",
    description: "Handheld Genomic Scanner"
  },
  {
    industry: "FinTech",
    seed: 150000,
    pitch: "TrustFlow uses zero-knowledge machine learning to verify cross-border enterprise invoice authenticity. It instantly detects duplication, fraud, and mispricing without disclosing private company financials, saving millions in manual audits.",
    description: "ZKP Fraud Detection Network"
  },
  {
    industry: "Retail",
    seed: 80000,
    pitch: "LoopStyle is a high-end, closed-loop clothing membership service. We ship curated, premium designer wardrobes to professional young women, manage full non-toxic ozone laundry, and upcycle decommissioned fabrics into new private label lines.",
    description: "Subscription Couture Upcycler"
  },
  {
    industry: "E-commerce",
    seed: 120000,
    pitch: "ReCart is a decentralized hyper-local e-comm logistics workspace. We aggregate returns from multiple digital brands in regional hubs, using empty cargo space in commuter transit vehicles to decrease return dispatch charges by 42%.",
    description: "Collaborative Logistics Hub"
  },
  {
    industry: "AI/ML",
    seed: 450000,
    pitch: "SentientQuery is a zero-leakage enterprise AI query pipeline. It compiles and queries multi-million row structural or document databases inside on-premise memory environments, supplying sub-second verified semantic search answers safely.",
    description: "On-Premise Enterprise LLM Agent"
  },
  {
    industry: "Gaming",
    seed: 350000,
    pitch: "VoxelVerse is a procedural voxel sandbox engine allowing gamers to render rich quest branches, dynamically voiced NPCs, and customized dungeons. It uses compact, local neural networks that operate native on standard laptop graphics cards.",
    description: "Procedural Local generative RPG"
  },
  {
    industry: "EdTech",
    seed: 90000,
    pitch: "SocraticMind analyzes calculus and math conceptual bottlenecks by tracking live student cursor scratchpad coordinates. It auto-generates custom workbook pages targeting personalized pain points instead of repeating generic lessons.",
    description: "Adaptive Cognitive Calculus Tutor"
  },
  {
    industry: "Healthcare",
    seed: 800000,
    pitch: "CardioPulse leverages skin-contact microphone patches to listen for valve murmur abnormalities continuously. Our sequence learning layer diagnoses heart failure anomalies up to 48 hours before physiological warning indicators occur.",
    description: "Predictive wearable cardiac patch"
  }
];

function runLocalSimulationOnClient(targetMarket: string, seedFunding: number, elevatorPitch: string) {
  const pitchLength = elevatorPitch.trim().length;
  const seedInK = seedFunding / 1000;
  
  const hasAI = /ai|ml|learning|model|neural/i.test(elevatorPitch);
  const hasSaaS = /saas|b2b|platform|cloud|subscription/i.test(elevatorPitch);
  const hasSecurity = /secure|security|privacy|audit/i.test(elevatorPitch);
  
  let viability = 65;
  let marketFit = 60;
  let capitalEfficiency = 70;
  
  if (pitchLength > 100) viability += 5;
  if (pitchLength > 200) viability += 5;
  if (hasAI) { viability += 5; marketFit += 8; }
  if (hasSaaS) { capitalEfficiency += 10; marketFit += 5; }
  if (hasSecurity) { viability += 4; capitalEfficiency -= 5; }
  
  if (seedFunding < 100000) {
    capitalEfficiency += 8;
    viability -= 5;
  } else if (seedFunding > 750000) {
    capitalEfficiency -= 10;
    viability += 8;
  }
  
  viability = Math.max(40, Math.min(98, viability));
  marketFit = Math.max(40, Math.min(98, marketFit));
  capitalEfficiency = Math.max(40, Math.min(98, capitalEfficiency));
  
  const baseYear1 = Math.round(seedInK * 0.4);
  const year1 = Math.max(50, baseYear1);
  const year2 = Math.round(year1 * (1 + marketFit / 100));
  const year3 = Math.round(year2 * (1 + viability / 100));
  const year4 = Math.round(year3 * 1.5);
  const year5 = Math.round(year4 * 1.8);
  const revenueProjections = [year1, year2, year3, year4, year5];
  
  const criticQuotes = [
    `"At custom seed of $${seedFunding.toLocaleString()}, you face a massive CAC wall; unless you achieve organic enterprise virality in the ${targetMarket} sector, you'll reach terminal velocity sooner than you think."`,
    `"This pitch targets ${targetMarket} without spelling out your proprietary moat; your $${seedFunding.toLocaleString()} seed is merely research funding unless sales processes start on Day 1."`,
    `"I see a classic capital-efficiency trap in this ${targetMarket} model—you are building a complicated platform but your elevator pitch lacks a direct, high-value monetization trigger."`
  ];
  const criticQuote = criticQuotes[Math.abs(elevatorPitch.length) % criticQuotes.length];
  
  const researchQuotes = [
    `"The ${targetMarket} sector demonstrates a 23.4% YoY enterprise adaptation rate, highlighting clear segment demand, though local customer acquisition costs average $4,200 per seat."`,
    `"Macroeconomic benchmarks indicate that seed-stage startups utilizing $${seedFunding.toLocaleString()} in ${targetMarket} achieve run-rates within 14 months, provided integration cycles remain under 30 days."`,
    `"Recent industry consensus suggests that ${targetMarket} projects leveraging customized AI or ZK workflows report 4.5x higher contract values compared to legacy solutions."`
  ];
  const researchQuote = researchQuotes[Math.abs(seedFunding + elevatorPitch.length) % researchQuotes.length];
  
  const markdownReport = `# Executive Intel & Synthesis (Client Sandbox Fallback)
This strategic formulation sandbox has compiled a multi-perspective architectural review directly within your browser.

> 💡 **Client-Side Simulation Fallback**: This application is running in a serverless/static environment (such as GitHub Pages or a static host). All assessments and 5-Year projections are dynamically compiled client-side entirely for free!

## Critical VC Audit
* **Runway Longevity**: At $${seedFunding.toLocaleString()}, your burn rate is key. If your team consumes over $25k/month in overhead, your runway is capped at 10-12 months.
* **Proprietary Moat**: Defensibility is weak. Incumbents can replicate basic integrations quickly-you must lock down early platform patents or enterprise-level SLA agreements.
* **Capital Risk**: ${criticQuote}

## Market Viability & competitive analysis
* **Macro Dynamics**: The ${targetMarket} sector shows immense scale potential, yet requires high trust and low implementation friction.
* **Growth Benchmark**: Startups with similar starting capital demonstrate a median valuation bump of 2.8x during Series A, if they secure at least 3 active pilot projects in month 6.
* **Metric Trajectory**: ${researchQuote}

## Master Strategic Playbook (recommendations)
1. **Reduce Non-Core Expenditures**: Do not hire secondary developers for full-stack build frameworks until product-market fit metrics are proven.
2. **Launch High-Value Pilots**: Focus exclusive effort on securing 2 or 3 local validation pilots within the next 45 days to cement early viability score.
3. **Optimized Burn Margin**: Target a monthly capital deployment ceiling of 8.5% of total seed capital to extend your strategic validation window up to 18 months.
`;

  return {
    success: true,
    data: {
      markdownReport,
      revenueProjections,
      scores: {
        viability,
        marketFit,
        capitalEfficiency,
      },
      criticQuote,
      researchQuote,
    }
  };
}

export default function App() {
  // Input Form State
  const [targetMarket, setTargetMarket] = useState("SaaS");
  const [seedFunding, setSeedFunding] = useState(250000);
  const [elevatorPitch, setElevatorPitch] = useState(TEMPLATES[0].pitch);

  // Simulation Results state
  const [simulationResult, setSimulationResult] = useState({
    markdownReport: `# Welcome to AI Venture Architect & Business Simulator\n\nThis sandbox simulates real-world venture capital screening and structural market surveys inside a telemetry control terminal.\n\n### How to Run Simulation:\n1. Choose your **Target Market segment** using the drop-down on the left panel.\n2. Adjust your stage capital bounds with the **Initial Seed Funding** range slider.\n3. Compose or edit your **Elevator Pitch** text area.\n4. You can also click any of the **Quick Sector Samples** to auto-load pre-written templates.\n5. Click **Simulate Market Reaction** to trigger our critic neural synapses.`,
    revenueProjections: [45, 130, 320, 780, 1900],
    scores: {
      viability: 65,
      marketFit: 70,
      capitalEfficiency: 60
    },
    criticQuote: "Pitches are easy. Unit economics and actual client validation are hard. Show me the real hook.",
    researchQuote: "High CAGR segments such as B2B SaaS and CleanTech demonstrate massive enterprise appetite under current benchmarks."
  });

  // App UI State
  const [isLoading, setIsLoading] = useState(false);
  const [statusLog, setStatusLog] = useState<string[]>([
    "[SYS INIT] System initialized. Core agent libraries ready.",
    "[SYS INIT] Default hypothetical historical projections loaded successfully."
  ]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState("");

  const terminalEndRef = useRef<HTMLDivElement | null>(null);

  // Helper to add lines to status command logs
  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setStatusLog((prev) => [...prev, `[${timestamp}] ${message}`]);
  };

  // Scroll to bottom of terminal log window whenever logs update
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [statusLog]);

  // Load a quick template inside parameters form and auto-trigger immediate simulation
  const applyTemplate = (tpl: PitchTemplate) => {
    setTargetMarket(tpl.industry);
    setSeedFunding(tpl.seed);
    setElevatorPitch(tpl.pitch);
    setErrorMsg(null);

    // Add visual feedback
    addLog(`[ACTION] Loaded starter template for ${tpl.industry}: "${tpl.description}"`);
    
    // Auto trigger the simulation immediately with the template fields, avoiding stale React state latency!
    handleSimulate(tpl.industry, tpl.seed, tpl.pitch);
  };

  // --- Simulated Authentication & Saving States ---
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register" | "profile">("login");
  const [authForm, setAuthForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    username: "",
    companyName: "",
    role: "Venture Builder"
  });
  const [authError, setAuthError] = useState<string | null>(null);
  const [savedVentures, setSavedVentures] = useState<SavedVenture[]>([]);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [saveTitle, setSaveTitle] = useState("");

  // Sync System UTC Clock and load user session on mount
  useEffect(() => {
    const updateUTC = () => {
      const now = new Date();
      setCurrentTime(now.toISOString().replace("T", " ").substring(0, 19) + " UTC");
    };
    updateUTC();
    const interval = setInterval(updateUTC, 1000);

    // Boot authentic user state from localStorage
    try {
      const savedSession = localStorage.getItem("ai_venture_session");
      if (savedSession) {
        const profile = JSON.parse(savedSession) as UserProfile;
        setCurrentUser(profile);
        addLog(`[AUTH] Welcome back, ${profile.fullName}! Verified active session.`);
      } else {
        addLog(`[AUTH] Browsing workspace in offline guest mode.`);
      }
    } catch (e) {
      console.warn("Could not reload saved user session", e);
    }

    return () => clearInterval(interval);
  }, []);

  // Fetch or update saved simulations when active user logs in or out
  useEffect(() => {
    try {
      const userKey = currentUser ? currentUser.email : "guest_portfolio";
      const rawSims = localStorage.getItem(`ai_ventures_${userKey}`);
      if (rawSims) {
        setSavedVentures(JSON.parse(rawSims));
      } else {
        setSavedVentures([]);
      }
    } catch (e) {
      console.error("Could not fetch user projections portfolio", e);
    }
  }, [currentUser]);

  // Auth Action Handlers
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    const { email, password, confirmPassword, fullName, username, companyName, role } = authForm;

    if (!email || !password || !fullName || !username) {
      setAuthError("All standard registration fields are required.");
      return;
    }

    if (password !== confirmPassword) {
      setAuthError("Passwords do not match.");
      return;
    }

    if (password.length < 5) {
      setAuthError("Password must be at least 5 characters.");
      return;
    }

    try {
      const rawAccounts = localStorage.getItem("ai_venture_accounts");
      const accounts: Record<string, UserAccount> = rawAccounts ? JSON.parse(rawAccounts) : {};

      if (accounts[email.toLowerCase()]) {
        setAuthError("An account with this email already exists.");
        return;
      }

      const newProfile: UserProfile = {
        email: email.toLowerCase(),
        fullName,
        username,
        companyName: companyName || "Stealth Venture Labs",
        role: role || "Venture Builder"
      };

      accounts[email.toLowerCase()] = {
        profile: newProfile,
        passwordHash: password // Simulated secure store
      };

      localStorage.setItem("ai_venture_accounts", JSON.stringify(accounts));
      
      // Auto Sign-in
      localStorage.setItem("ai_venture_session", JSON.stringify(newProfile));
      setCurrentUser(newProfile);
      setIsAuthModalOpen(false);
      addLog(`[AUTH] Registered new account [${newProfile.username}] successfully.`);
      addLog(`[SYS] Assigned credential secure key matching token payload.`);

      // Reset form
      setAuthForm({
        email: "",
        password: "",
        confirmPassword: "",
        fullName: "",
        username: "",
        companyName: "",
        role: "Venture Builder"
      });
    } catch (err: any) {
      setAuthError("Could not write record to simulator accounts pool.");
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    const { email, password } = authForm;

    if (!email || !password) {
      setAuthError("Please input both account email and secret key passphrase.");
      return;
    }

    try {
      const rawAccounts = localStorage.getItem("ai_venture_accounts");
      const accounts: Record<string, UserAccount> = rawAccounts ? JSON.parse(rawAccounts) : {};

      const account = accounts[email.toLowerCase()];
      if (!account || account.passwordHash !== password) {
        setAuthError("Invalid credentials or incorrect passphrase token.");
        return;
      }

      localStorage.setItem("ai_venture_session", JSON.stringify(account.profile));
      setCurrentUser(account.profile);
      setIsAuthModalOpen(false);
      addLog(`[AUTH] Welcome, ${account.profile.fullName}! Synced project profile.`);

      // Reset form
      setAuthForm({
        email: "",
        password: "",
        confirmPassword: "",
        fullName: "",
        username: "",
        companyName: "",
        role: "Venture Builder"
      });
    } catch (err: any) {
      setAuthError("Authentication pool failed to parse records.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("ai_venture_session");
    setCurrentUser(null);
    addLog(`[AUTH] Session ended. Restoring public workspace.`);
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!currentUser) return;

    const { fullName, username, companyName, role } = authForm;

    if (!fullName || !username) {
      setAuthError("Full name and username of builder are required parameters.");
      return;
    }

    try {
      const rawAccounts = localStorage.getItem("ai_venture_accounts");
      const accounts: Record<string, UserAccount> = rawAccounts ? JSON.parse(rawAccounts) : {};

      const currentAccount = accounts[currentUser.email];
      if (!currentAccount) {
        setAuthError("Current user account error: Record missing.");
        return;
      }

      const updatedProfile: UserProfile = {
        ...currentUser,
        fullName,
        username,
        companyName: companyName || "Stealth Venture Labs",
        role: role || "Venture Builder"
      };

      currentAccount.profile = updatedProfile;
      accounts[currentUser.email] = currentAccount;

      localStorage.setItem("ai_venture_accounts", JSON.stringify(accounts));
      localStorage.setItem("ai_venture_session", JSON.stringify(updatedProfile));
      
      setCurrentUser(updatedProfile);
      setIsAuthModalOpen(false);
      addLog(`[AUTH] Profile parameters updated successfully [${updatedProfile.username}].`);
    } catch (err: any) {
      setAuthError("Failed to rewrite account details context.");
    }
  };

  const handleSaveSimulation = () => {
    if (!saveTitle.trim()) return;

    try {
      const userKey = currentUser ? currentUser.email : "guest_portfolio";
      const newVenture: SavedVenture = {
        id: Date.now().toString(),
        title: saveTitle.trim(),
        timestamp: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        targetMarket,
        seedFunding,
        elevatorPitch,
        revenueProjections: simulationResult.revenueProjections,
        scores: simulationResult.scores,
        criticQuote: simulationResult.criticQuote,
        researchQuote: simulationResult.researchQuote,
        markdownReport: simulationResult.markdownReport
      };

      const updated = [newVenture, ...savedVentures];
      localStorage.setItem(`ai_ventures_${userKey}`, JSON.stringify(updated));
      setSavedVentures(updated);
      setShowSaveDialog(false);
      setSaveTitle("");
      addLog(`[PORTFOLIO] Saved simulation snapshot: "${newVenture.title}" to database.`);
    } catch (e) {
      addLog(`[FATAL] Failed to save simulation profile to local workspace memory.`);
    }
  };

  const handleDeleteVenture = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering loaded selection click
    try {
      const userKey = currentUser ? currentUser.email : "guest_portfolio";
      const filtered = savedVentures.filter(item => item.id !== id);
      localStorage.setItem(`ai_ventures_${userKey}`, JSON.stringify(filtered));
      setSavedVentures(filtered);
      addLog(`[PORTFOLIO] Removed venture snapshots matching serial token.`);
    } catch (err) {
      addLog(`[FATAL] Transaction aborted: disk partition mismatch.`);
    }
  };

  const handleLoadVenture = (saved: SavedVenture) => {
    setTargetMarket(saved.targetMarket);
    setSeedFunding(saved.seedFunding);
    setElevatorPitch(saved.elevatorPitch);
    setSimulationResult({
      markdownReport: saved.markdownReport,
      revenueProjections: saved.revenueProjections,
      scores: saved.scores,
      criticQuote: saved.criticQuote,
      researchQuote: saved.researchQuote
    });
    addLog(`[RECALL] Synced parameters for loaded snapshot: "${saved.title}"`);
  };

  // Open appropriate Auth mode
  const openAuthMode = (mode: "login" | "register" | "profile") => {
    setAuthMode(mode);
    setAuthError(null);
    if (mode === "profile" && currentUser) {
      setAuthForm({
        email: currentUser.email,
        password: "",
        confirmPassword: "",
        fullName: currentUser.fullName,
        username: currentUser.username,
        companyName: currentUser.companyName,
        role: currentUser.role
      });
    } else {
      setAuthForm({
        email: "",
        password: "",
        confirmPassword: "",
        fullName: "",
        username: "",
        companyName: "",
        role: "Venture Builder"
      });
    }
    setIsAuthModalOpen(true);
  };

  // Run the multi-agent API simulation
  const handleSimulate = async (
    overrideMarket?: unknown,
    overrideSeed?: unknown,
    overridePitch?: unknown
  ) => {
    const market = typeof overrideMarket === "string" ? overrideMarket : targetMarket;
    const seed = typeof overrideSeed === "number" ? overrideSeed : seedFunding;
    const pitch = typeof overridePitch === "string" ? overridePitch : elevatorPitch;

    if (!pitch.trim() || pitch.length < 25) {
      setErrorMsg("Your Elevator Pitch is too short! Please draft at least 25 characters to let the agents analyze correctly.");
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setStatusLog([]);

    addLog(`[SIM START] Booting Venture Architecture Simulation workflow...`);
    addLog(`[CONFIG] INDUSTRY: ${market} | CAPITALIZATION: ${seed.toLocaleString()}`);
    addLog(`[SYS] Spinning up harsh "Venture Capitalist Critic" overlord network...`);

    // Simulated staggered logs while API runs
    const logIntervals = [
      setTimeout(() => addLog(`[VC CRITIC] Reading elevator pitch and scouting structural gaps...`), 1200),
      setTimeout(() => addLog(`[SYS] Spinning up data-driven "Market Researcher" agent...`), 2400),
      setTimeout(() => addLog(`[RESEARCHER] Mining comparative sector CAGR and entry barrier ratios...`), 3800),
      setTimeout(() => addLog(`[SYS] Recruiting Master Coordinator Agent to compile response schema...`), 5200),
      setTimeout(() => addLog(`[COORDINATOR] Calculating 5-Year revenue metrics and plotting custom JSON...`), 6500)
    ];

    try {
      let resJson: any = null;

      try {
        const response = await fetch("/api/simulate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            targetMarket: market,
            seedFunding: seed,
            elevatorPitch: pitch
          })
        });

        const contentType = response.headers.get("content-type") || "";
        if (!response.ok || !contentType.includes("application/json")) {
          throw new Error("Endpoint not returned or returned non-JSON.");
        }

        resJson = await response.json();
      } catch (innerErr) {
        // Fallback gracefully to the native client-side business engine! Perfect for static servers / GitHub Pages
        addLog(`[ACTION] Serverless/static host detected. Swapping to local browser business architect...`);
        resJson = runLocalSimulationOnClient(market, seed, pitch);
      }

      // Clear the fake log intervals since we got/are getting real data
      logIntervals.forEach((id) => clearTimeout(id));

      if (resJson && resJson.success && resJson.data) {
        setSimulationResult(resJson.data);
        addLog(`[SUCCESS] Master Coordinator synchronized reports successfully.`);
        addLog(`[SYS] VC memorable audit: "${resJson.data.criticQuote}"`);
        addLog(`[SYS] Researcher key insight: "${resJson.data.researchQuote}"`);
        addLog(`[SYS] 5-Year projections loaded: [${resJson.data.revenueProjections.map((v: number) => `$${v.toLocaleString()}k`).join(", ")}]`);
      } else {
        throw new Error("No payload parsed inside Coordinator agent output.");
      }
    } catch (err: any) {
      logIntervals.forEach((id) => clearTimeout(id));
      console.error(err);
      setErrorMsg(err?.message || "Simulation failed. Please verify server connection.");
      addLog(`[FATAL] Simulation crashed. Pipeline connection error.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans" id="app-root-frame">
      {/* Top Professional Header Bar */}
      <header className="border-b border-neutral-800 bg-neutral-900/60 backdrop-blur-md px-6 py-4 sticky top-0 z-40" id="main-header">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-500/10 border border-teal-500/30 rounded-lg flex items-center justify-center shrink-0">
              <Bot className="w-6 h-6 text-teal-400 animate-pulse-slow" />
            </div>
            <div>
              <h1 className="text-lg font-bold font-sans tracking-tight text-white flex items-center gap-2">
                AI Venture Architect <span className="text-xs bg-neutral-800 text-neutral-400 px-2 py-0.5 rounded border border-neutral-700">v2.5 Engine</span>
              </h1>
              <p className="text-xs text-neutral-400">Multi-Agent Business Simulator & Capital Projector</p>
            </div>
          </div>

          {/* Diagnostics and Dynamic Auth Controls */}
          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-xs text-neutral-400 font-mono">
            {currentUser ? (
              <div className="flex items-center gap-3 bg-neutral-900 border border-neutral-800 rounded-lg p-1.5 pl-3" id="active-user-widget">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-neutral-200 font-bold shrink-0">@{currentUser.username}</span>
                  <span className="text-neutral-500 text-[10px] hidden sm:inline">[{currentUser.role} @ {currentUser.companyName}]</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openAuthMode("profile")}
                    className="px-2 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded font-bold hover:text-white transition cursor-pointer"
                    title="Edit Profile Information"
                  >
                    Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="p-1 text-red-400 hover:text-red-300 hover:bg-red-950/40 rounded transition cursor-pointer"
                    title="Log Out of Account"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => openAuthMode("login")}
                className="flex items-center gap-2 px-3 py-1.5 bg-teal-500/10 border border-teal-500/30 text-teal-400 hover:bg-teal-500/20 rounded-lg font-sans font-semibold transition cursor-pointer"
                id="header-sign-in-button"
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In / Register</span>
              </button>
            )}

            <div className="hidden xl:flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-zinc-500" />
              <span>CORE: <strong className="text-emerald-400">ONLINE</strong></span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-zinc-500" />
              <span>{currentTime}</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-teal-500" />
              <span>SYNC_MODE: <strong className="text-teal-400">SERVER-SIDE</strong></span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6" id="dashboard-workspace">
        
        {/* Left Side: Control panel Inputs (columns 5) */}
        <section className="lg:col-span-5 flex flex-col gap-6" id="controls-panel">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-2xl flex flex-col flex-1 relative overflow-hidden">
            {/* Subtle glowing panel header */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500/40 via-transparent to-amber-500/40" />
            
            <div className="flex items-center gap-2 mb-4">
              <Sliders className="w-4 h-4 text-teal-400" />
              <h2 className="text-sm font-semibold tracking-wider text-neutral-300 uppercase font-mono">
                Simulation Variables
              </h2>
            </div>

            {/* ERROR BANNER */}
            {errorMsg && (
              <div className="mb-4 p-3.5 bg-red-950/40 border border-red-500/30 text-red-200 text-xs rounded-lg flex items-start gap-2.5 animate-fadeIn" id="ui-error-banner">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold mb-1">Architect pipeline halted:</p>
                  <p className="text-red-300 leading-relaxed font-mono">{errorMsg}</p>
                  {errorMsg.includes("GEMINI_API_KEY") && (
                    <p className="mt-2 text-neutral-400 font-sans">
                      Tip: Navigate to the <strong className="text-white">Secrets panel</strong> in the AI Studio sidebar, add <strong className="text-teal-300">GEMINI_API_KEY</strong> with your real key, and retry!
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Target Market Dropdown */}
            <div className="space-y-2 mb-4" id="market-input-group">
              <label className="block text-xs font-medium text-neutral-400 uppercase tracking-widest font-mono">
                1. Target Market Industry
              </label>
              <div className="relative">
                <select
                  value={targetMarket}
                  onChange={(e) => setTargetMarket(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/35 text-white text-sm px-4 py-3 rounded-lg focus:outline-none transition appearance-none cursor-pointer font-sans"
                  id="target-market-select"
                >
                  <option value="SaaS">SaaS (Software-as-a-Service)</option>
                  <option value="CleanTech">CleanTech (Sustainable energy & materials)</option>
                  <option value="BioTech">BioTech (Biological therapeutics & diagnostics)</option>
                  <option value="FinTech">FinTech (Financial technology & cryptography)</option>
                  <option value="Retail">Retail (Direct to consumer & digital commerce)</option>
                  <option value="E-commerce">E-commerce (Decentralized retail & marketplace logistics)</option>
                  <option value="AI/ML">AI/ML (Machine learning pipelines & agent systems)</option>
                  <option value="Gaming">Gaming (Procedural generation & engine technology)</option>
                  <option value="EdTech">EdTech (Adaptive digital tutoring & geometry algorithms)</option>
                  <option value="Healthcare">Healthcare (Predictive diagnostics & digital acoustics)</option>
                </select>
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-zinc-500">
                  <ChevronDownIcon />
                </div>
              </div>
            </div>

            {/* Seed Funding Slider */}
            <div className="space-y-3 mb-5" id="funding-input-group">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-neutral-400">
                <span>2. Initial Seed Funding</span>
                <span className="text-teal-400 bg-teal-950/60 border border-teal-800/40 px-2 py-0.5 rounded font-bold text-sm">
                  ${(seedFunding / 1000).toFixed(0)}k
                </span>
              </div>
              <input
                type="range"
                min="10000"
                max="1000000"
                step="5000"
                value={seedFunding}
                onChange={(e) => setSeedFunding(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-teal-500"
                id="seed-funding-slider"
              />
              <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono">
                <span>$10k (Bootstrap Limit)</span>
                <span>$1M (VC Capital Bound)</span>
              </div>
            </div>

            {/* Elevator Pitch Textbox */}
            <div className="space-y-2 mb-4 flex-1 flex flex-col" id="pitch-input-group">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-neutral-400">
                <span>3. Elevator Pitch</span>
                <span className="text-neutral-500 text-[10px]">
                  {elevatorPitch.length} chars (min 25)
                </span>
              </div>
              <textarea
                value={elevatorPitch}
                onChange={(e) => setElevatorPitch(e.target.value)}
                placeholder="Draft your disruptive business model pitch here..."
                className="w-full flex-1 bg-neutral-950 border border-neutral-800 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/35 text-white text-sm px-4 py-3 rounded-lg focus:outline-none transition resize-none min-h-[140px] leading-relaxed"
                id="elevator-pitch-textarea"
              />
            </div>

            {/* Quick Templates Panel */}
            <div className="mb-6 space-y-2" id="templates-panel">
              <div className="flex items-center gap-1.5 text-[11px] text-neutral-400 uppercase tracking-widest font-mono">
                <Zap className="w-3 h-3 text-amber-500" />
                <span>Select Quick Sector Samples</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                {TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.industry}
                    onClick={() => applyTemplate(tpl)}
                    className={`text-left p-2.5 rounded-lg border text-xs transition-all duration-150 cursor-pointer ${
                      targetMarket === tpl.industry
                        ? "bg-teal-950/45 border-teal-500/50 text-teal-300"
                        : "bg-neutral-950/70 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200"
                    }`}
                  >
                    <div className="font-bold flex items-center justify-between">
                      {tpl.industry}
                      {targetMarket === tpl.industry && (
                        <span className="w-1.5 h-1.5 bg-teal-400 rounded-full" />
                      )}
                    </div>
                    <div className="truncate text-[10px] text-neutral-500 mt-0.5">
                      {tpl.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Simulation Button */}
            <button
              onClick={handleSimulate}
              disabled={isLoading}
              className={`w-full py-3.5 px-6 rounded-xl font-bold font-sans tracking-wide text-sm flex items-center justify-center gap-3 transition-all duration-200 cursor-pointer shadow-lg ${
                isLoading
                  ? "bg-neutral-800 text-zinc-500 border border-zinc-700 cursor-not-allowed"
                  : "bg-teal-500 text-neutral-950 hover:bg-teal-400 active:scale-[0.98] hover:shadow-teal-500/10 focus:ring-2 focus:ring-teal-500/50"
              }`}
              id="simulate-reaction-button"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-teal-500" />
                  <span className="animate-pulse">Architecting Synapses...</span>
                </>
              ) : (
                <>
                  <Activity className="w-4 h-4" />
                  <span>Simulate Market Reaction</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* SAVED PORTFOLIO CARD */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-2xl flex flex-col relative overflow-hidden" id="saved-portfolio-card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-teal-400" />
                <h3 className="text-sm font-semibold tracking-wider text-neutral-300 uppercase font-mono">
                  Venture Portfolio Snapshots
                </h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-neutral-950 rounded border border-neutral-800 text-neutral-400">
                {savedVentures.length} Saved
              </span>
            </div>

            {/* Save Current Simulation Snapshot */}
            <div className="mb-4">
              {showSaveDialog ? (
                <div className="p-3 bg-neutral-950 rounded-lg border border-teal-500/30 space-y-2 animate-fadeIn" id="save-prompt-box">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400">Assign Snapshot Name:</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={saveTitle}
                      onChange={(e) => setSaveTitle(e.target.value)}
                      placeholder="e.g., SaaS CarbonLedger v2"
                      className="flex-1 bg-neutral-900 border border-neutral-800 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/35 text-white text-xs px-3 py-2 rounded focus:outline-none"
                    />
                    <button
                      onClick={handleSaveSimulation}
                      className="px-3 py-1 bg-teal-500 hover:bg-teal-400 text-neutral-950 font-bold rounded text-xs transition cursor-pointer"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => { setShowSaveDialog(false); setSaveTitle(""); }}
                      className="p-1.5 text-zinc-400 hover:text-white hover:bg-neutral-800 rounded transition cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setSaveTitle(`${targetMarket} Prototype - ${(seedFunding / 1000).toFixed(0)}k`);
                    setShowSaveDialog(true);
                  }}
                  className="w-full py-2.5 px-3 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 rounded-lg font-sans text-xs flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5 text-teal-400" />
                  <span>Save Current Simulation Draft</span>
                </button>
              )}
            </div>

            {savedVentures.length === 0 ? (
              <div className="text-center py-6 px-4 bg-neutral-950/40 rounded-lg border border-dashed border-neutral-800" id="portfolio-empty-placeholder">
                <FolderClosed className="w-8 h-8 text-neutral-700 mx-auto mb-2" />
                <p className="text-xs text-neutral-400 font-medium font-sans">No venture snapshots archived yet.</p>
                <p className="text-[10px] text-neutral-500 leading-normal mt-1 max-w-[240px] mx-auto font-sans">
                  Configure parameters and click the button above to archive simulation snapshots.
                </p>
                {!currentUser && (
                  <button
                    onClick={() => openAuthMode("login")}
                    className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold text-teal-400 hover:text-teal-300 transition cursor-pointer"
                  >
                    <UserPlus className="w-3 h-3" />
                    <span>Sign up to isolate portfolio vault</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1" id="portfolio-list">
                {savedVentures.map((saved) => (
                  <div
                    key={saved.id}
                    onClick={() => handleLoadVenture(saved)}
                    className="p-2.5 bg-neutral-950 hover:bg-neutral-900 border border-neutral-800/80 rounded-lg flex items-center justify-between text-left transition duration-150 cursor-pointer group"
                  >
                    <div className="truncate pr-2">
                      <div className="font-bold text-xs text-neutral-200 group-hover:text-teal-400 truncate transition">
                        {saved.title}
                      </div>
                      <div className="flex items-center gap-2 text-[9px] text-zinc-500 font-mono mt-0.5">
                        <span>{saved.targetMarket}</span>
                        <span>•</span>
                        <span>${(saved.seedFunding / 1000).toFixed(0)}k Seed</span>
                        <span>•</span>
                        <span>{saved.timestamp}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className="text-[10px] font-mono font-bold text-teal-500 bg-teal-950/40 border border-teal-950/80 px-1.5 py-0.5 rounded">
                        {saved.scores.viability || 0}%
                      </div>
                      <button
                        onClick={(e) => handleDeleteVenture(saved.id, e)}
                        className="p-1 hover:text-red-400 hover:bg-red-950/20 text-neutral-600 rounded transition cursor-pointer"
                        title="Delete saved configuration"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Right Side: Displays & Charts (columns 7) */}
        <section className="lg:col-span-7 flex flex-col gap-6" id="visualizers-panel">
          
          {/* Top Card: Interactive Revenue Projections Line Graph */}
          <article className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-2xl flex flex-col flex-1 min-h-[300px]" id="revenue-graph-card">
            
            {/* Visual Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-teal-400" />
                <h3 className="text-sm font-semibold tracking-wider text-neutral-300 uppercase font-mono">
                  5-Year Revenue Projections
                </h3>
              </div>
              <p className="text-[10px] text-neutral-400 font-mono bg-neutral-950 px-2 py-1 rounded border border-neutral-800">
                Segment: <span className="text-teal-400 font-bold">{targetMarket}</span>
              </p>
            </div>

            {/* Chart Graphic Area */}
            <div className="flex-1 min-h-[220px]" id="chart-viewport">
              <VentureChart projections={simulationResult.revenueProjections} />
            </div>

            {/* Bottom Mini Metrics bar next to graph */}
            <div className="grid grid-cols-3 gap-3 pt-4 mt-2 border-t border-neutral-800/60 text-center" id="metrics-scores">
              
              <div className="bg-neutral-950/60 p-2.5 rounded-lg border border-neutral-800/40">
                <span className="block text-[10px] uppercase font-mono text-zinc-500 tracking-wider">Viability</span>
                <span className="block text-base font-bold font-mono text-teal-400 mt-0.5">
                  {simulationResult.scores.viability || 0}%
                </span>
                <div className="w-full bg-neutral-800 h-1 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="bg-teal-500 h-1"
                    style={{ width: `${simulationResult.scores.viability || 0}%` }}
                  />
                </div>
              </div>

              <div className="bg-neutral-950/60 p-2.5 rounded-lg border border-neutral-800/40">
                <span className="block text-[10px] uppercase font-mono text-zinc-500 tracking-wider">Market Fit</span>
                <span className="block text-base font-bold font-mono text-amber-400 mt-0.5">
                  {simulationResult.scores.marketFit || 0}%
                </span>
                <div className="w-full bg-neutral-800 h-1 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="bg-amber-400 h-1"
                    style={{ width: `${simulationResult.scores.marketFit || 0}%` }}
                  />
                </div>
              </div>

              <div className="bg-neutral-950/60 p-2.5 rounded-lg border border-neutral-800/40">
                <span className="block text-[10px] uppercase font-mono text-zinc-500 tracking-wider">Capital Util</span>
                <span className="block text-base font-bold font-mono text-emerald-400 mt-0.5">
                  {simulationResult.scores.capitalEfficiency || 0}%
                </span>
                <div className="w-full bg-neutral-800 h-1 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="bg-emerald-400 h-1"
                    style={{ width: `${simulationResult.scores.capitalEfficiency || 0}%` }}
                  />
                </div>
              </div>

            </div>
          </article>

          {/* Bottom Card: Terminal Panel Console log & Report output */}
          <article className="bg-neutral-900 border border-neutral-800 rounded-xl shadow-2xl flex flex-col h-[340px] overflow-hidden" id="terminal-reporter-panel">
            {/* Terminal Window Chrome bar */}
            <div className="bg-neutral-950 px-4 py-2.5 flex items-center justify-between border-b border-neutral-800 select-none">
              <div className="flex items-center gap-1.5 pt-0.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 border border-red-600/30 inline-block block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-500 border border-amber-600/30 inline-block block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 border border-emerald-600/30 inline-block block" />
                <span className="text-[11px] font-mono text-zinc-500 ml-2">multi-agent-audit.sh</span>
              </div>
              <div className="flex items-center gap-2">
                <TerminalIcon className="w-3.5 h-3.5 text-zinc-500" />
                <span className="font-mono text-[10px] text-zinc-500">T_DEV_CONSOLE</span>
              </div>
            </div>

            {/* Split screen internally or Scrollable Container */}
            <div className="flex-1 overflow-y-auto p-4 bg-neutral-950/90 font-mono text-xs text-neutral-300 space-y-4" id="terminal-scroll-area">
              
              {/* Agent Log stream */}
              {statusLog.length > 0 && (
                <div className="space-y-1 text-zinc-400 border-b border-neutral-900 pb-3" id="terminal-live-logs">
                  {statusLog.map((logLine, idx) => {
                    let colorClass = "text-neutral-400";
                    if (logLine.includes("[SUCCESS]")) colorClass = "text-emerald-400 font-medium";
                    if (logLine.includes("[FATAL]")) colorClass = "text-red-400 font-bold";
                    if (logLine.includes("[VC CRITIC]")) colorClass = "text-rose-300";
                    if (logLine.includes("[RESEARCHER]")) colorClass = "text-amber-300";
                    if (logLine.includes("[ACTION]")) colorClass = "text-teal-400";
                    
                    return (
                      <div key={idx} className={`${colorClass} leading-relaxed`}>
                        {logLine}
                      </div>
                    );
                  })}
                  
                  {isLoading && (
                    <div className="text-teal-400 flex items-center gap-2 pt-1 font-bold animate-pulse" id="terminal-loader">
                      <span>_ PULLING API GRAPH SYNAPSES (RUNNING GEMINI SIMULATION)</span>
                      <span className="animate-ping block w-1.5 h-3 bg-teal-400" />
                    </div>
                  )}
                  <div ref={terminalEndRef} />
                </div>
              )}

              {/* Memory Quotes highlights from Agents */}
              {!isLoading && simulationResult.criticQuote && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3" id="agent-soundbites">
                  
                  <div className="bg-rose-950/20 border border-rose-900/30 p-3 rounded-lg flex items-start gap-2">
                    <span className="p-1 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded shrink-0 font-bold text-[10px]">
                      VC Audit
                    </span>
                    <div className="space-y-1">
                      <span className="block text-[11px] font-bold text-rose-300">Harsh VC critic:</span>
                      <p className="text-[11px] italic text-rose-200/80 leading-normal">
                        "{simulationResult.criticQuote}"
                      </p>
                    </div>
                  </div>

                  <div className="bg-amber-950/20 border border-amber-900/30 p-3 rounded-lg flex items-start gap-2">
                    <span className="p-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded shrink-0 font-bold text-[10px]">
                      MR Audit
                    </span>
                    <div className="space-y-1">
                      <span className="block text-[11px] font-bold text-amber-300">Market Analyst:</span>
                      <p className="text-[11px] italic text-amber-200/80 leading-normal">
                        "{simulationResult.researchQuote}"
                      </p>
                    </div>
                  </div>

                </div>
              )}

              {/* Blended Synthesis Output */}
              <div className="font-sans border-t border-neutral-900 pt-3" id="markdown-container">
                <MarkdownView text={simulationResult.markdownReport} />
              </div>

            </div>
          </article>

        </section>
      </main>

      {/* Footer credits bar */}
      <footer className="border-t border-neutral-900 bg-neutral-950 px-6 py-4 text-center text-[10px] text-neutral-500 font-mono tracking-wider" id="footer-panel">
        <p>AI VENTURE ARCHITECT • SANDBOX REVENUE PREDICTOR SECURED LAYER</p>
      </footer>

      {/* Simulated User Authentication & Profile Customizer Modal */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 bg-neutral-950/85 backdrop-blur-md flex items-center justify-center z-50 p-4 transition duration-300 animate-fadeIn" id="auth-modal-overlay">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl w-full max-w-md overflow-hidden relative shadow-2xl animate-scaleUp">
            {/* Subtle header accent glow */}
            <div className="h-1 bg-gradient-to-r from-teal-500 via-amber-500 to-emerald-500" />
            
            {/* Modal TOP bar */}
            <div className="border-b border-neutral-800 bg-neutral-950/40 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Key className="w-4 h-4 text-teal-400" />
                <h4 className="text-sm font-semibold tracking-wider text-neutral-300 uppercase font-mono">
                  {authMode === "login" && "Builder Login Synapse"}
                  {authMode === "register" && "Register Builder Credentials"}
                  {authMode === "profile" && "Configure Architect Profile"}
                </h4>
              </div>
              <button
                onClick={() => { setIsAuthModalOpen(false); setAuthError(null); }}
                className="text-zinc-500 hover:text-white hover:bg-neutral-800 p-1 rounded transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Auth forms area */}
            <form
              onSubmit={
                authMode === "login"
                  ? handleLogin
                  : authMode === "register"
                  ? handleRegister
                  : handleUpdateProfile
              }
              className="p-5 space-y-4"
              id="auth-form-body"
            >
              {/* Login / Register Toggle Tabs */}
              {authMode !== "profile" && (
                <div className="grid grid-cols-2 bg-neutral-950 p-1 rounded-lg border border-neutral-850/60 mb-2">
                  <button
                    type="button"
                    onClick={() => { setAuthMode("login"); setAuthError(null); }}
                    className={`py-1.5 text-xs font-semibold rounded-md transition duration-150 cursor-pointer ${
                      authMode === "login"
                        ? "bg-teal-500 text-neutral-950 font-bold"
                        : "text-neutral-400 hover:text-neutral-200"
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => { setAuthMode("register"); setAuthError(null); }}
                    className={`py-1.5 text-xs font-semibold rounded-md transition duration-150 cursor-pointer ${
                      authMode === "register"
                        ? "bg-teal-500 text-neutral-950 font-bold"
                        : "text-neutral-400 hover:text-neutral-200"
                    }`}
                  >
                    Register Account
                  </button>
                </div>
              )}

              {/* Form Validation errors */}
              {authError && (
                <div className="p-3 bg-red-950/40 border border-red-500/30 text-red-200 text-xs rounded-lg flex items-start gap-2.5 animate-fadeIn" id="auth-error-block">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <p className="leading-relaxed font-mono">{authError}</p>
                </div>
              )}

              {/* Email Address */}
              <div className="space-y-1">
                <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                  Secure Pass Email
                </label>
                <input
                  type="email"
                  required
                  disabled={authMode === "profile"}
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full bg-neutral-950 border border-neutral-800 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/35 text-white text-xs px-4 py-3 rounded-lg focus:outline-none transition disabled:opacity-50"
                />
              </div>

              {/* Passphrase selection (Only for Login & Register) */}
              {authMode !== "profile" && (
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                    Secret Key Password
                  </label>
                  <input
                    type="password"
                    required
                    value={authForm.password}
                    onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/35 text-white text-xs px-4 py-3 rounded-lg focus:outline-none transition"
                  />
                </div>
              )}

              {/* Confirm Passphrase (Only for Register) */}
              {authMode === "register" && (
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                    Confirm Secret Key
                  </label>
                  <input
                    type="password"
                    required
                    value={authForm.confirmPassword}
                    onChange={(e) => setAuthForm({ ...authForm, confirmPassword: e.target.value })}
                    placeholder="••••••••"
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/35 text-white text-xs px-4 py-3 rounded-lg focus:outline-none transition"
                  />
                </div>
              )}

              {/* PROFILE SUB-FIELDS (Only for Register & Profile editing) */}
              {authMode !== "login" && (
                <div className="space-y-4 pt-2 border-t border-neutral-800/60">
                  <div className="grid grid-cols-2 gap-3">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={authForm.fullName}
                        onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })}
                        placeholder="Dr. Evelyn Wright"
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/35 text-white text-xs px-4 py-3 rounded-lg focus:outline-none transition"
                      />
                    </div>

                    {/* Handle/Username */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                        Username
                      </label>
                      <input
                        type="text"
                        required
                        value={authForm.username}
                        onChange={(e) => setAuthForm({ ...authForm, username: e.target.value.replace(/\s+/g, '') })}
                        placeholder="evelyn"
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/35 text-white text-xs px-4 py-3 rounded-lg focus:outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Company Name */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                        Venture Organization
                      </label>
                      <input
                        type="text"
                        value={authForm.companyName}
                        onChange={(e) => setAuthForm({ ...authForm, companyName: e.target.value })}
                        placeholder="Stealth Labs"
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/35 text-white text-xs px-4 py-3 rounded-lg focus:outline-none transition"
                      />
                    </div>

                    {/* Role selector dropdown */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                        Corporate Role
                      </label>
                      <select
                        value={authForm.role}
                        onChange={(e) => setAuthForm({ ...authForm, role: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/35 text-white text-xs px-4 bg-neutral-950 py-3 rounded-lg focus:outline-none transition"
                      >
                        <option value="Venture Builder">Venture Builder</option>
                        <option value="Technical Founder">Technical Founder</option>
                        <option value="Angel Investor">Angel Investor</option>
                        <option value="Innovation Lead">Innovation Lead</option>
                        <option value="Managing Director">Managing Director</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* SUBMIT COMMAND BUTTON */}
              <button
                type="submit"
                className="w-full py-3 px-4 bg-teal-500 hover:bg-teal-400 text-neutral-950 font-bold rounded-lg text-xs tracking-wider uppercase transition cursor-pointer shadow-lg mt-3"
              >
                {authMode === "login" && "Establish Credentials Session"}
                {authMode === "register" && "Create Identity Record"}
                {authMode === "profile" && "Sync Profile Attributes"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Simple absolute SVG icons to avoid importing excess layout variables
function ChevronDownIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}
