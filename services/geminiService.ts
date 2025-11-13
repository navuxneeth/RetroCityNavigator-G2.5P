
import { GoogleGenAI } from "@google/genai";
import type { Guide, Location, Source } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateCityGuide(
  city: string,
  topic: string,
  location: Location | null
): Promise<Guide> {
  const model = 'gemini-2.5-flash';
  const prompt = `
    You are an expert city navigator with a retro, concise, and helpful personality.
    Create a practical navigation guide for the city of ${city}.
    The user is specifically asking for information about: "${topic}".

    Provide clear, actionable advice. Use bullet points or numbered lists for clarity.
    Your tone should be like a helpful character from an old-school exploration video game.
    Focus on things like:
    - Key roads or routes to memorize.
    - Important spots or landmarks for orientation.
    - Tips for navigating the area mentioned in the topic.
    - Mentioning any "bad neighborhoods" or areas to be cautious in, if relevant and public knowledge.
    
    Keep the response well-structured and easy to read.
  `;

  const config: any = {
    tools: [{ googleMaps: {} }],
  };

  if (location) {
    config.toolConfig = {
      retrievalConfig: {
        latLng: {
          latitude: location.latitude,
          longitude: location.longitude,
        },
      },
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: config,
    });
    
    const text = response.text;
    if (!text) {
      throw new Error("Received an empty response from the API.");
    }
    
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: Source[] = groundingChunks
      .map((chunk: any) => {
        if (chunk.maps) {
          return {
            uri: chunk.maps.uri,
            title: chunk.maps.title,
          };
        }
        return null;
      })
      .filter((source: Source | null): source is Source => source !== null && !!source.uri && !!source.title);

    const newGuide: Guide = {
      id: `guide-${Date.now()}`,
      city,
      topic,
      content: text,
      sources,
      createdAt: new Date().toISOString(),
    };

    return newGuide;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the navigation AI. Please check your connection and API key.");
  }
}
