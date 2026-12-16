import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Course } from "@/data/courses";
import { Icon } from "./icon";
import { StaggerItem } from "./ui/reveal";

export function CourseCard({ course, index = 0 }: { course: Course; index?: number }) {
  return (
    <StaggerItem className="h-full">
      <Link
        href={`/courses/${course.slug}`}
        className="surface-card surface-card-hover group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7"
      >
        <div
          className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-forest-500/0 blur-3xl transition-all duration-700 group-hover:bg-forest-500/20"
          aria-hidden="true"
        />
        <div className="flex items-start justify-between">
          <span className="grid h-13 w-13 place-items-center rounded-2xl border border-line/45 bg-forest-800/70 p-3.5 text-forest-300 transition-all duration-500 group-hover:border-forest-300/70 group-hover:bg-forest-500/30 group-hover:text-sage">
            <Icon name={course.icon} className="h-6 w-6" />
          </span>
          <span className="font-numeric text-[0.65rem] tracking-[0.2em] text-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h3 className="mt-6 font-display text-[1.32rem] leading-snug text-heading">{course.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-secondary">{course.tagline}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {course.topics.slice(0, 3).map((topic) => (
            <span
              key={topic}
              className="rounded-full border border-line/30 bg-forest-900/60 px-3 py-1 text-[0.65rem] text-muted"
            >
              {topic}
            </span>
          ))}
        </div>
        <span className="btn-ghost mt-6 !text-sm">
          Learn More
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </Link>
    </StaggerItem>
  );
}