import { GoogleGenAI } from "@google/genai";

export async function generateAITitleAndDescription(params: {
  listingType: string;
  propertyType: string;
  subCity: string;
  price: string;
  bedrooms: string;
  amenities: string[];
  rawText?: string;
}): Promise<{ title: string; description: string }> {
  const apiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

  if (!apiKey) {
    // Elegant fallback if no key is provided in client preview
    const defaultTitle = `${params.bedrooms || '1'}-Bed ${params.propertyType || 'Apartment'} for ${params.listingType === 'sale' ? 'Sale' : 'Rent'} in ${params.subCity || 'Bole'}`;
    const defaultDesc = `Modern, well-maintained ${params.propertyType.toLowerCase()} located in prime ${params.subCity}. Includes ${params.amenities.join(', ') || 'essential amenities'}. Direct owner contact with zero agent commission.`;
    return { title: defaultTitle, description: defaultDesc };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are an expert real estate copywriter for Zero Delala in Addis Ababa, Ethiopia.
Generate a catchy, trustworthy property title (under 60 chars) and a concise, high-converting description (3-4 sentences).

Property Specs:
- Type: ${params.propertyType}
- Listing Mode: For ${params.listingType}
- Location / Sub-city: ${params.subCity}, Addis Ababa
- Price: ${params.price} ETB
- Bedrooms: ${params.bedrooms}
- Key Amenities: ${params.amenities.join(', ')}
${params.rawText ? `- Extra Notes: ${params.rawText}` : ''}

Respond ONLY in valid JSON format:
{
  "title": "Clear catchy title here",
  "description": "Engaging description mentioning key features, water/power reliability, and zero commission guarantee."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);
    return {
      title: data.title || `${params.bedrooms}-Bed ${params.propertyType} in ${params.subCity}`,
      description: data.description || `Spacious ${params.propertyType} located in ${params.subCity}.`,
    };
  } catch (err) {
    console.error("AI Generation error:", err);
    return {
      title: `${params.bedrooms || '1'}-Bed ${params.propertyType || 'Condo'} in ${params.subCity || 'Addis Ababa'}`,
      description: `Well-maintained ${params.propertyType.toLowerCase()} in ${params.subCity}. Features ${params.amenities.join(', ')}. Direct transaction with zero commission.`,
    };
  }
}
