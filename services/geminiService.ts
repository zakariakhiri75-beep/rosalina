
import { GoogleGenAI, Type } from "@google/genai";
import { RecommendationRequest, RecommendationResponse } from "../types";
import { FLAVORS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getScoopMatchmaker = async (request: RecommendationRequest): Promise<RecommendationResponse> => {
  const flavorList = FLAVORS.map(f => `${f.name}: ${f.description}`).join('\n');
  
  const prompt = `You are the Rosalinda Ice Cream Sommelier. Based on the user's mood and preferences, recommend exactly 2-3 flavors from our menu.
  
  User Mood: ${request.mood}
  User Preferences: ${request.preferences}
  
  Available Menu:
  ${flavorList}
  
  Return your recommendation in JSON format. Provide the names of the suggested flavors and a poetic, brief reasoning for why they match the user's vibe.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedFlavors: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Names of flavors that match exactly with the names in the menu."
            },
            reasoning: {
              type: Type.STRING,
              description: "A short, poetic explanation for the recommendation."
            }
          },
          required: ["suggestedFlavors", "reasoning"]
        }
      }
    });

    return JSON.parse(response.text.trim()) as RecommendationResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      suggestedFlavors: [FLAVORS[0].name],
      reasoning: "We encountered a small glitch in the scoop-verse, but you can never go wrong with our signature Midnight Rose!"
    };
  }
};

export const findShopLocation = async (lat?: number, lng?: number) => {
  const prompt = "Find the nearest premium ice cream shops or the Rosalinda flagship store in New York. Provide helpful descriptions and links.";
  
  const config: any = {
    tools: [{ googleMaps: {} }],
  };

  if (lat && lng) {
    config.toolConfig = {
      retrievalConfig: {
        latLng: {
          latitude: lat,
          longitude: lng
        }
      }
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config
    });
    
    return {
      text: response.text,
      links: response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => chunk.maps).filter(Boolean) || []
    };
  } catch (error) {
    console.error("Maps Grounding Error:", error);
    return null;
  }
};
