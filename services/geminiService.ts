import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult, Classification } from "../types";

// Initialize Gemini Client
// NOTE: In a real production environment, this call should ideally happen on a backend server 
// to keep the API_KEY secure. For this prototype, we call it directly from the client.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    classification: {
      type: Type.STRING,
      enum: [
        Classification.TRUE,
        Classification.FALSE,
        Classification.PARTIALLY_TRUE,
        Classification.UNVERIFIABLE
      ],
      description: "The verdict on the authenticity of the content."
    },
    confidenceScore: {
      type: Type.NUMBER,
      description: "A score from 0 to 100 indicating confidence in the classification."
    },
    explanation: {
      type: Type.STRING,
      description: "A concise summary explaining why the content is classified this way."
    },
    verifiableSources: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of credible URLs or source names that verify or debunk the content."
    },
    reasoning: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Bullet points detailing specific logical fallacies, factual errors, or correct facts."
    }
  },
  required: ["classification", "confidenceScore", "explanation", "verifiableSources", "reasoning"]
};

export const checkMisinformation = async (text: string): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the following text for misinformation, fake news, or accuracy. 
      Act as a professional fact-checker. 
      Provide a classification, a confidence score (0-100), a clear explanation, verifiable sources if available, and a list of reasoning points.
      
      Text to Analyze:
      "${text}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.1, // Low temperature for factual consistency
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response from AI");
    }

    const data = JSON.parse(resultText) as AnalysisResult;
    return data;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze content. Please try again.");
  }
};
