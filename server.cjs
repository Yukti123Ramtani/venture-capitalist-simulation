var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3e3;
app.use(import_express.default.json());
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  try {
    return new import_genai.GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  } catch (err) {
    console.error("Failed to initialize Google GenAI SDK:", err);
    return null;
  }
}
app.post("/api/simulate", async (req, res) => {
  try {
    const { targetMarket, seedFunding, elevatorPitch } = req.body;
    if (!targetMarket || !seedFunding || !elevatorPitch) {
      return res.status(400).json({
        error: "Missing required fields: targetMarket, seedFunding, or elevatorPitch"
      });
    }
    const ai = getGeminiClient();
    if (!ai) {
      console.log("No GEMINI_API_KEY found. Operating in local sandbox simulation mode...");
      const pitchLength = elevatorPitch.trim().length;
      const seedInK = seedFunding / 1e3;
      const hasAI = /ai|ml|learning|model|neural/i.test(elevatorPitch);
      const hasSaaS = /saas|b2b|platform|cloud|subscription/i.test(elevatorPitch);
      const hasSecurity = /secure|security|privacy|audit/i.test(elevatorPitch);
      let viability = 65;
      let marketFit = 60;
      let capitalEfficiency = 70;
      if (pitchLength > 100) viability += 5;
      if (pitchLength > 200) viability += 5;
      if (hasAI) {
        viability += 5;
        marketFit += 8;
      }
      if (hasSaaS) {
        capitalEfficiency += 10;
        marketFit += 5;
      }
      if (hasSecurity) {
        viability += 4;
        capitalEfficiency -= 5;
      }
      if (seedFunding < 1e5) {
        capitalEfficiency += 8;
        viability -= 5;
      } else if (seedFunding > 75e4) {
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
        `"I see a classic capital-efficiency trap in this ${targetMarket} model\u2014you are building a complicated platform but your elevator pitch lacks a direct, high-value monetization trigger."`
      ];
      const criticQuote = criticQuotes[Math.abs(elevatorPitch.length) % criticQuotes.length];
      const researchQuotes = [
        `"The ${targetMarket} sector demonstrates a 23.4% YoY enterprise adaptation rate, highlighting clear segment demand, though local customer acquisition costs average $4,200 per seat."`,
        `"Macroeconomic benchmarks indicate that seed-stage startups utilizing $${seedFunding.toLocaleString()} in ${targetMarket} achieve run-rates within 14 months, provided integration cycles remain under 30 days."`,
        `"Recent industry consensus suggests that ${targetMarket} projects leveraging customized AI or ZK workflows report 4.5x higher contract values compared to legacy solutions."`
      ];
      const researchQuote = researchQuotes[Math.abs(seedFunding + elevatorPitch.length) % researchQuotes.length];
      const vcReport2 = `The Venture Capitalist Overlord Network has analyzed this ${targetMarket} proposal. At an initial capitalization of $${seedFunding.toLocaleString()}, the risk profile centers on your customer acquisition strategy. A high-level product with zero agency commission is attractive on paper, but your sales cycle could deplete your seed runway within 9-12 months. The proposed tech stack must demonstrate immediate defensibility or suffer fast-following replication by deep-pocketed incumbents. Highly recommended to pivot toward a strict, high-friction target segment where switching costs protect your margins.`;
      const researcherReport2 = `Detailed Market Study: ${targetMarket} Analysis. The target sector currently shows strong tailwinds, with CAGR projections exceeding 18.5%. However, capital efficiency is paramount. For a seed investment of $${seedFunding.toLocaleString()}, benchmark industry models suggest allocating at least 50% toward direct sales, leaving 50% for core platform stabilization. If execution occurs within remote hubs, margins will stay relatively high and guard against early-stage burn rate traps. Competitive differentiation will hinge on API onboarding elasticity and integration safety.`;
      const markdownReport = `# Executive Intel & Synthesis
This strategic formulation sandbox has compiled a multi-perspective architectural review under standard **Offline Sandbox Mode**.

> \u{1F4A1} **LLM Integration Setup**: If you would like to run live generative multi-agent analysis with customized creative feedback for each unique proposal, configure your \`GEMINI_API_KEY\` in the **Secrets/Settings panel** of AI Studio!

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
      return res.json({
        success: true,
        data: {
          markdownReport,
          revenueProjections,
          scores: {
            viability,
            marketFit,
            capitalEfficiency
          },
          criticQuote,
          researchQuote
        },
        rawAgentReports: {
          critic: vcReport2,
          researcher: researcherReport2
        }
      });
    }
    const fundingInK = seedFunding / 1e3;
    const vcPrompt = `
You are a harsh, critical, and brutally honest Venture Capitalist (VC) with years of experience at top-tier Silicon Valley firms. You analyze business pitches brutally, looking for fatal assumptions, scaling bottlenecks, market saturation, and unrealistic funding goals.

Analyze this proposal and write a direct, harsh, realistic, and highly critical feedback statement (approx 200-250 words). Focus strictly on what can go wrong, why it is likely unfundable right now, team/execution risks, and capital allocation errors.

PROPOSAL DETAILS:
- Target Market / Industry: ${targetMarket}
- Initial Seed Funding: $${seedFunding.toLocaleString()} (${fundingInK}k USD)
- Elevator Pitch: "${elevatorPitch}"

Be direct, raw, and highly opinionated. Avoid corporate fluff. Give it straight.
`;
    const researcherPrompt = `
You are a analytical, data-driven Market Research Analyst with deep industry expertise. You analyze business proposals objectively based on market trends, competitive landscaping, demand dynamics, and economic viability.

Analyze this proposal and write a structured, research-focused, and data-driven market response (approx 200-250 words). Outline customer behavior, barrier to entry, key competitors, growth potential, and industry benchmarks.

PROPOSAL DETAILS:
- Target Market / Industry: ${targetMarket}
- Initial Seed Funding: $${seedFunding.toLocaleString()} (${fundingInK}k USD)
- Elevator Pitch: "${elevatorPitch}"

State concrete trends and qualitative insights. Stay professional, objective, and analytical.
`;
    const [vcResponse, researcherResponse] = await Promise.all([
      ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: vcPrompt
      }),
      ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: researcherPrompt
      })
    ]).catch((err) => {
      console.error("Parallel generation failed:", err);
      throw new Error(`Failed to generate initial agent perspectives: ${err.message}`);
    });
    const vcReport = vcResponse.text || "No feedback generated.";
    const researcherReport = researcherResponse.text || "No insights generated.";
    const coordinatorPrompt = `
You are the Master Coordinator Agent of this business simulation sandbox.
Take the user's business proposal, the VC Critic's brutal assessment, and the Market Researcher's data-driven response to formulate a cohesive, multi-perspective strategic report.

Then, compute a 5-year revenue projection curve (Year 1 to Year 5, in thousands of USD).
- Projections should start around Year 1 (which would realistically scale with seed funding $${seedFunding.toLocaleString()}) and grow to Year 5.
- Scale the numbers dynamically: If the pitch is highly flawed, speculatively unfundable, or has poor market/funding alignment, the revenue projections must be humble, risky, or plateauing. If the pitch is strong, logical, and leverages funding efficiently, give it an inspiring but realistic growth curve.

Write a beautifully stylized Markdown report synthesizing everything under proper, well-spaced headers:
# Executive Intel & Synthesis
## Critical VC Audit
## Market Viability & competitive analysis
## Master Strategic Playbook (recommendations)

Format the entire payload in the requested JSON structure.

INPUT PITCH DETAILS:
- Target Market / Industry: ${targetMarket}
- Seed Funding: $${seedFunding.toLocaleString()}
- Pitch: "${elevatorPitch}"

VC CRITIC EVALUATION:
"${vcReport}"

MARKET RESEARCH DATA:
"${researcherReport}"
`;
    const coordinatorResponse = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: coordinatorPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: import_genai.Type.OBJECT,
          properties: {
            markdownReport: {
              type: import_genai.Type.STRING,
              description: "The complete beautifully formatted strategic Markdown synthesis report including headers (#, ##), bullets, bolding, and recommendations."
            },
            revenueProjections: {
              type: import_genai.Type.ARRAY,
              items: {
                type: import_genai.Type.INTEGER
              },
              description: "5 yearly revenue projection integers in THOUSANDS of USD representing Year 1, Year 2, Year 3, Year 4, and Year 5 (e.g. [45, 120, 310, 750, 1800]). Should realistically map to seed funding and market reactions."
            },
            scores: {
              type: import_genai.Type.OBJECT,
              properties: {
                viability: { type: import_genai.Type.INTEGER, description: "Combined viability score from 0-100" },
                marketFit: { type: import_genai.Type.INTEGER, description: "Market fit capability from 0-100" },
                capitalEfficiency: { type: import_genai.Type.INTEGER, description: "Funding utilization score from 0-100" }
              },
              required: ["viability", "marketFit", "capitalEfficiency"]
            },
            criticQuote: { type: import_genai.Type.STRING, description: "A memorable, direct, 1-sentence brutal quote from the VC Critic." },
            researchQuote: { type: import_genai.Type.STRING, description: "A memorable, data-supported, 1-sentence metric insight from the Market Researcher." }
          },
          required: [
            "markdownReport",
            "revenueProjections",
            "scores",
            "criticQuote",
            "researchQuote"
          ]
        }
      }
    });
    const outputText = coordinatorResponse.text;
    if (!outputText) {
      throw new Error("Empty response from coordinator agent");
    }
    const parsedSimulation = JSON.parse(outputText.trim());
    return res.json({
      success: true,
      data: parsedSimulation,
      rawAgentReports: {
        critic: vcReport,
        researcher: researcherReport
      }
    });
  } catch (error) {
    console.error("Simulation error:", error);
    return res.status(400).json({
      error: error?.message || "An unexpected error occurred during multi-agent simulation."
    });
  }
});
async function startServer() {
  const distPath = import_path.default.join(process.cwd(), "dist");
  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    console.log("Starting server in DEVELOPMENT mode (mounting Vite middleware)...");
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode (serving compiled assets from dist)...");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Venture Architect server running on http://localhost:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
