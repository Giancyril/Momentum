import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { BodyMeasurement } from "@/types/body";

const DEMO_MEASUREMENTS: BodyMeasurement[] = [
  {
    id: "demo-1",
    measuredAt: "2026-08-01",
    weightKg: 82.5,
    bodyFatPct: 18.2,
    chestCm: 104.0,
    waistCm: 86.0,
    hipsCm: 99.0,
    leftArmCm: 37.0,
    rightArmCm: 37.2,
    leftThighCm: 59.0,
    rightThighCm: 59.5,
    notes: "Starting baseline check-in",
  },
  {
    id: "demo-2",
    measuredAt: "2026-08-08",
    weightKg: 81.8,
    bodyFatPct: 17.8,
    chestCm: 104.2,
    waistCm: 85.0,
    hipsCm: 98.5,
    leftArmCm: 37.2,
    rightArmCm: 37.3,
    leftThighCm: 59.0,
    rightThighCm: 59.3,
    notes: "Week 1 consistent surplus & progressive overload",
  },
  {
    id: "demo-3",
    measuredAt: "2026-08-15",
    weightKg: 81.2,
    bodyFatPct: 17.3,
    chestCm: 104.5,
    waistCm: 84.2,
    hipsCm: 98.0,
    leftArmCm: 37.5,
    rightArmCm: 37.5,
    leftThighCm: 59.5,
    rightThighCm: 59.8,
    notes: "Mid-month check: waist tightening, arms growing",
  },
  {
    id: "demo-4",
    measuredAt: "2026-08-22",
    weightKg: 80.7,
    bodyFatPct: 16.8,
    chestCm: 105.0,
    waistCm: 83.5,
    hipsCm: 97.5,
    leftArmCm: 37.8,
    rightArmCm: 37.8,
    leftThighCm: 60.0,
    rightThighCm: 60.2,
    notes: "Week 3: visible quad definition",
  },
  {
    id: "demo-5",
    measuredAt: "2026-08-27",
    weightKg: 80.2,
    bodyFatPct: 16.2,
    chestCm: 105.5,
    waistCm: 82.8,
    hipsCm: 97.0,
    leftArmCm: 38.0,
    rightArmCm: 38.0,
    leftThighCm: 60.5,
    rightThighCm: 60.5,
    notes: "Current check-in: down 2.3kg, down 2.0% body fat",
  },
];

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ measurements: DEMO_MEASUREMENTS, isDemo: true });
    }

    const { data, error } = await supabase
      .from("body_measurements")
      .select("*")
      .eq("user_id", user.id)
      .order("measured_at", { ascending: true });

    if (error || !data || data.length === 0) {
      return NextResponse.json({ measurements: DEMO_MEASUREMENTS, isDemo: true });
    }

    const mapped: BodyMeasurement[] = data.map((d) => ({
      id: d.id,
      userId: d.user_id,
      measuredAt: d.measured_at,
      weightKg: d.weight_kg,
      bodyFatPct: d.body_fat_pct,
      chestCm: d.chest_cm,
      waistCm: d.waist_cm,
      hipsCm: d.hips_cm,
      leftArmCm: d.left_arm_cm,
      rightArmCm: d.right_arm_cm,
      leftThighCm: d.left_thigh_cm,
      rightThighCm: d.right_thigh_cm,
      notes: d.notes,
    }));

    return NextResponse.json({ measurements: mapped, isDemo: false });
  } catch (err: any) {
    return NextResponse.json({ measurements: DEMO_MEASUREMENTS, isDemo: true });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body: BodyMeasurement = await req.json();
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      // Return success with echo for demo session
      return NextResponse.json({
        success: true,
        measurement: { ...body, id: "demo-" + Date.now() },
        isDemo: true,
      });
    }

    const { data, error } = await supabase
      .from("body_measurements")
      .insert({
        user_id: user.id,
        measured_at: body.measuredAt || new Date().toISOString().split("T")[0],
        weight_kg: body.weightKg,
        body_fat_pct: body.bodyFatPct,
        chest_cm: body.chestCm,
        waist_cm: body.waistCm,
        hips_cm: body.hipsCm,
        left_arm_cm: body.leftArmCm,
        right_arm_cm: body.rightArmCm,
        left_thigh_cm: body.leftThighCm,
        right_thigh_cm: body.rightThighCm,
        notes: body.notes,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, measurement: data, isDemo: false });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}