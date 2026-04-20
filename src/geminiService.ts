import { GoogleGenAI, Type } from "@google/genai";
import { Species } from "./speciesData";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function fetchRandomSpecies(): Promise<Species> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Tell me about a random rare or interesting animal or plant species. Provide detailed information in JSON format. Use placeholder image URLs in the format https://picsum.photos/seed/{unique_seed}/800/600 for the hero image and life cycle stages.",
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          scientificName: { type: Type.STRING },
          description: { type: Type.STRING },
          region: { type: Type.STRING },
          status: { 
            type: Type.STRING, 
            enum: ['Least Concern', 'Vulnerable', 'Endangered', 'Critically Endangered', 'Extinct'] 
          },
          type: { type: Type.STRING, enum: ['Animal', 'Plant'] },
          heroImage: { type: Type.STRING },
          lifespan: { type: Type.STRING },
          classification: {
            type: Type.OBJECT,
            properties: {
              kingdom: { type: Type.STRING },
              phylum: { type: Type.STRING },
              class: { type: Type.STRING },
              order: { type: Type.STRING },
              family: { type: Type.STRING }
            },
            required: ['kingdom', 'phylum', 'class', 'order', 'family']
          },
          habitatDescription: { type: Type.STRING },
          habitatTags: { type: Type.ARRAY, items: { type: Type.STRING } },
          storyTitle: { type: Type.STRING },
          storyContent: { type: Type.STRING },
          funFacts: { type: Type.ARRAY, items: { type: Type.STRING } },
          lifeCycle: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                imageUrl: { type: Type.STRING }
              },
              required: ['label', 'imageUrl']
            }
          }
        },
        required: [
          'name', 'scientificName', 'description', 'region', 'status', 'type', 
          'heroImage', 'lifespan', 'classification', 'habitatDescription', 
          'habitatTags', 'storyTitle', 'storyContent', 'funFacts'
        ]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text) as Species;
}
