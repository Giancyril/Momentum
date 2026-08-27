import Link from "next/link";
import { Dumbbell, Plus } from "lucide-react";

export default function WorkoutsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Workouts</h1>
          <p className="text-sm text-slate-muted mt-1">Your personalized training program</p>
        </div>
        <Link href="/workouts/generate" className="btn-volt text-sm px-4 py-2.5">
          <Plus className="h-4 w-4" /> New Plan
        </Link>
      </div>
      <div className="card p-12 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-volt/10">
          <Dumbbell className="h-6 w-6 text-volt" />
        </div>
        <div>
          <p className="font-bold text-white">No workout plan yet</p>
          <p className="text-sm text-slate-muted mt-1">Generate a personalized multi-week program tailored to your goals.</p>
        </div>
        <Link href="/workouts/generate" className="btn-volt inline-flex justify-center px-5 py-2.5 text-sm">
          Generate My Plan
        </Link>
      </div>
    </div>
  );
}