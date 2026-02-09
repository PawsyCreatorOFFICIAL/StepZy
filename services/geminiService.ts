
import { GoogleGenAI, Type } from "@google/genai";

export interface GeneratedPlaylist {
  title: string;
  description: string;
  tracks: { title: string; artist: string }[];
  suggestedAIPromptForCover: string;
}

export class GeminiService {
  /**
   * Generates a full playlist concept based on a user prompt.
   */
  async generatePlaylist(prompt: string): Promise<GeneratedPlaylist | null> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Create a professional music playlist based on this request: "${prompt}". 
                   Include a creative title, a short evocative description, and exactly 10 tracks with artist names. 
                   Also, provide a short text-to-image prompt to generate a cover for this vibe.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              tracks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    artist: { type: Type.STRING }
                  },
                  required: ["title", "artist"]
                }
              },
              suggestedAIPromptForCover: { type: Type.STRING }
            },
            required: ["title", "description", "tracks", "suggestedAIPromptForCover"]
          }
        }
      });
      
      const jsonStr = response.text;
      if (!jsonStr) return null;
      
      return JSON.parse(jsonStr.trim());
    } catch (error) {
      console.error("Gemini playlist generation failed", error);
      return null;
    }
  }

  /**
   * Generates an AI cover image for the playlist using the suggested prompt.
   */
  async generateCoverImage(imagePrompt: string): Promise<string | null> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: imagePrompt }],
        },
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
      return null;
    } catch (error) {
      console.error("Gemini image generation failed", error);
      return null;
    }
  }

  async optimizeExistingPlaylist(playlistName: string, description: string) {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `I have a music playlist called "${playlistName}" with this description: "${description}". 
                   Suggest a better title and description.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              newTitle: { type: Type.STRING },
              newDescription: { type: Type.STRING },
              suggestedGenres: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["newTitle", "newDescription", "suggestedGenres"]
          }
        }
      });
      return JSON.parse(response.text.trim());
    } catch (error) {
      return null;
    }
  }
}

export const geminiService = new GeminiService();
