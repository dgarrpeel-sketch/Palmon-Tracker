
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { PalmonSpecies } from '../types';
import { TRAITS_DATABASE } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStrategyAdvice = async (query: string, contextSpecies: PalmonSpecies[]): Promise<string> => {
  const modelId = 'gemini-2.5-flash';
  
  const speciesList = contextSpecies.map(s => `${s.name} (${s.rarity} ${s.role} - ${s.type.join('/')})`).join(', ');
  const traitsSnippet = TRAITS_DATABASE.slice(0, 10).map(t => t.name).join(', ') + "... and many more.";
  
  const prompt = `
    You are an expert game strategist for 'Palmon Survival'.
    Here is a list of known Palmon species in the game: ${speciesList}.
    There is a trait system with traits like: ${traitsSnippet}.
    
    Squad Rules:
    - A player can have up to 4 squads.
    - Each squad has 7 Palmon total.
    - Formation: 4 Attackers (Back Row), 3 Defenders (Front Row).
    
    The user is asking for advice: "${query}"
    
    Provide a concise, strategic answer. If they ask about team composition, refer to the Front/Back row mechanics (e.g., put high HP/Defense in Front, high Attack/Speed in Back).
    Keep it under 150 words.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
    });
    return response.text || "I couldn't generate a strategy right now.";
  } catch (error) {
    console.error("Gemini Strategy Error:", error);
    return "Comm link disrupted. Unable to retrieve strategy.";
  }
};

export const analyzeImage = async (base64Image: string): Promise<string> => {
  const modelId = 'gemini-2.5-flash';
  
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          {
             inlineData: {
               mimeType: 'image/jpeg',
               data: base64Image
             }
          },
          {
            text: "Analyze this image from Palmon Survival. What creature, item, or stats screen is this? If it's a stats screen, list the visible Traits. If it's a creature, suggest what kind of 'Palmon' stats or element it might have. Keep it brief and fun."
          }
        ]
      }
    });
    return response.text || "Analysis failed.";
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    return "Scanner malfunction. Please try again.";
  }
};

// NEW: Parse Stats for Auto-Fill
export const parsePalmonStatsFromImage = async (base64Image: string): Promise<any> => {
    const modelId = 'gemini-2.5-flash';

    const prompt = `
      Analyze this screenshot from the game 'Palmon Survival'.
      Extract the following data into a strict JSON format:
      - speciesName (string, the name of the character shown, e.g. "Oneirina", "Lucidna")
      - level (number)
      - cp (number, combat power usually shown with a fist icon)
      - stats: { attack: number, defense: number, hp: number } (Look for ATK/Attack, DEF/Defense, HP)
      - starSegments (number, 0-25. Count total filled segments. 1 full star = 5 segments.)
      - traits: array of objects { name: string, tier: string }. (Look for badges like 'S Belligerent', 'A Lucky'. Tier is the letter S, A, B, SS).
      
      If a value is not visible, use null. 
      Return ONLY the JSON string, no markdown formatting.
    `;
  
    try {
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: modelId,
        contents: {
          parts: [
            { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
            { text: prompt }
          ]
        }
      });

      const text = response.text || "{}";
      // Clean up markdown code blocks if present
      const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(jsonString);
    } catch (error: any) {
      console.error("Gemini Parse Error:", error);
      // Propagate rate limit errors so the UI can handle retries
      if (JSON.stringify(error).includes('429') || error.message?.includes('429') || error.status === 429) {
          throw new Error("RATE_LIMIT_EXCEEDED");
      }
      throw new Error("Failed to parse stats from image.");
    }
  };
