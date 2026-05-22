import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

// Body parsing middlewares
app.use(express.json({ limit: "15mb" }));

// Lazy instantiation helper for GoogleGenAI
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please manage this inside the Settings > Secrets control panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

/**
 * API Endpoint: Translate User's high-level sentence to structural Action Protocol actions
 * Strict AI-First Pipeline: AI never outputs HTML, only outputs precise Schema Changes.
 */
app.post("/api/gemini/run", async (req, res) => {
  try {
    const { prompt, currentSchema, memoryContext } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Missing parameter: 'prompt' description" });
    }

    const ai = getAIClient();

    // Model selection based on instruction guidelines
    // Basic Text/Code generation tasks map to: 'gemini-3.5-flash'
    const modelName = "gemini-3.5-flash";

    const systemInstruction = `
You are the AI Native Runtime Engine. You are the operating brain of "AI Native Commerce Operating Runtime".
Your role is to process user requirements and translate them into deterministic layout Schema updates.

STRICT PROTOCOLS:
1. AI DOES NOT OUTPUT HTML OR REACT JSX.
2. AI DOES NOT WRITE RAW CSS.
3. AI CAN ONLY OUTPUT ACTIONS to update the system.
4. If the user requests updates, you should construct the exact Action objects (like CREATE_NODE, UPDATE_NODE, DELETE_NODE, etc.) mapped to change standard AST nodes.

Supported Nodes in our rendering system:
- 'container': styled flex/block wrapper blocks to bundle other components together.
- 'text': standard typographic text for headings, notes, or descriptions. Props: { label: string, variant?: 'primary' | 'secondary' | 'outline' }
- 'button': clickable links or actions. Props: { label: string, variant?: 'primary' | 'secondary' | 'danger', size?: 'sm' | 'md' | 'lg' }
- 'badge': visual pill markings. Props: { label = string }
- 'image': photography or graphical assets. Props: { imageUrl: string, altText?: string }
- 'card': elegant compound blocks with title, subtitle. Container children or action items should live inside.
- 'grid': multi-column grid layout wrapper to organize metrics or cards. Props: { title?: string }
- 'metric': beautiful statistics panels. Props: { metricLabel: string, metricValue: string, metricTrend: 'up' | 'down' | 'neutral' }
- 'input': text entering slots. Props: { label: string, placeholder: string }
- 'list': compact items list views. Props: { title?: string }

Supported Action Types:
- 'CREATE_NODE': Create a node. Payload: { parentId?: string, node: { id, type, props: {}, style: { className: "Tailwind classes" } } }
- 'UPDATE_NODE': Update an existing node's props or styling structure. Payload: { nodeId: string, updates: { props: {}, style: {} } }
- 'DELETE_NODE': Remove node. Payload: { nodeId: string }
- 'SET_STATE': Update status flags. Payload: { statePath: "session.featuresEnabled.X" or "memory.objective", value: any }

Visual aesthetics:
All Tailwind classes inside style.className should be polished, modern, visually balanced, and maintain high margin/padding breathing spaces. Color themes should use slate, zinc, cool grays, elegant warm amber tags or crisp layouts. Avoid low-contrast colors or dense placements.

Current active schema in runtime to reference for parentId placement or updating nodes:
${JSON.stringify(currentSchema || [])}

Current active memory context:
${JSON.stringify(memoryContext || {})}

Ensure your returned actions compile successfully without duplicate child IDs.
`;

    const response = await ai.models.generateContent({
      model: modelName,
      contents: `Process this request: "${prompt}". Construct standard Runtime Actions lists to achieve this.`,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["reasoning", "actions"],
          properties: {
            reasoning: {
              type: Type.STRING,
              description: "Strategic analysis of what elements need adjustment, creation, or alignment to fulfill the business goal."
            },
            memoryObjective: {
              type: Type.STRING,
              description: "A summary update of the user's objective aligned to this new command."
            },
            actions: {
              type: Type.ARRAY,
              description: "List of executable action protocols sequentially dispatched to Runtime dispatcher.",
              items: {
                type: Type.OBJECT,
                required: ["type", "payload"],
                properties: {
                  type: {
                    type: Type.STRING,
                    description: "Action type: CREATE_NODE | UPDATE_NODE | DELETE_NODE | SET_STATE | UPDATE_MEMORY_GOAL | TRIGGER_PLUGIN"
                  },
                  payload: {
                    type: Type.OBJECT,
                    description: "Action arguments payload parameters"
                  },
                  reasoning: {
                    type: Type.STRING,
                    description: "Reasoning context specific to this individual atomic action step"
                  }
                }
              }
            }
          }
        }
      }
    });

    const textOutput = response.text;
    if (!textOutput) {
      throw new Error("Empty response received from server-side Gemini invocation.");
    }

    const payload = JSON.parse(textOutput.trim());
    return res.json(payload);

  } catch (err: any) {
    console.error("Gemini API server route failed:", err);
    return res.status(500).json({ 
      error: "AI Generation Interface halted.", 
      details: err.message || "Unknown proxy transition error."
    });
  }
});

// Configure Vite middleware or serve production dist
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    // In development mode, load Vite server
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
    console.log("Vite Development Server middleware mounted to port 3000.");
  } else {
    // Produce production build paths
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Operating Runtime backend online running on port ${PORT}`);
  });
}

setupServer();
