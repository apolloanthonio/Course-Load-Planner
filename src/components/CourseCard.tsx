"use client";

import { useState } from "react";
import { useLoad } from "@/components/LoadProvider";

interface CourseCardProps {
  code: string;
  title: string;
  units: number;
}

export default function CourseCard({ code, title, units }: CourseCardProps) {
  const [isEnrolled, setIsEnrolled] = useState(false);
  const { updateLoad } = useLoad();

  function handleClick() {
    const next = !isEnrolled;
    setIsEnrolled(next);
    updateLoad(code, title, units, next);
  }

  return (
    <article
      className={`flex min-h-64 flex-col rounded-2xl border p-5 transition-colors sm:p-6 ${
        isEnrolled
          ? "border-forest/40 bg-mint"
          : "border-line bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-xs text-muted">{code}</p>
        <span className="rounded-full border border-line bg-white/70 px-3 py-1 text-xs font-medium text-ink">
          {units} units
        </span>
      </div>

      <h3 className="mt-3 font-serif text-2xl leading-tight font-bold">{title}</h3>

      <div className="mt-3 h-7">
        {isEnrolled && (
          <span className="inline-flex items-center gap-2 rounded-full bg-forest px-3 py-1 text-xs font-medium text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            Active Load
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={handleClick}
        aria-pressed={isEnrolled}
        className="mt-auto min-h-12 w-full rounded-xl bg-forest px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        {isEnrolled ? "✅ Enrolled (Click to Drop)" : "➕ Enroll Now"}
      </button>
    </article>
  );
}