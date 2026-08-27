import { NextRequest, NextResponse } from "next/server";
import { identifyFoodsFromImage } from "@/lib/ai/vision";
import { groundFoodItems } from "@/lib/nutrition/matcher";

export const maxDuration = 60; // Allow up to 60s for vision & grounding API calls

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("photo") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No photo provided. Please attach an image file." },
        { status: 400 }
      );
    }

    // Validate file type
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/heic"];
    if (!validTypes.includes(file.type)) {
      return NextResponse.json(
        {
          error: `Unsupported image type: ${file.type}. Please use JPEG, PNG, or WebP.`,
        },
        { status: 400 }
      );
    }

    // Validate file size (max 10MB)
    const maxSizeBytes = 10 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      return NextResponse.json(
        { error: "Image too large. Please use a photo under 10MB." },
        { status: 400 }
      );
    }

    // Step 1: Convert to base64 and call Vision model to identify food items
    const arrayBuffer = await file.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");
    const identificationResult = await identifyFoodsFromImage(base64, file.type);

    if (identificationResult.cannotAnalyze) {
      return NextResponse.json({
        identification: identificationResult,
        nutrition: null,
        error: identificationResult.cannotAnalyzeReason || "Could not identify foods in photo.",
      });
    }

    // Step 2: Ground identified items against USDA FoodData Central database
    const groundedNutrition = await groundFoodItems(identificationResult.items);

    return NextResponse.json({
      identification: identificationResult,
      nutrition: groundedNutrition,
      nutritionGrounded: true,
      disclaimer: groundedNutrition.disclaimer,
    });
  } catch (error: unknown) {
    console.error("[/api/meals/analyze] Error:", error);

    const message =
      error instanceof Error ? error.message : "Unexpected server error";

    return NextResponse.json(
      {
        error: `Meal analysis failed: ${message}`,
        suggestion:
          "Try a clearer photo with good lighting and the full plate visible.",
      },
      { status: 500 }
    );
  }
}