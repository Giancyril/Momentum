import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  return NextResponse.json(
    { message: "Habit log endpoint — implemented in Stage 7" },
    { status: 501 }
  );
}