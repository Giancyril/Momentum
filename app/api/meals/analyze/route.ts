import { NextRequest, NextResponse } from "next/server";
import { identifyFoodsFromImage } from "@/lib/ai/vision";

export const maxDuration = 60; // Allow up to 60s for vision API call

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

    // Convert to base64 for vision API
    const arrayBuffer = await file.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    // Call vision model to identify food items
    const identificationResult = await identifyFoodsFromImage(base64, file.type);

    return NextResponse.json({
      identification: identificationResult,
      // Nutrition grounding (USDA lookup) is added in Stage 3
      nutritionGrounded: false,
      disclaimer:
        "Food items identified by AI vision analysis. Nutritional values will be grounded against the USDA FoodData Central database in the next step.",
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