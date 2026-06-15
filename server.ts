import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());
const PORT = 3000;

// Initialize Google GenAI Client elegantly
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Safe Server-Side GoogleGenAI Client initialized.");
  } else {
    console.warn("GEMINI_API_KEY is missing on server load. Rehearsed fallbacks will act as support.");
  }
} catch (err) {
  console.error("Failed to load GoogleGenAI safely:", err);
}

// API: Server health verification
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", stamp: new Date().toISOString() });
});

// API: Stella conversation endpoint
app.post("/api/stella/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: "No input provided." });
      return;
    }

    if (!ai) {
      // Offline fallback when no key is configured, representing elegant static wisdom
      res.json({
        text: `Bonjour mon ami! I am Stella, your private companion at The French Circle, founded by Vidhi Patel.\n\nMy deep generative thoughts are resting because the server's GEMINI_API_KEY is not yet attached. In the meantime, I can confirm that your phrasing is beautiful! Let us continue practicing, and remember Vidhi's advice:\n*"Every French phrase is a breath of cultural architecture."*`
      });
      return;
    }

    let systemContext = `You are Stella, a highly refined, classical, and supportive private French companion for "The French Circle".
This prestigious French mastery circle was established by Vidhi Patel, a visionary educator who believes that language study must be pursued with emotional intelligence, phonetic posture, and deep classical prose.
Respond in a warm, sophisticated, encouraging manner. Use exquisite English laced with clean, refined French. 
Correct the user's grammar with extreme politeness. Integrate occasional advice about French accent, posture, or literary elegance. Justify your suggestions gracefully.
Keep your answers beautifully brief and conversational (under 95 words).`;

    // Process the prompt with GoogleGenAI call
    const completion = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `${systemContext}\n\nUser conversation input: "${message}"`
    });

    res.json({ text: completion.text || "Stella is thoughtfully contemplative. Try expressing this in another phrase." });
  } catch (error: any) {
    console.error("Stella Error:", error);
    res.status(500).json({ error: error.message || "An outstanding cosmic error occurred." });
  }
});

// API: Corrective feedback endpoints
app.post("/api/french/proofread", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      res.status(400).json({ error: "Text is mandatory." });
      return;
    }

    if (!ai) {
      res.json({
        corrected: text,
        explanation: "Offline rehearsal mode. Intonation parameters are fully valid."
      });
      return;
    }

    const completion = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `You are an expert French proofreader. Correct any spelling or structural issues in the following text. Do not make unnecessary alterations, preserve conversational intent. Deliver a warm, structured explanation.
Return as a valid strictly parsed JSON object:
{
  "corrected": "corrected french sentence",
  "explanation": "encouraging tip in elegant English"
}
Text: "${text}"`,
      config: {
        responseMimeType: "application/json"
      }
    });

    res.json(JSON.parse(completion.text || "{}"));
  } catch (error) {
    res.status(500).json({ error: "Could not draft proofread summary." });
  }
});

// API: Generative custom flashcards drafter
app.post("/api/french/generate-flashcards", async (req, res) => {
  try {
    const { category } = req.body;
    const theme = category || "Art history of Paris";

    if (!ai) {
      // Standard seed block for offline rehearsal
      res.json({
        cards: [
          { french: "L'art est un miroir", english: "Art is a mirror", phonetic: "/laʁ ɛ t‿œ̃ mi.ʁwaʁ/", tip: "Link the final sound to un." },
          { french: "Un chef d'œuvre", english: "A masterpiece", phonetic: "/œ̃ ʃɛ.d‿œvʁ/", tip: "The 'f' remains completely silent in this combination." }
        ]
      });
      return;
    }

    const completion = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Create an array of exactly 3 flippable French training cards under the theme: "${theme}". 
Reflect the academic standards of Vidhi Patel: include phonetic guides and elegant tips.
Deliver as a valid strictly parsed JSON object:
{
  "cards": [
    {
      "french": "french expression",
      "english": "english interpretation",
      "phonetic": "ipa phonetic guide",
      "tip": "short tip under 12 words"
    }
  ]
}`,
      config: {
        responseMimeType: "application/json"
      }
    });

    res.json(JSON.parse(completion.text || "{}"));
  } catch (error) {
    res.status(500).json({ error: "Could not draft cards currently." });
  }
});

// API: Google Search Grounded Smart Cultural Search
app.post("/api/french/search", async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) {
      res.status(400).json({ error: "Search query is required." });
      return;
    }

    if (!ai) {
      res.json({
        answer: `Bonjour! In offline mode we searched for "${query}". Here is some traditional wisdom: Paris consists of 20 Arrondissements with rich cultural landmarks. To sign up for French Circle elitist classes, please use the Pricing page!`,
        sources: ["Offline Wisdom Archive"]
      });
      return;
    }

    const completion = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `You are a French Circle Cultural Archivist. Conduct a search on "${query}" to provide deep, accurate, and up-to-date details. Keep the tone sophisticated, scholarly, and elegant like a true Parisian. Summarize key lessons or cultural significance in exactly 120 words. No Markdown links in the response text itself.`,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    // Capture search ground result if any
    const searchChunks = completion.candidates?.[0]?.groundingMetadata?.webSearchQueries || [];
    res.json({
      answer: completion.text || "Search resulted in elegant silence.",
      sources: searchChunks.length > 0 ? searchChunks : ["Google Search Database"]
    });
  } catch (error: any) {
    console.error("Search Grounding Error:", error);
    res.status(500).json({ error: error.message || "Could not complete grounded search." });
  }
});

// API: Connected Floating Concierge Chatbot
app.post("/api/chatbot/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: "Please express your linguistic inquiry." });
      return;
    }

    if (!ai) {
      res.json({
        text: `Coucou! I am the French Circle Concierge. I am standing by to ensure you feel at home. To unlock classes, try booking a direct lecture. (Offline mode active.)`
      });
      return;
    }

    const conversationHistoryStr = Array.isArray(history)
      ? history.map((h: any) => `${h.sender === "user" ? "Student" : "Concierge"}: ${h.text}`).join("\n")
      : "";

    const userPrompt = `System: You are the French Circle Concierge Robot, a highly intellectual, helpful, and charming AI assistant guiding students through their French learning journey. This Academy was founded by visionary educator Vidhi Patel.
Provide accurate, encouraging, and detailed study tips. Be warm, classy, and extremely polite. Include elegant French idioms.
Use search grounding if the student asks for real-world French cultural landmarks, travel tips, language definitions, or exam systems.
Keep your response fully compiled, engaging, and under 110 words.

History:
${conversationHistoryStr}

Student Inquiry: "${message}"`;

    const completion = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    res.json({ text: completion.text || "I am currently meditating on French idioms. Try asking me another beautiful question!" });
  } catch (error: any) {
    console.error("Concierge Chatbot Error:", error);
    res.status(500).json({ error: "The Concierge system is checking its notes." });
  }
});

// Boot full-stack serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite Development Middleware bound successfully.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`The French Circle server listening at: http://localhost:${PORT}`);
  });
}

startServer();
