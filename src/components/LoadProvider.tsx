"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// Personal feature: live enrolled-units total with a progress ring.
// Keys are course codes (unique). Values hold the title and units.
interface EnrolledCourse {
  title: string;
  units: number;
}

interface LoadContextValue {
  enrolled: Record<string, EnrolledCourse>;
  updateLoad: (
    code: string,
    title: string,
    units: number,
    isEnrolled: boolean
  ) => void;
}

const LoadContext = createContext<LoadContextValue>({
  enrolled: {},
  updateLoad: () => {},
});

export function useLoad() {
  return useContext(LoadContext);
}

export function LoadProvider({ children }: { children: ReactNode }) {
  const [enrolled, setEnrolled] = useState<Record<string, EnrolledCourse>>({});

  function updateLoad(
    code: string,
    title: string,
    units: number,
    isEnrolled: boolean
  ) {
    setEnrolled((prev) => {
      const next = { ...prev };
      if (isEnrolled) next[code] = { title, units };
      else delete next[code];
      return next;
    });
  }

  return (
    <LoadContext.Provider value={{ enrolled, updateLoad }}>
      {children}
    </LoadContext.Provider>
  );
}

function useTotals(totalUnits: number) {
  const { enrolled } = useLoad();
  const list = Object.entries(enrolled);
  const units = list.reduce((sum, [, c]) => sum + c.units, 0);
  const percent = totalUnits ? Math.round((units / totalUnits) * 100) : 0;
  return { list, units, count: list.length, percent };
}

const pad = (n: number) => String(n).padStart(2, "0");

// Big forest-green card in the hero.
export function LoadHero({
  totalUnits,
  totalCourses,
}: {
  totalUnits: number;
  totalCourses: number;
}) {
  const { units, count, percent } = useTotals(totalUnits);

  return (
    <div
      className="rounded-3xl bg-forest p-6 text-white sm:p-8"
      aria-live="polite"
    >
      <p className="text-sm text-white/70">Current semester load</p>
      <p className="mt-2 font-serif text-6xl leading-none font-bold sm:text-7xl">
        {pad(units)}
        <span className="ml-2 text-lg font-normal text-white/70">units</span>
      </p>
      <p className="mt-3 text-sm text-white/80">
        {count} of {totalCourses} courses &middot; {units} of {totalUnits} units
      </p>
      <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/20">
        <div
          className="h-full rounded-full bg-emerald-300 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

// Three quick stats under the hero.
export function LoadStats({ totalCourses }: { totalCourses: number }) {
  const { count, units } = useTotals(1);

  const stats = [
    { label: "Available courses", value: totalCourses },
    { label: "Enrolled courses", value: count },
    { label: "Total units", value: units },
  ];

  return (
    <dl className="mt-10 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-white py-4">
      {stats.map((s) => (
        <div key={s.label} className="min-w-0 px-2 text-center sm:px-6 sm:text-left">
          <dd className="font-serif text-2xl font-bold sm:text-3xl">{pad(s.value)}</dd>
          <dt className="mt-1 text-[10px] leading-tight text-muted sm:text-sm">{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}

// Dark summary banner at the bottom.
export function LoadFooter({ totalUnits }: { totalUnits: number }) {
  const { list, units, count, percent } = useTotals(totalUnits);
  const radius = 34;
  const circumference = 2 * Math.PI * radius;

  return (
    <section
      className="mt-12 grid items-center gap-6 rounded-3xl bg-forest p-6 text-white sm:grid-cols-[1fr_auto_1fr] sm:p-8"
      aria-live="polite"
    >
      <h2 className="font-serif text-3xl leading-tight font-bold">
        Your semester,
        <br />
        at a glance.
      </h2>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
          <circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="6"
          />
          <circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke="#6ee7b7"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - percent / 100)}
            transform="rotate(-90 42 42)"
            style={{ transition: "stroke-dashoffset 0.5s" }}
          />
          <text
            x="42"
            y="47"
            textAnchor="middle"
            fill="white"
            fontSize="14"
            fontWeight="600"
          >
            {units}/{totalUnits}
          </text>
        </svg>
        <div>
          <p className="font-serif text-3xl font-bold">{count}</p>
          <p className="text-sm text-white/70">Enrolled courses</p>
        </div>
      </div>

      <div>
        {count === 0 ? (
          <p className="text-sm text-white/80">
            You&rsquo;re starting with a blank slate. Enroll in a course to
            begin.
          </p>
        ) : (
          <ul className="space-y-1 text-sm text-white/90">
            {list.map(([code, c]) => (
              <li key={code}>
                {c.title} <span className="text-white/60">({c.units} units)</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}