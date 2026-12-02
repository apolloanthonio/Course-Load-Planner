import CourseCard from "@/components/CourseCard";
import {
  LoadProvider,
  LoadHero,
  LoadStats,
  LoadFooter,
} from "@/components/LoadProvider";

const courses = [
  { id: 1, code: "CPEPE361", title: "Software Dev 1", units: 3 },
  { id: 2, code: "CPE363", title: "Software Design", units: 3 },
  { id: 3, code: "ES085", title: "Computer Prog 2", units: 2 },
  { id: 4, code: "CPE463", title: "Computer Arch", units: 4 },
];

const totalUnits = courses.reduce((sum, c) => sum + c.units, 0);

export default function CoursesPage() {
  return (
    <LoadProvider>
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <header className="flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="font-serif text-xl font-bold">
            Loadout{" "}
            <span className="font-sans text-xs font-normal text-muted">
              by Anthony
            </span>
          </p>
          <p className="text-xs text-muted sm:text-right sm:text-sm">
            A.Y. 2026&ndash;2027 &middot; 1st Semester
          </p>
        </header>

        <section className="mt-8 grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-sm text-muted">
              BS Computer Engineering &middot; CIT-U, Cebu
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl">
              Make room for
              <br />
              what&rsquo;s <em>next.</em>
            </h1>
            <p className="mt-4 max-w-md text-base text-muted">
              Hi, I&rsquo;m Anthony. Pick from my four CPE courses this semester
              and watch my load add up.
            </p>
          </div>
          <LoadHero totalUnits={totalUnits} totalCourses={courses.length} />
        </section>

        <LoadStats totalCourses={courses.length} />

        <section className="mt-12">
          <h2 className="font-serif text-3xl font-bold">Your course selection</h2>
          <p className="mt-1 text-sm text-muted">
            Tap a course to enroll. Tap again to drop it.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                code={course.code}
                title={course.title}
                units={course.units}
              />
            ))}
          </div>
        </section>

        <LoadFooter totalUnits={totalUnits} />

        <footer className="mt-10 text-center text-sm text-muted">
          Built by Anthony S. Umapas &middot; BS Computer Engineering, CIT-U
          &middot; Cebu, Philippines
        </footer>
      </main>
    </LoadProvider>
  );
}