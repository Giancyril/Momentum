import { NextResponse } from "next/server";
import { generateTelemetryCsv } from "@/lib/analytics/csvExport";

export async function GET() {
  const csvContent = generateTelemetryCsv();

  return new NextResponse(csvContent, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="momentum_athlete_telemetry.csv"',
    },
  });
}