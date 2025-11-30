import { GoogleGenAI } from "@google/genai";
import { StockSignal, GroundingSource, MarketRegion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to parse the markdown code block containing JSON
const extractJson = (text: string): any => {
  const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
  if (jsonMatch && jsonMatch[1]) {
    try {
      return JSON.parse(jsonMatch[1]);
    } catch (e) {
      console.error("Failed to parse extracted JSON", e);
      return null;
    }
  }
  // Fallback: try parsing the whole text if it looks like array
  try {
    return JSON.parse(text);
  } catch (e) {
    return null;
  }
};

export const analyzeMarket = async (region: MarketRegion): Promise<{ signals: StockSignal[], sources: GroundingSource[] }> => {
  const prompt = `
    Działaj jako profesjonalny analityk inwestycyjny i "Stock Picker" nastawiony na maksymalizację zysku.
    Twoim celem jest znalezienie 5 najlepszych okazji inwestycyjnych (akcji lub aktywów) na rynku: ${region}, które mają największy potencjał wzrostu w najbliższym czasie (krótki/średni termin).

    1. Użyj Google Search, aby znaleźć najświeższe sygnały kupna, podniesione rekomendacje banków, formacje analizy technicznej wybicia (breakout) lub pozytywne newsy fundamentalne.
    2. Dla każdej spółki oszacuj "Target Price" (realny cel wzrostu) oraz "Stop Loss" (poziom obrony).
    3. Oblicz szacowany zwrot (ROI) w procentach.

    Zwróć dane WYŁĄCZNIE jako JSON w bloku kodu markdown (\`\`\`json). Tablica ma zawierać obiekty:
    {
      "rank": number (1-5),
      "ticker": string (Symbol),
      "companyName": string,
      "sector": string,
      "currentPrice": string (np. "150.00 USD"),
      "targetPrice": string (np. "175.00 USD"),
      "stopLoss": string (np. "142.00 USD"),
      "potentialReturn": string (np. "+16.5%"),
      "signalStrength": "Strong Buy",
      "score": number (0-100, gdzie 100 to "okazja życia"),
      "rationale": string (Krótko i konkretnie po polsku: dlaczego to da zarobić? Jaki jest katalizator wzrostu?)
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // Using 2.5 Flash for speed and search capability
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // Note: responseMimeType: "application/json" cannot be used with googleSearch
        temperature: 0.4, 
      },
    });

    const text = response.text || "";
    const signals = extractJson(text) as StockSignal[];
    
    if (!signals || !Array.isArray(signals)) {
      throw new Error("Nie udało się pobrać okazji inwestycyjnych. Spróbuj ponownie.");
    }

    // Extract grounding sources
    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = rawChunks
      .map((chunk: any) => chunk.web)
      .filter((web: any) => web && web.uri && web.title)
      .map((web: any) => ({ uri: web.uri, title: web.title }));

    // Remove duplicates from sources
    const uniqueSources = sources.filter((value, index, self) =>
      index === self.findIndex((t) => (
        t.uri === value.uri
      ))
    );

    return { signals, sources: uniqueSources };

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};