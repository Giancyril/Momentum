import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  return NextResponse.json(
    { message: "Workout generation endpoint — implemented in Stage 4" },
    { status: 501 }
  );
}