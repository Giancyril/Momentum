import OpenAI from "openai";

if (!process.env.OPENAI_API_KEY) {
  console.warn(
    "[MomentumAI] OPENAI_API_KEY is not set. Meal analysis will fail gracefully until a real key is provided."
  );
}

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY ?? "sk-placeholder",
});

export interface VisionFoodItem {
  foodName: string;
  estimatedGrams: number;
  confidence: "high" | "medium" | "low";
  notes?: string;
}

export interface VisionIdentificationResult {
  items: VisionFoodItem[];
  mealDescription: string;
  analysisConfidence: "high" | "medium" | "low";
  cannotAnalyze: boolean;
  cannotAnalyzeReason?: string;
}

const FOOD_IDENTIFICATION_PROMPT = `You are a nutrition analyst AI. Your job is to identify all visible food items in the provided meal photo.

RULES:
1. Identify each distinct food item separately.
2. Estimate the portion weight in grams based on visual cues (plate size, typical serving size, density).
3. Be conservative — do NOT guess at ingredients not clearly visible.
4. Confidence should reflect how clearly you can see and identify the item:
   - "high": item is clearly visible and easily identifiable
   - "medium": item is visible but portion size is uncertain OR identity is slightly ambiguous
   - "low": item is present but partially obscured, mixed, or hard to identify
5. If the image is too blurry, not a food photo, or you cannot analyze it reliably, set cannotAnalyze to true.

Respond ONLY with valid JSON matching this schema exactly:
{
  "items": [
    {
      "foodName": "grilled chicken breast",
      "estimatedGrams": 180,
      "confidence": "high",
      "notes": "skin-off, appears well done"
    }
  ],
  "mealDescription": "A balanced meal with protein, carbs, and vegetables",
  "analysisConfidence": "high",
  "cannotAnalyze": false,
  "cannotAnalyzeReason": null
}`;

export async function identifyFoodsFromImage(
  imageBase64: string,
  mimeType: string = "image/jpeg"
): Promise<VisionIdentificationResult> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: FOOD_IDENTIFICATION_PROMPT,
            },
            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType};base64,${imageBase64}`,
                detail: "high",
              },
            },
          ],
        },
      ],
    });

    const content = response.choices[0]?.message?.content ?? "";

    // Extract JSON (handle potential markdown code blocks)
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("No JSON found in vision response");
    }

    const parsed = JSON.parse(jsonMatch[0]) as VisionIdentificationResult;
    return parsed;
  } catch (error: unknown) {
    const isApiError =
      error instanceof Error &&
      (error.message.includes("API key") ||
        error.message.includes("401") ||
        error.message.includes("placeholder"));

    if (isApiError) {
      // Return a diagnostic stub so the UI can show a clear "no key" state
      return {
        items: [],
        mealDescription: "",
        analysisConfidence: "low",
        cannotAnalyze: true,
        cannotAnalyzeReason:
          "OpenAI API key is not configured. Add OPENAI_API_KEY to your .env file.",
      };
    }

    // Re-throw real errors (network failures, malformed responses)
    throw error;
  }
}