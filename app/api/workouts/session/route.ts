import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  return NextResponse.json(
    { message: "Session save endpoint — implemented in Stage 6" },
    { status: 501 }
  );
}