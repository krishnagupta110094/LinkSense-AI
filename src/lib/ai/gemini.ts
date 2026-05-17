import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const analyzeContent = async (text: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      // Humne personality aur format pehle hi define kar di
      config: {
        systemInstruction: `You are an expert content analyzer for LinkSense AI. 
        Your task is to analyze social media posts and return data in a strict JSON format. 
        Do not include markdown tags like \`\`\`json. Just the raw object.`,
      },
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Analyze this content and provide a summary, category, and tags: "${text}"
            
            JSON Structure:
            {
              "aiSummary": "2-sentence summary",
              "aiCategory": "One word (Tech, Finance, Motivation, Humor, Lifestyle)",
              "aiTags": ["tag1", "tag2", "tag3", "tag4", "tag5"]
            }`,
            },
          ],
        },
      ],
    });
    // Fix: Fallback to empty object string if text is undefined
    const resultText = response.text || "{}";
    // Clean markdown if AI sends it anyway
    const cleanJson = resultText.replace(/```json|```/gi, "").trim();

    return JSON.parse(cleanJson);
  } catch (error) {
    console.error("AI Analysis Error (Neko Style):", error);
    return {
      aiSummary: "Summary generation failed.",
      aiCategory: "Uncategorized",
      aiTags: [],
    };
  }
};
