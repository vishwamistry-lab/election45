import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function getAIInsight(topic: string, data: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are the PulseX Election AI. Analyze this data about ${topic} and provide a futuristic, concise insight.
      Data: ${JSON.stringify(data)}
      Format: Return a JSON with "title" and "content". Keep it intelligence-focused, using terms like "predictive shift", "sentiment volatility", etc.`,
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Insight Error:", error);
    return {
      title: "Intelligence Link Interrupted",
      content: "Real-time analysis stream currently recalibrating systems."
    };
  }
}

export async function generateOutcomeSimulation(scenario: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Simulate an election outcome for this scenario: ${scenario}. 
      Return a breakdown of major parties, their estimated seat share (total 543), and a brief 'Strategic Outlook'.
      Output format: JSON with "results" array (party, seats) and "outlook" string.`,
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Simulation Error:", error);
    return null;
  }
}
