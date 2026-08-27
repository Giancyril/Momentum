import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  return NextResponse.json(
    { message: "Meal analysis endpoint — implemented in Stage 2" },
    { status: 501 }
  );
}