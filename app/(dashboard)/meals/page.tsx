import Link from "next/link";
import { Camera, Plus } from "lucide-react";

export default function MealsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Meal Log</h1>
          <p className="text-sm text-slate-muted mt-1">Track nutrition with AI-powered photo analysis</p>
        </div>
        <Link href="/meals/scan" className="btn-volt text-sm px-4 py-2.5">
          <Camera className="h-4 w-4" /> Scan Meal
        </Link>
      </div>
      <div className="card p-12 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-volt/10">
          <Camera className="h-6 w-6 text-volt" />
        </div>
        <div>
          <p className="font-bold text-white">No meals logged yet</p>
          <p className="text-sm text-slate-muted mt-1">
            Snap a photo of your next meal to get started with instant macro tracking.
          </p>
        </div>
        <Link href="/meals/scan" className="btn-volt inline-flex justify-center px-5 py-2.5 text-sm">
          <Plus className="h-4 w-4" /> Log First Meal
        </Link>
      </div>
    </div>
  );
}