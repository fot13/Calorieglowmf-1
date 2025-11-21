import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Define the schema for structured JSON output
const foodItemSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "Short description of the food item" },
    estimated_portion: { type: Type.STRING, description: "e.g. '150 g' or '1 cup'" },
    calories: { type: Type.NUMBER },
    protein_g: { type: Type.NUMBER },
    carbs_g: { type: Type.NUMBER },
    fat_g: { type: Type.NUMBER },
  },
  required: ["name", "estimated_portion", "calories", "protein_g", "carbs_g", "fat_g"],
};

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    is_food_image: { type: Type.BOOLEAN, description: "True if the image contains food" },
    foods: {
      type: Type.ARRAY,
      items: foodItemSchema,
    },
    total_calories: { type: Type.NUMBER },
    total_protein_g: { type: Type.NUMBER },
    total_carbs_g: { type: Type.NUMBER },
    total_fat_g: { type: Type.NUMBER },
    confidence: { type: Type.STRING, enum: ["low", "medium", "high"] },
    notes: { type: Type.STRING, description: "Short explanation of assumptions or uncertainty" },
  },
  required: ["is_food_image", "foods", "total_calories", "total_protein_g", "total_carbs_g", "total_fat_g", "confidence", "notes"],
};

const SYSTEM_INSTRUCTION = `
You are a nutrition and food recognition assistant.
The user is sending a single meal photo.
Your tasks:
1. Identify each food item.
2. Estimate portion sizes.
3. Estimate calories and macros (protein, carbs, fat).
4. Calculate totals for the full meal.
5. If the image is not food or unclear, set "is_food_image": false.
6. Be realistic; use typical nutritional values. All values are estimates.
`;

/**
 * Converts a File object to a Base64 string suitable for Gemini.
 */
const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeImageWithGemini = async (imageFile: File): Promise<AnalysisResult> => {
  try {
    const base64Data = await fileToGenerativePart(imageFile);

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: imageFile.type,
              data: base64Data,
            },
          },
          {
            text: "Analyze this meal and provide nutritional estimates.",
          },
        ],
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text received from Gemini.");
    }

    const result = JSON.parse(text) as AnalysisResult;
    return result;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
